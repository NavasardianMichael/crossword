import type { CustomItem } from '@constants/custom'

/**
 * Word lists brought into the maker in bulk: pasted text (one pair per line) and tables (a CSV
 * file or a spreadsheet's first two columns). Nothing here judges a word: the maker's row checks
 * do, once the rows are in. A line that is not a pair at all is reported, not guessed at.
 */
export type ImportResult = {
  items: CustomItem[]
  /** 1-based line numbers (pasted text) or row numbers (tables) that held no word. */
  rejected: { line: number; text: string }[]
}

/** Between a word and its clue, in this order: a spreadsheet's tab, a spaced dash of any length, a colon. */
const SEPARATORS = ['\t', ' - ', ' – ', ' — ', ':'] as const

const splitPair = (line: string): CustomItem | null => {
  for (const separator of SEPARATORS) {
    const at = line.indexOf(separator)
    if (at <= 0) continue
    const answer = line.slice(0, at).trim()
    // A spreadsheet row copied whole may carry more columns: the clue is the second.
    const rest = line.slice(at + separator.length)
    const clue = (separator === '\t' ? rest.split('\t')[0]! : rest).trim()
    if (answer) return { answer, clue }
  }
  // One word alone is a word waiting for its clue; anything longer is not a pair.
  const lone = line.trim()
  return lone && !/\s/.test(lone) ? { answer: lone, clue: '' } : null
}

/** Pasted text: `word<TAB>clue`, `word - clue` (–, —), or `word: clue`, one per line. */
export const parsePasted = (text: string): ImportResult => {
  const result: ImportResult = { items: [], rejected: [] }
  text.split(/\r\n|\r|\n/).forEach((line, index) => {
    if (!line.trim()) return
    const item = splitPair(line)
    if (item) result.items.push(item)
    else result.rejected.push({ line: index + 1, text: line.trim() })
  })
  return result
}

/** The delimiter of a CSV file, from its first line outside quotes: tab, then `;` (Excel in much of Europe), then `,`. */
const detectDelimiter = (text: string): string => {
  const firstLine = text.split(/\r\n|\r|\n/, 1)[0]!.replace(/"[^"]*"/g, '')
  if (firstLine.includes('\t')) return '\t'
  return (firstLine.match(/;/g)?.length ?? 0) > (firstLine.match(/,/g)?.length ?? 0) ? ';' : ','
}

/** RFC 4180 CSV: quoted fields may hold the delimiter, line breaks and doubled quotes. */
export const parseCsv = (text: string): string[][] => {
  const source = text.replace(/^﻿/, '')
  const delimiter = detectDelimiter(source)
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let quoted = false
  for (let i = 0; i < source.length; i++) {
    const char = source[i]!
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') {
        field += '"'
        i++
      } else if (char === '"') quoted = false
      else field += char
    } else if (char === '"' && !field) quoted = true
    else if (char === delimiter) {
      row.push(field)
      field = ''
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && source[i + 1] === '\n') i++
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else field += char
  }
  if (field || row.length) {
    row.push(field)
    rows.push(row)
  }
  return rows
}

/** Column titles a word list starts with, in the site's languages (lowercase). */
const HEADER_WORDS = new Set([
  'word', 'words', 'answer', 'answers', 'term', 'terms', 'clue', 'clues', 'hint', 'question', 'definition',
  'слово', 'слова', 'ответ', 'вопрос', 'подсказка', 'определение', 'բառ', 'պատասխան', 'հարց',
  'palabra', 'respuesta', 'pista', 'palavra', 'resposta', 'dica', 'mot', 'réponse', 'indice', 'définition',
  'wort', 'antwort', 'hinweis', 'frage', 'kata', 'jawaban', 'petunjuk', 'parola', 'risposta', 'indizio',
  'słowo', 'odpowiedź', 'podpowiedź', 'từ', 'đáp án', 'gợi ý', 'відповідь', 'питання', 'كلمة', 'الكلمة',
  'الإجابة', 'تلميح', 'शब्द', 'उत्तर', 'संकेत', '단어', '정답', '힌트', '単語', '答え', 'ヒント', '词', '单词',
  '答案', '提示', 'کلمه', 'پاسخ', 'راهنما', 'woord', 'antwoord', 'aanwijzing', 'cuvânt', 'răspuns', 'indiciu',
  'λέξη', 'απάντηση', 'ορισμός', 'slovo', 'odpověď', 'nápověda', 'ord', 'svar', 'ledtråd', 'szó', 'válasz',
  'meghatározás', 'מילה', 'תשובה', 'רמז', 'salita', 'sagot', 'pahiwatig', 'perkataan', 'lafaz', 'جواب',
  'คำ', 'คำตอบ', 'คำใบ้', 'சொல்', 'விடை', 'குறிப்பு', 'neno', 'jibu', 'kidokezo', 'শব্দ', 'উত্তর', 'সূত্র',
])

/** Whether a table's first row names its columns rather than holding a word. */
export const looksLikeHeader = (rows: readonly (readonly string[])[]): boolean => {
  const first = rows[0]
  if (!first) return false
  return first.slice(0, 2).some((cell) => HEADER_WORDS.has(cell.trim().toLowerCase().replace(/[:.]$/, '')))
}

/** A table's first two columns as rows of the maker; empty rows are skipped, rows with no word reported. */
export const tableToItems = (rows: readonly (readonly string[])[], hasHeader: boolean): ImportResult => {
  const result: ImportResult = { items: [], rejected: [] }
  rows.forEach((row, index) => {
    if (hasHeader && index === 0) return
    const answer = (row[0] ?? '').trim()
    const clue = (row[1] ?? '').trim()
    if (!answer && !clue) return
    if (answer) result.items.push({ answer, clue })
    else result.rejected.push({ line: index + 1, text: clue })
  })
  return result
}
