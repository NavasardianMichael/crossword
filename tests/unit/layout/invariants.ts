import type { Layout } from '../../../server/src/lib/layout/index.js'

/** Every maximal run of 2+ letters, as "row,col,dir,length". */
export const runs = (layout: Layout): string[] => {
  const isLetter = (row: number, col: number) =>
    row >= 0 && col >= 0 && row < layout.height && col < layout.width && layout.cells[row * layout.width + col]!.k === 'L'
  const found: string[] = []
  for (let row = 0; row < layout.height; row++) {
    for (let col = 0; col < layout.width; col++) {
      if (!isLetter(row, col)) continue
      for (const [dir, dr, dc] of [
        ['across', 0, 1],
        ['down', 1, 0],
      ] as const) {
        if (isLetter(row - dr, col - dc)) continue
        let length = 1
        while (isLetter(row + dr * length, col + dc * length)) length++
        if (length >= 2) found.push(`${row},${col},${dir},${length}`)
      }
    }
  }
  return found.sort()
}

export const isConnected = (layout: Layout): boolean => {
  const letters = layout.cells.flatMap((cell, index) => (cell.k === 'L' ? [index] : []))
  const seen = new Set([letters[0]])
  const queue = [letters[0]!]
  while (queue.length) {
    const cell = queue.pop()!
    const row = Math.floor(cell / layout.width)
    const col = cell % layout.width
    for (const [r, c] of [
      [row - 1, col],
      [row + 1, col],
      [row, col - 1],
      [row, col + 1],
    ] as const) {
      const next = r * layout.width + c
      if (r < 0 || c < 0 || r >= layout.height || c >= layout.width || seen.has(next)) continue
      if (layout.cells[next]!.k !== 'L') continue
      seen.add(next)
      queue.push(next)
    }
  }
  return seen.size === letters.length
}
