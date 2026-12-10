import { ROUTES } from './routes'

/**
 * Header navigation. `labelKey` is under `Nav`. The header shows as many as fit, from the start,
 * so the maker ("Make your own", `accent`: pen icon, coral outline) stays near the front.
 */
export const PRIMARY_NAV: readonly { labelKey: string; href: string; accent?: boolean }[] = [
  { labelKey: 'history', href: ROUTES.history },
  { labelKey: 'daily', href: ROUTES.daily },
  { labelKey: 'create', href: ROUTES.custom, accent: true },
  { labelKey: 'crossword', href: ROUTES.crossword },
  { labelKey: 'scanword', href: ROUTES.scanword },
  { labelKey: 'topics', href: ROUTES.topics },
  { labelKey: 'credits', href: ROUTES.credits },
]

/** Extra links in the mobile menu and the footer. */
export const SECONDARY_NAV = [
  /** Shown only in the languages that have guides (`hasGuides`, `@content/locales`). */
  { labelKey: 'guides', href: ROUTES.guides },
  { labelKey: 'gallery', href: ROUTES.customGallery },
  { labelKey: 'rules', href: ROUTES.rules },
  { labelKey: 'faq', href: ROUTES.faq },
] as const

export const LEGAL_NAV = [
  { labelKey: 'about', href: ROUTES.about },
  { labelKey: 'contact', href: ROUTES.contact },
  { labelKey: 'privacy', href: ROUTES.privacy },
  { labelKey: 'terms', href: ROUTES.terms },
] as const
