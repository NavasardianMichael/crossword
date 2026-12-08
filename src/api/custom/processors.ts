import { unwrapValue } from '@api/unwrap'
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

export const processLayoutResponse: CustomLayoutAPI['processor'] = unwrapValue

export const processPrintResponse: CustomPrintAPI['processor'] = unwrapValue

export const processPrintDoneResponse: CustomPrintDoneAPI['processor'] = () => null

export const processPublishResponse: CustomPublishAPI['processor'] = unwrapValue

export const processCustomPuzzleResponse: GetCustomPuzzleAPI['processor'] = unwrapValue

export const processStartResponse: CustomStartAPI['processor'] = () => null

export const processSolveResponse: CustomSolveAPI['processor'] = unwrapValue

export const processResultsResponse: CustomResultsAPI['processor'] = unwrapValue

export const processProjectStampsResponse: CustomProjectStampsAPI['processor'] = unwrapValue

export const processProjectRecordsResponse: CustomProjectRecordsAPI['processor'] = unwrapValue

export const processSaveProjectsResponse: SaveCustomProjectsAPI['processor'] = unwrapValue

export const processReportResponse: CustomReportAPI['processor'] = () => null

export const processListingResponse: CustomListingAPI['processor'] = unwrapValue

export const processSetPublicResponse: SetCustomPublicAPI['processor'] = unwrapValue

export const processGalleryResponse: CustomGalleryAPI['processor'] = unwrapValue

export const processSitemapResponse: CustomSitemapAPI['processor'] = unwrapValue
