import { unwrapValue } from '@api/unwrap'
import type {
  CustomLayoutAPI,
  CustomPrintAPI,
  CustomPrintDoneAPI,
  CustomProjectRecordsAPI,
  CustomProjectStampsAPI,
  CustomPublishAPI,
  CustomResultsAPI,
  CustomSolveAPI,
  CustomStartAPI,
  GetCustomPuzzleAPI,
  SaveCustomProjectsAPI,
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
