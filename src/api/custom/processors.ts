import { unwrapValue } from '@api/unwrap'
import type { CustomLayoutAPI, CustomPrintAPI, CustomPrintDoneAPI } from './types'

export const processLayoutResponse: CustomLayoutAPI['processor'] = unwrapValue

export const processPrintResponse: CustomPrintAPI['processor'] = unwrapValue

export const processPrintDoneResponse: CustomPrintDoneAPI['processor'] = () => null
