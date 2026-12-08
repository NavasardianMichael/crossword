import type { BillingStatus } from '@api/billing/types'
import type { Endpoint } from '@interfaces/api'
import type {
  CustomGalleryView,
  CustomGrid,
  CustomItem,
  CustomLayoutView,
  CustomListingView,
  CustomProjectRecord,
  CustomProjectSaveResult,
  CustomProjectStamp,
  CustomPuzzleView,
  CustomReportReason,
  CustomResultsView,
  CustomSitemapEntry,
} from '@constants/custom'
import type { Locale, PuzzleFormat } from '@constants/puzzle'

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

/** A paid publish: the preview's words and seed, the extras, and — to republish — the puzzle's id. */
export type CustomPublishPayload = CustomLayoutPayload & {
  puzzleId?: string
  projectId: string
  title: string
  instructions: string
  wordBank: boolean
  helpAllowed: boolean
  completionMessage: string
}

export type CustomPublishView = {
  id: string
  version: number
  /** The balance after the charge; null while billing is off. */
  billing: BillingStatus | null
}

export type CustomPublishAPI = Endpoint<{ payload: CustomPublishPayload; response: CustomPublishView; processed: CustomPublishView }>

export type GetCustomPuzzleAPI = Endpoint<{ payload: { id: string }; response: CustomPuzzleView; processed: CustomPuzzleView }>

export type CustomStartAPI = Endpoint<{ payload: { id: string }; response: null; processed: null }>

/** A solve: the time and help on the first send; sent again with a name, only the name changes. */
export type CustomSolvePayload = { id: string; version: number; seconds: number; helped: boolean; name?: string }

export type CustomSolveAPI = Endpoint<{ payload: CustomSolvePayload; response: { recorded: boolean }; processed: { recorded: boolean } }>

export type CustomResultsAPI = Endpoint<{ payload: { id: string }; response: CustomResultsView; processed: CustomResultsView }>

/** Every project of the signed-in account, by id and last edit. */
export type CustomProjectStampsAPI = Endpoint<{ payload: void; response: CustomProjectStamp[]; processed: CustomProjectStamp[] }>

/** Some of the account's projects in full (up to `CUSTOM_SYNC_BATCH`). */
export type CustomProjectRecordsAPI = Endpoint<{ payload: { ids: string[] }; response: CustomProjectRecord[]; processed: CustomProjectRecord[] }>

/** Projects edited here (up to `CUSTOM_SYNC_BATCH`) and ids deleted here; an outcome per project sent. */
export type SaveCustomProjectsPayload = { projects: CustomProjectRecord[]; deleted: string[] }

export type SaveCustomProjectsAPI = Endpoint<{ payload: SaveCustomProjectsPayload; response: CustomProjectSaveResult[]; processed: CustomProjectSaveResult[] }>

/** A report of a published page; a note only (and required) for `other`. */
export type CustomReportPayload = { id: string; reason: CustomReportReason; note?: string }

export type CustomReportAPI = Endpoint<{ payload: CustomReportPayload; response: null; processed: null }>

/** The creator's view of a page's listing. */
export type CustomListingAPI = Endpoint<{ payload: { id: string }; response: CustomListingView; processed: CustomListingView }>

/** The creator's free toggle: public or not. */
export type SetCustomPublicAPI = Endpoint<{ payload: { id: string; isPublic: boolean }; response: CustomListingView; processed: CustomListingView }>

export type CustomGalleryAPI = Endpoint<{ payload: { locale: Locale }; response: CustomGalleryView; processed: CustomGalleryView }>

export type CustomSitemapAPI = Endpoint<{ payload: void; response: CustomSitemapEntry[]; processed: CustomSitemapEntry[] }>
