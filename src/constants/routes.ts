import type { Topic } from './puzzle'

/** Every internal path, locale-free. `@i18n/navigation` adds the prefix. */
export const ROUTES = {
  home: '/',
  /** One URL per language; its puzzle changes at 00:00 UTC. */
  daily: '/daily',
  crossword: '/crossword',
  scanword: '/scanword',
  topics: '/topics',
  /** The custom maker (`docs/CUSTOM_PLAN.md`): indexed, in the sitemap and the header ("Create"). */
  custom: '/custom',
  /** One project, `?id=` read from `window.location`. Never indexed. */
  customEdit: '/custom/edit',
  /** Public custom puzzles that passed the checks, the page's language first. Indexed, in the sitemap. */
  customGallery: '/custom/gallery',
  /** Only in the languages that have guides (`@content/locales`). */
  guides: '/guides',
  history: '/history',
  rules: '/rules',
  faq: '/faq',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
  signIn: '/auth/sign-in',
  signUp: '/auth/sign-up',
  forgotPassword: '/auth/forgot-password',
  resetPassword: '/auth/reset-password',
  verifyEmail: '/auth/verify-email',
  credits: '/credits',
  /** Paddle's "default payment link": Paddle.js opens the overlay here (`?_ptxn=txn_…`). */
  paymentsCheckout: '/payments/checkout',
  /** Where a paid checkout lands, waiting for the webhook (`?id=txn_…`). */
  paymentsReturn: '/payments/return',
} as const

export type RouteKey = keyof typeof ROUTES

/** Public pages, indexable in every locale (`SITEMAP_ROUTES` are the ones the sitemap lists). */
export const INDEXABLE_ROUTES: readonly RouteKey[] = [
  'home',
  'daily',
  'crossword',
  'scanword',
  'topics',
  'custom',
  'customGallery',
  'rules',
  'faq',
  'credits',
  'about',
  'contact',
  'privacy',
  'terms',
]

/**
 * The public pages the sitemap lists. Credits, contact and the legal pages stay indexable and
 * linked from the footer, but out of the sitemap: nobody searches for them, and a young site's
 * few crawls a day should go to the pages that bring players.
 */
const OFF_SITEMAP: readonly RouteKey[] = ['credits', 'contact', 'privacy', 'terms']
export const SITEMAP_ROUTES: readonly RouteKey[] = INDEXABLE_ROUTES.filter((key) => !OFF_SITEMAP.includes(key))

/** URL slugs for the topic landing pages (`/topics/local-culture`). */
export const TOPIC_SLUGS: Record<Topic, string> = {
  general: 'general',
  nature: 'nature',
  animals: 'animals',
  food: 'food',
  geography: 'geography',
  history: 'history',
  science: 'science',
  sport: 'sport',
  arts: 'arts',
  home: 'home-and-everyday',
  professions: 'professions',
  localCulture: 'local-culture',
}

export const topicPath = (topic: Topic): string => `${ROUTES.topics}/${TOPIC_SLUGS[topic]}`

export const topicFromSlug = (slug: string): Topic | undefined =>
  (Object.entries(TOPIC_SLUGS) as [Topic, string][]).find(([, value]) => value === slug)?.[0]

/** A guide, in its own language's slug (`src/content/guides/<locale>/<slug>.ts`). */
export const guidePath = (slug: string): string => `${ROUTES.guides}/${slug}`

/** A stored puzzle — shareable, but not indexed (its words are someone's unseen words). */
export const PUZZLE_ROUTE_PREFIX = '/p'

export const puzzlePath = (id: string): string => `${PUZZLE_ROUTE_PREFIX}/${id}`

/**
 * The maker's use-case pages (`/custom/teachers`): the same maker with its own preset, copy and a
 * sample, in every language. English slugs, like the topics'.
 */
export const CUSTOM_USE_CASES = ['teachers', 'kids', 'gifts', 'learners'] as const

export type CustomUseCase = (typeof CUSTOM_USE_CASES)[number]

export const customUseCasePath = (useCase: CustomUseCase): string => `${ROUTES.custom}/${useCase}`

export const isCustomUseCase = (value: unknown): value is CustomUseCase => (CUSTOM_USE_CASES as readonly unknown[]).includes(value)

export const customEditPath = (id: string): string => `${ROUTES.customEdit}?id=${encodeURIComponent(id)}`

/** A published custom puzzle (`docs/CUSTOM_PLAN.md`): one canonical URL, under its language's prefix or `/en/`. */
export const CUSTOM_PUZZLE_ROUTE_PREFIX = '/c'

export const customPuzzlePath = (id: string): string => `${CUSTOM_PUZZLE_ROUTE_PREFIX}/${id}`
