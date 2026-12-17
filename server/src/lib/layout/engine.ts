import { type ClueSlot, EMPTY, Grid, type LayoutWord, LETTER, type Placement, stemSiblings, step } from './grid.js'
import { createRandom, type Random, randomInt, weightedOrder } from './rng.js'
import type { Direction, GridSpec } from '../puzzle.js'

/**
 * Greedy multi-start placement, shared by both formats.
 *
 * Each attempt shuffles the candidates (longer and on-topic words tend to come first), seeds
 * the grid with one word, then repeatedly places the best-scoring crossing move until nothing
 * fits or the word limit is reached. A little randomness in the pick keeps attempts apart; the
 * best attempt wins. A format only supplies how to seed, how to score a move (and, for
 * scanwords, where its clue goes) and how to score a finished grid.
 *
 * A pool puzzle then improves its best grid (`refineRounds`): take a patch of words out, fill the
 * hole again from all the candidates, keep the result when it is no worse. Starting over finds
 * another average grid; this finds the words that close the gaps.
 */
export type Move = { word: number; row: number; col: number; dir: Direction; score: number; clue?: ClueSlot }

export type Strategy = {
  /** Places the first word; returns its index, or -1 when no candidate fits. */
  seed: (grid: Grid, words: readonly LayoutWord[], order: readonly number[], random: Random) => number
  /** Scores a legal crossing move, or rejects it. */
  evaluate: (
    grid: Grid,
    word: LayoutWord,
    row: number,
    col: number,
    dir: Direction,
    crossings: number,
    random: Random
  ) => { score: number; clue?: ClueSlot } | null
  /** Scores a finished attempt; the highest wins. */
  score: (grid: Grid, words: readonly LayoutWord[]) => number
}

export type LayoutOptions = {
  seed: number
  /** Attempts are what tests pin, so a run is reproducible. */
  maxAttempts: number
  /** Epoch ms after which no new attempt starts (production budget). The first one always runs. */
  deadline?: number
  /**
   * Every candidate must be placed (a custom puzzle: its creator chose every word). Words of one
   * stem stay together, and each step places the word with the fewest legal spots, so the
   * hard-to-cross ones are not left until no spot remains.
   */
  placeAll?: boolean
  /** Rounds of taking a patch of the best grid out and refilling it, within the deadline. Not with `placeAll`. */
  refineRounds?: number
  /** Per candidate, the ones that must not share its grid: a clue of one gives the other away. */
  conflicts?: readonly (readonly number[])[]
}

/** The part of the time budget the fresh starts may use when rounds of refining follow. */
const START_SHARE = 0.3
/** How much worse than the current grid a refined one may be and still be built on: the way out of a dead end. */
const TOLERANCE = 3
/** A longer word crossed only once leaves its solver nearly no help, so a grid pays for each. */
const WEAK_LENGTH = 6
const WEAK_PENALTY = 5
const PICK_WEIGHTS = [0.6, 0.3, 0.1]

const keepTop = (top: Move[], move: Move): void => {
  if (top.length === PICK_WEIGHTS.length && move.score <= top[top.length - 1]!.score) return
  top.push(move)
  top.sort((a, b) => b.score - a.score)
  if (top.length > PICK_WEIGHTS.length) top.pop()
}

const pick = (top: Move[], random: Random): Move => {
  const total = PICK_WEIGHTS.slice(0, top.length).reduce((sum, weight) => sum + weight, 0)
  let roll = random() * total
  for (let i = 0; i < top.length; i++) {
    roll -= PICK_WEIGHTS[i]!
    if (roll <= 0) return top[i]!
  }
  return top[0]!
}

type WordMoves = { count: number; top: Move[] }

/** The best moves of the word with the fewest legal spots; a tie goes to the better best move. */
const mostConstrained = (moves: ReadonlyMap<number, WordMoves>): Move[] => {
  let chosen: WordMoves | null = null
  for (const entry of moves.values()) {
    if (!chosen || entry.count < chosen.count || (entry.count === chosen.count && entry.top[0]!.score > chosen.top[0]!.score)) {
      chosen = entry
    }
  }
  return chosen?.top ?? []
}

/** The free run of cells through a crossing: how many letters a word may have before and after it. */
type Opening = { cell: number; dir: Direction; before: number; after: number }

/** How far a word crossing `cell` could reach one way, before a border, a clue cell or a word beside it. */
const reach = (grid: Grid, cell: number, dir: Direction, sign: 1 | -1): number => {
  const [dr, dc] = step(dir)
  const owners = dir === 'across' ? grid.across : grid.down
  let r = Math.floor(cell / grid.width) + dr * sign
  let c = (cell % grid.width) + dc * sign
  let count = 0
  while (grid.inBounds(r, c)) {
    const index = grid.at(r, c)
    const kind = grid.kind[index]
    if (kind === LETTER ? owners[index]! >= 0 : kind !== EMPTY || grid.isLetter(r + dc, c + dr) || grid.isLetter(r - dc, c - dr)) break
    count++
    r += dr * sign
    c += dc * sign
  }
  return count
}

/** Every letter a word can still cross, per token. Most of a grid's letters soon cannot be, which is what makes a full scan cheap. */
const openings = (grid: Grid): Map<string, Opening[]> => {
  const open = new Map<string, Opening[]>()
  for (const [token, cells] of grid.byLetter) {
    const list: Opening[] = []
    for (const cell of cells) {
      const dir: Direction | null = grid.across[cell]! < 0 ? 'across' : grid.down[cell]! < 0 ? 'down' : null
      if (!dir) continue
      const before = reach(grid, cell, dir, -1)
      const after = reach(grid, cell, dir, 1)
      if (before + after > 0) list.push({ cell, dir, before, after })
    }
    if (list.length) open.set(token, list)
  }
  return open
}

type Context = {
  words: readonly LayoutWord[]
  /** Per candidate, the ones its placing rules out: one stem, or a clue that gives it away. */
  excludes: readonly (readonly number[])[]
  spec: GridSpec
  strategy: Strategy
}

/** Marks a candidate placed: neither it nor the ones it rules out can be placed again. */
const markUsed = (used: Uint8Array, excludes: Context['excludes'], index: number): void => {
  used[index] = 1
  for (const other of excludes[index]!) used[other] = 1
}

/** Places the best crossing move again and again, until nothing fits or the word limit is reached. */
const fill = (
  grid: Grid,
  used: Uint8Array,
  order: readonly number[],
  { words, excludes, spec, strategy }: Context,
  random: Random,
  /** Each step places the word with the fewest legal spots (`placeAll` alternates it with plain best-first). */
  constrainedFirst = false
): void => {
  while (grid.placements.length < spec.maxWords) {
    const top: Move[] = []
    const byWord = constrainedFirst ? new Map<number, WordMoves>() : null
    const open = openings(grid)

    for (const index of order) {
      if (used[index]) continue
      const word = words[index]!
      const { cells } = word

      for (let i = 0; i < cells.length; i++) {
        const hits = open.get(cells[i]!)
        if (!hits) continue
        for (const { cell, dir, before, after } of hits) {
          if (i > before || cells.length - 1 - i > after) continue
          const r = Math.floor(cell / grid.width)
          const c = cell % grid.width
          const row = dir === 'across' ? r : r - i
          const col = dir === 'across' ? c - i : c
          const crossings = grid.check(cells, row, col, dir)
          if (!crossings) continue
          const evaluated = strategy.evaluate(grid, word, row, col, dir, crossings, random)
          if (!evaluated) continue
          const move: Move = { word: index, row, col, dir, ...evaluated }
          if (!byWord) {
            keepTop(top, move)
            continue
          }
          let entry = byWord.get(index)
          if (!entry) byWord.set(index, (entry = { count: 0, top: [] }))
          entry.count++
          keepTop(entry.top, move)
        }
      }
    }

    const choice = byWord ? mostConstrained(byWord) : top
    if (!choice.length) break
    const move = pick(choice, random)
    grid.place(move.word, words[move.word]!.cells, move.row, move.col, move.dir, move.clue)
    markUsed(used, excludes, move.word)
  }
}

const attempt = (context: Context, random: Random, constrainedFirst: boolean): Grid | null => {
  const { words, excludes, spec, strategy } = context
  const grid = new Grid(spec.width, spec.height)
  const order = weightedOrder(
    words.map(({ cells, theme }) => cells.length * 2 + (theme ? 6 : 0)),
    random
  )
  const used = new Uint8Array(words.length)
  const first = strategy.seed(grid, words, order, random)
  if (first < 0) return null
  markUsed(used, excludes, first)
  fill(grid, used, order, context, random, constrainedFirst)
  return grid
}

const cellsOf = (grid: Grid, { row, col, dir, length }: Placement): number[] => {
  const [dr, dc] = step(dir)
  return Array.from({ length }, (_, k) => grid.at(row + dr * k, col + dc * k))
}

/** The largest group of these placements that still hang together. */
const largestGroup = (grid: Grid, placements: readonly Placement[]): Placement[] => {
  const byCell = new Map<number, number[]>()
  placements.forEach((placement, index) => {
    for (const cell of cellsOf(grid, placement)) {
      const list = byCell.get(cell)
      if (list) list.push(index)
      else byCell.set(cell, [index])
    }
  })
  const seen = new Uint8Array(placements.length)
  let largest: number[] = []
  for (let start = 0; start < placements.length; start++) {
    if (seen[start]) continue
    seen[start] = 1
    const group = [start]
    for (let at = 0; at < group.length; at++) {
      for (const cell of cellsOf(grid, placements[group[at]!]!)) {
        for (const next of byCell.get(cell)!) {
          if (seen[next]) continue
          seen[next] = 1
          group.push(next)
        }
      }
    }
    if (group.length > largest.length) largest = group
  }
  return largest.map((index) => placements[index]!)
}

/** The grid without a patch of its words, filled again from every candidate. */
const refill = (grid: Grid, context: Context, random: Random): Grid | null => {
  const { words, excludes, spec } = context
  const row = randomInt(random, grid.height)
  const col = randomInt(random, grid.width)
  const radius = 1 + randomInt(random, 3)
  const inPatch = (cell: number) =>
    Math.abs(Math.floor(cell / grid.width) - row) <= radius && Math.abs((cell % grid.width) - col) <= radius
  // Not every word of the patch: a long word through it may be what the new ones should cross.
  const kept = grid.placements.filter((placement) => random() < 0.25 || !cellsOf(grid, placement).some(inPatch))
  if (!kept.length || kept.length === grid.placements.length) return null

  const next = new Grid(spec.width, spec.height)
  const used = new Uint8Array(words.length)
  for (const { word, row: r, col: c, dir, clue } of largestGroup(grid, kept)) {
    next.place(word, words[word]!.cells, r, c, dir, clue)
    markUsed(used, excludes, word)
  }
  const order = weightedOrder(
    words.map(({ theme }) => (theme ? 2 : 1)),
    random
  )
  fill(next, used, order, context, random)
  return next
}

/** Longer words crossed only once. */
const weakWords = (grid: Grid): number =>
  grid.placements.filter(
    (placement) =>
      placement.length >= WEAK_LENGTH &&
      cellsOf(grid, placement).filter((cell) => grid.across[cell]! >= 0 && grid.down[cell]! >= 0).length < 2
  ).length

export const runLayout = (
  words: readonly LayoutWord[],
  spec: GridSpec,
  strategy: Strategy,
  { seed, maxAttempts, deadline = Infinity, placeAll = false, refineRounds = 0, conflicts }: LayoutOptions
): Grid | null => {
  const siblings = placeAll ? words.map(() => []) : stemSiblings(words)
  const excludes = conflicts ? siblings.map((list, index) => [...list, ...conflicts[index]!]) : siblings
  const context: Context = { words, excludes, spec, strategy }
  const refining = !placeAll && refineRounds > 0
  const startsUntil = refining && deadline !== Infinity ? Date.now() + (deadline - Date.now()) * START_SHARE : deadline
  const scoreOf = (grid: Grid) => strategy.score(grid, words) - (placeAll ? 0 : WEAK_PENALTY * weakWords(grid))
  let best: { grid: Grid; score: number } | null = null

  for (let i = 0; i < maxAttempts && (i === 0 || Date.now() < startsUntil); i++) {
    const grid = attempt(context, createRandom(seed + i * 7919), placeAll && i % 2 === 1)
    // A start too small to serve is still worth refining.
    if (!grid || (!refining && grid.placements.length < spec.minWords)) continue
    const score = scoreOf(grid)
    if (!best || score > best.score) best = { grid, score }
  }

  if (refining && best) {
    const random = createRandom(seed ^ 0x5f3759df)
    let current = best
    for (let round = 0; round < refineRounds && Date.now() < deadline; round++) {
      const grid = refill(current.grid, context, random)
      if (!grid) continue
      const score = scoreOf(grid)
      if (score < current.score - TOLERANCE * random()) continue
      current = { grid, score }
      if (score > best.score) best = current
    }
  }

  return best && best.grid.placements.length >= spec.minWords ? best.grid : null
}
