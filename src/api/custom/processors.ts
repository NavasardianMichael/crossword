import { unwrapValue } from '@api/unwrap'
import type { CustomLayoutAPI } from './types'

export const processLayoutResponse: CustomLayoutAPI['processor'] = unwrapValue
