import type { BillingStatus } from '@api/billing/types'
import type { Endpoint } from '@interfaces/api'
import type { CustomGrid, CustomItem, CustomLayoutView } from '@constants/custom'
import type { PuzzleFormat } from '@constants/puzzle'

/** A preview layout of the creator's own words (blank rows left out); free and stateless. */
export type CustomLayoutPayload = { lang: string; format: PuzzleFormat; seed: number; items: CustomItem[] }

export type CustomLayoutAPI = Endpoint<{ payload: CustomLayoutPayload; response: CustomLayoutView; processed: CustomLayoutView }>

/** A paid print: the same words and seed as the preview, and a receipt still held from a print that failed to render. */
export type CustomPrintPayload = CustomLayoutPayload & { receipt?: string }

export type CustomPrintView = {
  /** Good for these exact words for 10 minutes, until the PDF is reported made. */
  receipt: string
  /** Laid out again by the server: the grid the PDF draws. */
  grid: CustomGrid
  /** False when a held receipt paid for it. */
  charged: boolean
  /** The balance after the charge; null while billing is off. */
  billing: BillingStatus | null
}

export type CustomPrintAPI = Endpoint<{ payload: CustomPrintPayload; response: CustomPrintView; processed: CustomPrintView }>

export type CustomPrintDoneAPI = Endpoint<{ payload: string; response: null; processed: null }>
