import { ROUTES } from './routes'

/** Header navigation. `labelKey` is under `Nav`. */
export const PRIMARY_NAV = [
  { labelKey: 'history', href: ROUTES.history },
  { labelKey: 'daily', href: ROUTES.daily },
  { labelKey: 'crossword', href: ROUTES.crossword },
  { labelKey: 'scanword', href: ROUTES.scanword },
  { labelKey: 'create', href: ROUTES.custom },
  { labelKey: 'topics', href: ROUTES.topics },
  { labelKey: 'credits', href: ROUTES.credits },
] as const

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
