import { axiosInstance } from '@api/axiosInstance'
import type { APIResponse } from '@interfaces/api'
import { ENDPOINTS } from './endpoints'
import { processLayoutResponse } from './processors'
import type { CustomLayoutAPI } from './types'

export const customLayoutAPI: CustomLayoutAPI['api'] = async ({ lang, format, seed, items }) => {
  const { data } = await axiosInstance.post<APIResponse<CustomLayoutAPI['response']>>(ENDPOINTS.layout, {
    lang,
    format,
    seed,
    items: items.map(({ answer, clue }) => ({ answer, clue })),
  })
  return processLayoutResponse(data)
}
