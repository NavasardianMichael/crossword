import { customGalleryAPI, customSitemapAPI, getCustomPuzzleAPI } from '@api/custom/main'
import { getDailyAPI, getPuzzleAPI, getSamplesAPI } from '@api/puzzles/main'
import type { DailyView, Sample } from '@api/puzzles/types'
import type { CustomGalleryView, CustomPuzzleView, CustomSitemapEntry } from '@constants/custom'
import type { Locale, PuzzleView, Topic } from '@constants/puzzle'

/**
 * Data that server-rendered pages embed for crawlers and first paint. Every read degrades to
 * empty: a static page must still build when the API is down (as during `next build` in CI),
 * and ISR fills it in at the next revalidation.
 */
export const fetchTopicSamples = async (locale: Locale, topic: Topic): Promise<Sample[]> => {
  try {
    return await getSamplesAPI({ locale, topic })
  } catch {
    return []
  }
}

/** `null` when the API is unreachable: the daily page then shows its evergreen text alone. */
export const fetchDaily = async (locale: Locale): Promise<DailyView | null> => {
  try {
    return await getDailyAPI({ locale })
  } catch {
    return null
  }
}

/** `null` both for an unknown id and an unreachable API; the page then tries the device's copy. */
export const fetchPuzzle = async (id: string): Promise<PuzzleView | null> => {
  try {
    return await getPuzzleAPI({ id })
  } catch {
    return null
  }
}

/** A published custom puzzle; `null` for an unknown id or an unreachable API. */
export const fetchCustomPuzzle = async (id: string): Promise<CustomPuzzleView | null> => {
  try {
    return await getCustomPuzzleAPI({ id })
  } catch {
    return null
  }
}

/** The gallery of public custom puzzles; empty when the API is unreachable. */
export const fetchCustomGallery = async (locale: Locale): Promise<CustomGalleryView> => {
  try {
    return await customGalleryAPI({ locale })
  } catch {
    return { here: [], other: [] }
  }
}

/** The listed custom puzzles for the sitemap; none when the API is unreachable. */
export const fetchCustomSitemap = async (): Promise<CustomSitemapEntry[]> => {
  try {
    return await customSitemapAPI()
  } catch {
    return []
  }
}
