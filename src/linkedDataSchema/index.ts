import type {
  AboutPage,
  Article,
  BreadcrumbList,
  CollectionPage,
  CreativeWork,
  FAQPage,
  Game,
  HowTo,
  ItemList,
  Organization,
  Person,
  VideoGame,
  WebApplication,
  WebPage,
  WebSite,
  WithContext,
} from 'schema-dts'
import type { Locale } from '@i18n/config'
import { localePath } from '@i18n/pathname'
import { APP_NAME, AUTHOR, ogImagePath, ogMakerImagePath } from '@constants/app'
import { CREDIT_PACKS } from '@constants/puzzle'
import { absoluteUrl } from '@helpers/url'

/**
 * JSON-LD builders. Every URL is absolute and locale-prefixed, matching the page's canonical.
 * Typed with `schema-dts`, so a misspelt property is a compile error rather than a silently
 * ignored field.
 */
const author: Person = { '@type': 'Person', name: AUTHOR.name, url: AUTHOR.url }

/** `name` is the brand in the page's language; the English brand is the `alternateName`. */
export const websiteSchema = (locale: Locale, name: string, description: string, keywords?: string): WithContext<WebSite> => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name,
  ...(name !== APP_NAME ? { alternateName: APP_NAME } : {}),
  url: absoluteUrl(localePath(locale, '/')),
  inLanguage: locale,
  description,
  ...(keywords ? { keywords } : {}),
  image: absoluteUrl('/icon'),
  author,
  publisher: author,
})

/**
 * The brand, for Google's logo and knowledge panel: a square logo of at least 112 px on a
 * crawlable URL (`/icon`, 512 px). Emitted on the home page only.
 */
export const organizationSchema = (locale: Locale, name: string): WithContext<Organization> => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name,
  ...(name !== APP_NAME ? { alternateName: APP_NAME } : {}),
  url: absoluteUrl(localePath(locale, '/')),
  logo: absoluteUrl('/icon'),
  founder: author,
})

export const gameSchema = (
  locale: Locale,
  name: string,
  description: string,
  path: string
): WithContext<VideoGame> => ({
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name,
  description,
  url: absoluteUrl(localePath(locale, path)),
  inLanguage: locale,
  genre: ['Puzzle', 'Word game', 'Crossword'],
  gamePlatform: ['Web browser', 'Android', 'iOS', 'Windows', 'macOS'],
  applicationCategory: 'GameApplication',
  operatingSystem: 'Any',
  playMode: 'SinglePlayer',
  // One free puzzle a month, then credit packs (`docs/BILLING.md`): free to try, not free.
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: 0,
    highPrice: Math.max(...CREDIT_PACKS.map(({ usd }) => usd)),
    priceCurrency: 'USD',
    offerCount: CREDIT_PACKS.length + 1,
  },
  image: absoluteUrl(ogImagePath(locale)),
  author,
})

/** `page` names the FAQ page itself; a FAQ that is one section of a larger page leaves it out. */
export const faqSchema = (
  items: { question: string; answer: string }[],
  page?: { locale: Locale; name: string; path: string; dateModified: Date }
): WithContext<FAQPage> => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  ...(page
    ? {
        name: page.name,
        url: absoluteUrl(localePath(page.locale, page.path)),
        inLanguage: page.locale,
        dateModified: page.dateModified.toISOString(),
      }
    : {}),
  mainEntity: items.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
})

export const breadcrumbSchema = (
  locale: Locale,
  crumbs: { name: string; path: string }[]
): WithContext<BreadcrumbList> => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: absoluteUrl(localePath(locale, path)),
  })),
})

/** Sample clues on a topic page, as a list of the words they define. */
export const sampleCluesSchema = (name: string, items: { clue: string; answer: string }[]): WithContext<ItemList> => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map(({ clue, answer }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: `${clue} — ${answer}`,
  })),
})

type PageInput = { locale: Locale; name: string; description: string; path: string; dateModified: Date }

const pageFields = ({ locale, name, description, path, dateModified }: PageInput) => ({
  name,
  description,
  url: absoluteUrl(localePath(locale, path)),
  inLanguage: locale,
  dateModified: dateModified.toISOString(),
  isPartOf: { '@type': 'WebSite' as const, name: APP_NAME, url: absoluteUrl(localePath(locale, '/')) },
})

/** A plain content page (privacy, terms). */
export const webPageSchema = (page: PageInput): WithContext<WebPage> => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  ...pageFields(page),
})

export const aboutPageSchema = (page: PageInput): WithContext<AboutPage> => ({
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  ...pageFields(page),
  author,
})

/** The topics hub: the page and the topic landing pages it links to. */
export const collectionPageSchema = (
  page: PageInput,
  items: { name: string; path: string }[]
): WithContext<CollectionPage> => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  ...pageFields(page),
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      url: absoluteUrl(localePath(page.locale, path)),
    })),
  },
})

/** "How to play": each section of the rules is a step. */
export const howToSchema = (page: PageInput, steps: { title: string; text: string }[]): WithContext<HowTo> => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  ...pageFields(page),
  step: steps.map(({ title, text }, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: title,
    text,
  })),
})

/**
 * A guide as an Article: its dates, its search phrasings as `keywords`, and for a non-Latin
 * language the title in Latin letters as `alternativeHeadline` (how many people type it). The
 * image is the language's site card; the author is the person behind the site, the publisher
 * the site itself.
 */
export const articleSchema = (
  locale: Locale,
  path: string,
  siteName: string,
  guide: {
    title: string
    description: string
    latinTitle?: string
    searchTerms: string[]
    published: string
    updated: string
  }
): WithContext<Article> => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${absoluteUrl(localePath(locale, path))}#article`,
  headline: guide.title,
  ...(guide.latinTitle ? { alternativeHeadline: guide.latinTitle } : {}),
  description: guide.description,
  url: absoluteUrl(localePath(locale, path)),
  mainEntityOfPage: absoluteUrl(localePath(locale, path)),
  image: absoluteUrl(ogImagePath(locale)),
  inLanguage: locale,
  datePublished: guide.published,
  dateModified: guide.updated,
  keywords: guide.searchTerms.join(', '),
  isAccessibleForFree: true,
  author,
  publisher: { '@type': 'Organization', name: siteName, url: absoluteUrl(localePath(locale, '/')), logo: absoluteUrl('/icon') },
  isPartOf: { '@type': 'WebSite', name: siteName, url: absoluteUrl(localePath(locale, '/')) },
})

/**
 * The daily crossword page: one URL whose puzzle changes every day, so the markup is evergreen —
 * nothing in it names the day or its words, and it never goes stale. The daily is free, unlike
 * the app `gameSchema` describes.
 */
export const dailyPageSchema = (page: PageInput, game: { name: string; description: string; siteName: string }): WithContext<WebPage> => {
  const url = absoluteUrl(localePath(page.locale, page.path))
  const mainEntity: Game = {
    '@type': 'Game',
    '@id': `${url}#game`,
    name: game.name,
    description: game.description,
    url,
    inLanguage: page.locale,
    genre: ['Crossword', 'Word game', 'Puzzle'],
    isAccessibleForFree: true,
    image: absoluteUrl(ogImagePath(page.locale)),
    author,
    publisher: { '@type': 'Organization', name: game.siteName, url: absoluteUrl(localePath(page.locale, '/')), logo: absoluteUrl('/icon') },
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    ...pageFields(page),
    isAccessibleForFree: true,
    mainEntity,
  }
}

/**
 * The custom maker, on its landing and use-case pages: a web app that is free to use — making,
 * editing and building the grid cost nothing (printing and publishing take credits, said in the
 * page's copy and FAQ). Its features are the maker's steps.
 */
export const makerSchema = (page: PageInput, app: { siteName: string; features: string[] }): WithContext<WebApplication> => ({
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  ...pageFields(page),
  applicationCategory: 'GameApplication',
  applicationSubCategory: 'Crossword maker',
  operatingSystem: 'Any',
  browserRequirements: 'Requires JavaScript',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
  featureList: app.features,
  image: absoluteUrl(ogMakerImagePath(page.locale)),
  author,
  publisher: { '@type': 'Organization', name: app.siteName, url: absoluteUrl(localePath(page.locale, '/')), logo: absoluteUrl('/icon') },
})

/** The gallery of player-made puzzles: each card links to the puzzle's one canonical URL, in any language. */
export const customGallerySchema = (page: PageInput, items: { name: string; url: string }[]): WithContext<CollectionPage> => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  ...pageFields(page),
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map(({ name, url }, index) => ({ '@type': 'ListItem', position: index + 1, name, url })),
  },
})

/**
 * A published custom puzzle in the gallery (only a listed one: the others are `noindex`). Its maker
 * is anonymous, so there is no author; the site publishes it.
 */
export const customPuzzleSchema = (puzzle: {
  url: string
  name: string
  description: string
  lang: string
  genre: string
  image: string
  published: string
  updated: string
  siteName: string
  siteLocale: Locale
}): WithContext<CreativeWork> => ({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  '@id': `${puzzle.url}#puzzle`,
  name: puzzle.name,
  description: puzzle.description,
  url: puzzle.url,
  inLanguage: puzzle.lang,
  genre: [puzzle.genre, 'Word game', 'Puzzle'],
  isAccessibleForFree: true,
  image: puzzle.image,
  datePublished: puzzle.published,
  dateModified: puzzle.updated,
  publisher: {
    '@type': 'Organization',
    name: puzzle.siteName,
    url: absoluteUrl(localePath(puzzle.siteLocale, '/')),
    logo: absoluteUrl('/icon'),
  },
})
