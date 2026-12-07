import { axiosInstance } from '@api/axiosInstance'
import type { APIResponse } from '@interfaces/api'
import type { CustomItem } from '@constants/custom'
import { ENDPOINTS } from './endpoints'
import { processLayoutResponse, processPrintDoneResponse, processPrintResponse } from './processors'
import type { CustomLayoutAPI, CustomPrintAPI, CustomPrintDoneAPI } from './types'

/** Rows travel without their ids. */
const itemsOf = (items: CustomItem[]): CustomItem[] => items.map(({ answer, clue }) => ({ answer, clue }))

export const customLayoutAPI: CustomLayoutAPI['api'] = async ({ lang, format, seed, items }) => {
  const { data } = await axiosInstance.post<APIResponse<CustomLayoutAPI['response']>>(ENDPOINTS.layout, { lang, format, seed, items: itemsOf(items) })
  return processLayoutResponse(data)
}

/** Pays for a print (or not, with a receipt still good for these words) and answers with the grid to draw. */
export const customPrintAPI: CustomPrintAPI['api'] = async ({ lang, format, seed, items, receipt }) => {
  const { data } = await axiosInstance.post<APIResponse<CustomPrintAPI['response']>>(ENDPOINTS.print, {
    lang,
    format,
    seed,
    items: itemsOf(items),
    receipt,
  })
  return processPrintResponse(data)
}

/** The PDF was made: the receipt is spent. */
export const customPrintDoneAPI: CustomPrintDoneAPI['api'] = async (receipt) => {
  await axiosInstance.post(ENDPOINTS.printDone(receipt), {})
  return processPrintDoneResponse({ value: null, error: null })
}
