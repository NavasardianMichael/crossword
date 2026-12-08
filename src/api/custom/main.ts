import { axiosInstance } from '@api/axiosInstance'
import type { APIResponse } from '@interfaces/api'
import type { CustomItem } from '@constants/custom'
import { ENDPOINTS } from './endpoints'
import {
  processCustomPuzzleResponse,
  processGalleryResponse,
  processLayoutResponse,
  processListingResponse,
  processPrintDoneResponse,
  processPrintResponse,
  processProjectRecordsResponse,
  processProjectStampsResponse,
  processPublishResponse,
  processReportResponse,
  processResultsResponse,
  processSaveProjectsResponse,
  processSetPublicResponse,
  processSitemapResponse,
  processSolveResponse,
  processStartResponse,
} from './processors'
import type {
  CustomGalleryAPI,
  CustomLayoutAPI,
  CustomListingAPI,
  CustomPrintAPI,
  CustomPrintDoneAPI,
  CustomProjectRecordsAPI,
  CustomProjectStampsAPI,
  CustomPublishAPI,
  CustomReportAPI,
  CustomResultsAPI,
  CustomSitemapAPI,
  CustomSolveAPI,
  CustomStartAPI,
  GetCustomPuzzleAPI,
  SaveCustomProjectsAPI,
  SetCustomPublicAPI,
} from './types'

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

/** Pays for publishing (or republishing, with `puzzleId`) and answers with the page's id and version. */
export const customPublishAPI: CustomPublishAPI['api'] = async ({ items, ...rest }) => {
  const { data } = await axiosInstance.post<APIResponse<CustomPublishAPI['response']>>(ENDPOINTS.publish, { ...rest, items: itemsOf(items) })
  return processPublishResponse(data)
}

export const getCustomPuzzleAPI: GetCustomPuzzleAPI['api'] = async ({ id }) => {
  const { data } = await axiosInstance.get<APIResponse<GetCustomPuzzleAPI['response']>>(ENDPOINTS.puzzle(id))
  return processCustomPuzzleResponse(data)
}

/** A board of the live version was started here: one more play on the creator's results. */
export const customStartAPI: CustomStartAPI['api'] = async ({ id }) => {
  await axiosInstance.post(ENDPOINTS.start(id), {})
  return processStartResponse({ value: null, error: null })
}

export const customSolveAPI: CustomSolveAPI['api'] = async ({ id, ...solve }) => {
  const { data } = await axiosInstance.post<APIResponse<CustomSolveAPI['response']>>(ENDPOINTS.solve(id), solve)
  return processSolveResponse(data)
}

export const customResultsAPI: CustomResultsAPI['api'] = async ({ id }) => {
  const { data } = await axiosInstance.get<APIResponse<CustomResultsAPI['response']>>(ENDPOINTS.results(id))
  return processResultsResponse(data)
}

export const customProjectStampsAPI: CustomProjectStampsAPI['api'] = async () => {
  const { data } = await axiosInstance.get<APIResponse<CustomProjectStampsAPI['response']>>(ENDPOINTS.projects)
  return processProjectStampsResponse(data)
}

export const customProjectRecordsAPI: CustomProjectRecordsAPI['api'] = async ({ ids }) => {
  const { data } = await axiosInstance.get<APIResponse<CustomProjectRecordsAPI['response']>>(ENDPOINTS.projectRecords, { params: { ids: ids.join(',') } })
  return processProjectRecordsResponse(data)
}

export const saveCustomProjectsAPI: SaveCustomProjectsAPI['api'] = async (payload) => {
  const { data } = await axiosInstance.post<APIResponse<SaveCustomProjectsAPI['response']>>(ENDPOINTS.projects, payload)
  return processSaveProjectsResponse(data)
}

export const customReportAPI: CustomReportAPI['api'] = async ({ id, ...report }) => {
  await axiosInstance.post(ENDPOINTS.report(id), report)
  return processReportResponse({ value: null, error: null })
}

export const customListingAPI: CustomListingAPI['api'] = async ({ id }) => {
  const { data } = await axiosInstance.get<APIResponse<CustomListingAPI['response']>>(ENDPOINTS.listing(id))
  return processListingResponse(data)
}

export const setCustomPublicAPI: SetCustomPublicAPI['api'] = async ({ id, isPublic }) => {
  const { data } = await axiosInstance.post<APIResponse<SetCustomPublicAPI['response']>>(ENDPOINTS.listing(id), { isPublic })
  return processSetPublicResponse(data)
}

export const customGalleryAPI: CustomGalleryAPI['api'] = async ({ locale }) => {
  const { data } = await axiosInstance.get<APIResponse<CustomGalleryAPI['response']>>(ENDPOINTS.gallery, { params: { locale } })
  return processGalleryResponse(data)
}

export const customSitemapAPI: CustomSitemapAPI['api'] = async () => {
  const { data } = await axiosInstance.get<APIResponse<CustomSitemapAPI['response']>>(ENDPOINTS.sitemap)
  return processSitemapResponse(data)
}
