import { type Locale, MAX_EXCLUDE } from './puzzle'

/**
 * The English brand: the web manifest (one per site) and JSON-LD `alternateName`. Everything a
 * visitor reads uses the translated `Common.appName`.
 */
export const APP_NAME = 'Crossword AI'

/**
 * Link previews (`src/app/og/`), at the size every network expects: one card per language,
 * and one per shared puzzle. The `.png` keeps them out of the proxy's locale redirect.
 */
export const ogImagePath = (locale: Locale): string => `/og/${locale}.png`
export const ogPuzzleImagePath = (id: string): string => `/og/p/${id}.png`
/** The custom maker's card (its landing, use-case and gallery pages). */
export const ogMakerImagePath = (locale: Locale): string => `/og/custom/${locale}.png`
/** A published custom puzzle's card; the version in the name, since republishing changes the page at the same URL. */
export const ogCustomPuzzleImagePath = (id: string, version: number): string => `/og/c/${id}-${version}.png`
export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const

export const SITE_URL_FALLBACK = 'http://localhost:7007'

export const API_URL_FALLBACK = 'http://localhost:9007'

export const API_REQUEST_TIMEOUT_MS = 20_000
/** A request the pool cannot fill waits for one Gemini batch (and its judge pass). */
export const API_PUZZLE_TIMEOUT_MS = 90_000

export const AUTHOR = {
  name: 'Michael Navasardyan',
  url: 'https://www.linkedin.com/in/michael-navasardyan/',
} as const

/** Every localStorage key in one place, namespaced so nothing collides on a shared origin. */
export const STORAGE_KEYS = {
  settings: 'crossword:settings',
  /** The last generator choices, so "new puzzle" repeats them. */
  generator: 'crossword:generator',
  /** Suffixed with the locale: `crossword:seen:ru`. */
  seenPrefix: 'crossword:seen:',
  /** Suffixed with the account id: when this device last reported its games to the account. */
  playsSyncedPrefix: 'crossword:plays-synced:',
  pwaInstalledAt: 'crossword:pwa-installed',
  iosHintClosedAt: 'crossword:ios-hint-closed',
  /** 'granted' | 'denied' — the visitor's answer to the analytics banner; absent until they answer. */
  analyticsConsent: 'crossword:analytics-consent',
  /** UTC days (`YYYY-MM-DD`) this device solved the daily crossword: the streak. */
  dailySolved: 'crossword:daily-solved',
} as const

/** Entry ids a device remembers per language, so no word ever comes back. */
export const SEEN_LIMIT = MAX_EXCLUDE

export const IDB_NAME = 'crossword'
/** 2 added the custom maker's projects. */
export const IDB_VERSION = 2

/** Puzzles kept on the device for "continue" and offline play. */
export const SAVED_PUZZLES_LIMIT = 30
