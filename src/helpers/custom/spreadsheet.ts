import { parseCsv } from './importRows'

/** What the maker's upload accepts. */
export const SPREADSHEET_ACCEPT = '.csv,.tsv,.txt,.xlsx,text/csv,text/tab-separated-values,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

/** A word list is a few kilobytes; anything far larger is not one. */
export const MAX_SPREADSHEET_BYTES = 2 * 1024 * 1024

export class SpreadsheetError extends Error {
  constructor(public kind: 'tooLarge' | 'unsupported' | 'unreadable') {
    super(`Spreadsheet ${kind}`)
  }
}

const cellText = (value: unknown): string => {
  if (value === null || value === undefined) return ''
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  return String(value)
}

/**
 * The rows of an uploaded file, read in the browser: CSV/TSV as text, `.xlsx` (its first sheet)
 * through read-excel-file, loaded only now so the page never carries it. Single-threaded: a word
 * list is tiny, and no worker means no `blob:` script for the Content-Security-Policy to allow.
 */
export const readSpreadsheet = async (file: File): Promise<string[][]> => {
  if (file.size > MAX_SPREADSHEET_BYTES) throw new SpreadsheetError('tooLarge')
  const name = file.name.toLowerCase()
  try {
    if (name.endsWith('.xlsx')) {
      const { readSheet } = await import('read-excel-file/universal-single-thread')
      const rows = await readSheet(file)
      return rows.map((row) => row.map(cellText))
    }
    if (name.endsWith('.csv') || name.endsWith('.tsv') || name.endsWith('.txt') || file.type.startsWith('text/')) {
      return parseCsv(await file.text())
    }
  } catch {
    throw new SpreadsheetError('unreadable')
  }
  throw new SpreadsheetError('unsupported')
}
