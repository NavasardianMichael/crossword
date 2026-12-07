import type { Endpoint } from '@interfaces/api'
import type { CustomItem, CustomLayoutView } from '@constants/custom'
import type { PuzzleFormat } from '@constants/puzzle'

/** A preview layout of the creator's own words (blank rows left out); free and stateless. */
export type CustomLayoutPayload = { lang: string; format: PuzzleFormat; seed: number; items: CustomItem[] }

export type CustomLayoutAPI = Endpoint<{ payload: CustomLayoutPayload; response: CustomLayoutView; processed: CustomLayoutView }>
