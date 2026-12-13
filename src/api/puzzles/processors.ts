import { unwrapValue } from '@api/unwrap'
import type { CreatePuzzleAPI, DailyPrintAPI, DailyPrintDoneAPI, GetDailyAPI, GetPuzzleAPI, GetSamplesAPI, HelpAPI, ReportWordAPI, SendResultAPI } from './types'

export const processPuzzleResponse: CreatePuzzleAPI['processor'] & GetPuzzleAPI['processor'] = unwrapValue

export const processEmptyResponse: ReportWordAPI['processor'] & SendResultAPI['processor'] & DailyPrintDoneAPI['processor'] = () => null

export const processHelpResponse: HelpAPI['processor'] = unwrapValue

export const processDailyPrintResponse: DailyPrintAPI['processor'] = unwrapValue

export const processSamplesResponse: GetSamplesAPI['processor'] = unwrapValue

export const processDailyResponse: GetDailyAPI['processor'] = unwrapValue
