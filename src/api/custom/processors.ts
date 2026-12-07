import { unwrapValue } from '@api/unwrap'
import type {
  CustomLayoutAPI,
  CustomPrintAPI,
  CustomPrintDoneAPI,
  CustomPublishAPI,
  CustomResultsAPI,
  CustomSolveAPI,
  CustomStartAPI,
  GetCustomPuzzleAPI,
} from './types'

export const processLayoutResponse: CustomLayoutAPI['processor'] = unwrapValue

export const processPrintResponse: CustomPrintAPI['processor'] = unwrapValue

export const processPrintDoneResponse: CustomPrintDoneAPI['processor'] = () => null

export const processPublishResponse: CustomPublishAPI['processor'] = unwrapValue

export const processCustomPuzzleResponse: GetCustomPuzzleAPI['processor'] = unwrapValue

export const processStartResponse: CustomStartAPI['processor'] = () => null

export const processSolveResponse: CustomSolveAPI['processor'] = unwrapValue

export const processResultsResponse: CustomResultsAPI['processor'] = unwrapValue
