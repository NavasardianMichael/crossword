import type English from '@messages/en.json'
import { createTranslator } from 'next-intl'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { type Locale, LOCALE_LABELS, LOCALES } from '@i18n/config'
import { localePath } from '@i18n/pathname'
import { APP_NAME, AUTHOR } from '@constants/app'
import { CUSTOM_LISTING_MIN_SOLVES, CUSTOM_LISTING_MIN_WORDS } from '@constants/custom'
import { CHECK_CREDITS, CLEAR_WRONG_CREDITS, CREDIT_PACKS, CUSTOM_ACTION_CREDITS, DIFFICULTIES, FORMATS, FREE_MONTHLY_CREDITS, GRID_SPECS, REVEAL_CREDITS, SIZES, TOPICS } from '@constants/puzzle'
import { CUSTOM_USE_CASES, customUseCasePath, guidePath, ROUTES, topicPath } from '@constants/routes'
import { guidesFor } from '@content/index'
import { hasGuides } from '@content/locales'
import { languageValues, withLanguageValues } from '@helpers/siteLanguages'
import { absoluteUrl } from '@helpers/url'

/**
 * `/llms.txt` and `/llms-full.txt` (llmstxt.org): the site described for AI assistants and
 * answer engines, in Markdown. Built from the catalogues and the puzzle constants, so it can
 * never drift from what the pages say. Every URL is absolute and locale-prefixed.
 */
const MESSAGES_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '../messages')

const messagesFor = (locale: Locale) =>
  // Locale is a closed union, and the file name is `${locale}.json` in this directory.
  // eslint-disable-next-line security/detect-non-literal-fs-filename
  JSON.parse(readFileSync(path.join(MESSAGES_DIR, `${locale}.json`), 'utf8')) as typeof English

const translator = (locale: Locale) => createTranslator({ locale, messages: messagesFor(locale) })

type Section = { title: string; paragraphs: string[] }

/** The daily page's FAQ pairs (`Daily.faq<N>Question` / `Answer`), as `components/daily/DailyPage.tsx` shows them. */
const DAILY_FAQ = [1, 2, 3, 4, 5] as const
/** The maker's FAQ pairs (`Custom.faq<N>Question` / `Answer`), as its landing shows them. */
const MAKER_FAQ = [1, 2, 3, 4, 5] as const
type FaqGroup = { title: string; items: { question: string; answer: string }[] }

const url = (locale: Locale, routePath: string) => absoluteUrl(localePath(locale, routePath))

/** Facts an answer engine can quote, from the constants the app itself runs on. */
const keyFacts = (): string[] => {
  const grid = (format: (typeof FORMATS)[number]) =>
    SIZES.map((size) => `${GRID_SPECS[format][size].width}×${GRID_SPECS[format][size].height}`).join(' / ')
  return [
    `Free to try: ${FREE_MONTHLY_CREDITS} free credits a month — enough for a medium puzzle — with no account and no sign-up (an account adds ${FREE_MONTHLY_CREDITS} more; free credits don't carry over), then credit packs with no subscription (${CREDIT_PACKS.map(({ credits, usd }) => `${credits} credits for $${usd}`).join(', ')}). Opening a shared puzzle is always free; checking costs ${CHECK_CREDITS.cell} credit for a letter, ${CHECK_CREDITS.word} for a word and ${CHECK_CREDITS.puzzle} for the whole puzzle, revealing ${REVEAL_CREDITS.cell}, ${REVEAL_CREDITS.word} and ${REVEAL_CREDITS.puzzle}, and clearing wrong letters ${CLEAR_WRONG_CREDITS}.`,
    `Languages: ${LOCALES.map((locale) => LOCALE_LABELS[locale]).join(', ')} — each with its own word pool, written natively, not translated.`,
    `Daily crossword: a free classic crossword in every language, new every day at 00:00 UTC and the same for everyone, with no sign-up, at ${absoluteUrl(localePath('en', ROUTES.daily))} (and /<language>/daily); yesterday's answers are on the same page.`,
    `Crossword maker: anyone makes a classic crossword or a scanword from their own words and clues, in any language and script (not only these ${LOCALES.length}), at ${absoluteUrl(localePath('en', ROUTES.custom))} (and /<language>/custom), with pages for teachers, kids, gifts and language learners (/custom/teachers, /kids, /gifts, /learners). Making and editing are free; each PDF print and each publish (a page anyone with the link solves online, with free check and reveal if the creator allows, and the solvers' names and times for the creator) costs ${CUSTOM_ACTION_CREDITS} credits, so the free credits cover two a month. No AI writes these puzzles. A creator who signs in can make a published page public: once it has ${CUSTOM_LISTING_MIN_WORDS} or more words, ${CUSTOM_LISTING_MIN_SOLVES} solvers, a verified email and no open reports, it joins the gallery of player-made crosswords at ${absoluteUrl(localePath('en', ROUTES.customGallery))} and search results.`,
    `Formats: classic crossword (numbered Across/Down clue lists; ${grid('classic')} grids) and scanword (clues inside the grid with arrows; ${grid('scanword')} grids).`,
    `${TOPICS.length} topics, ${DIFFICULTIES.length} difficulty levels (easy, medium, hard) and ${SIZES.length} sizes (small, medium, large).`,
    "No repeats: each device (and each account) remembers the words it has been shown and leaves them out of new puzzles; only after a player has used up a language's unseen words do the oldest-seen ones come back.",
    'Words and clues are proposed by an AI model (Google Gemini); code builds the grid and drops any invalid word or clue.',
    'A progressive web app: installable, and puzzles already opened play offline. Puzzles can be shared by link and saved as a PDF.',
    `Made by ${AUTHOR.name} (${AUTHOR.url}).`,
  ]
}

const pageLinks = (locale: Locale): string[] => {
  const t = translator(locale)
  const link = (title: string, path: string, description: string) =>
    `- [${title}](${url(locale, path)}): ${description}`
  return [
    link(t('Seo.homeTitle'), ROUTES.home, t('Seo.homeDescription', languageValues(locale))),
    link(t('Seo.dailyTitle'), ROUTES.daily, t('Seo.dailyDescription')),
    link(t('Seo.crosswordTitle'), ROUTES.crossword, t('Seo.crosswordDescription')),
    link(t('Seo.scanwordTitle'), ROUTES.scanword, t('Seo.scanwordDescription')),
    link(t('Seo.customTitle'), ROUTES.custom, t('Seo.customDescription')),
    ...CUSTOM_USE_CASES.map((useCase) =>
      link(t(`CustomUseCases.${useCase}.metaTitle`), customUseCasePath(useCase), t(`CustomUseCases.${useCase}.metaDescription`))
    ),
    link(t('Seo.customGalleryTitle'), ROUTES.customGallery, t('Seo.customGalleryDescription')),
    link(t('Seo.rulesTitle'), ROUTES.rules, t('Seo.rulesDescription')),
    link(t('Seo.faqTitle'), ROUTES.faq, t('Seo.faqDescription')),
    link(t('Seo.creditsTitle'), ROUTES.credits, t('Seo.creditsDescription')),
    link(t('Seo.aboutTitle'), ROUTES.about, t('Seo.aboutDescription')),
    link(t('Seo.contactTitle'), ROUTES.contact, t('Seo.contactDescription')),
    link(t('Seo.topicsTitle'), ROUTES.topics, t('Seo.topicsDescription')),
    ...TOPICS.map((topic) =>
      link(
        t('Seo.topicTitle', { topic: t(`Topics.${topic}.name`) }),
        topicPath(topic),
        t(`Topics.${topic}.description`)
      )
    ),
    ...(hasGuides(locale)
      ? [
          link(t('Seo.guidesTitle'), ROUTES.guides, t('Seo.guidesDescription')),
          ...guidesFor(locale).map((guide) => link(guide.title, guidePath(guide.slug), guide.description)),
        ]
      : []),
  ]
}

const header = (): string[] => [
  `# ${APP_NAME}`,
  '',
  `> ${translator('en')('Common.tagline')}`,
  '',
  ...keyFacts().map((fact) => `- ${fact}`),
]

export const buildLlmsTxt = (): string =>
  [
    ...header(),
    '',
    ...LOCALES.flatMap((locale) => ['', `## ${LOCALE_LABELS[locale]}`, '', ...pageLinks(locale)]),
    '',
    '## Optional',
    '',
    `- [Full text](${absoluteUrl('/llms-full.txt')}): About, How to play and every FAQ answer, in every language`,
    `- [Privacy policy](${url('en', ROUTES.privacy)}): what is stored, where, and why`,
    `- [Sitemap](${absoluteUrl('/sitemap.xml')})`,
    '',
  ].join('\n')

const longForm = (locale: Locale): string[] => {
  const t = translator(locale)
  const sections = (namespace: 'About' | 'Rules') => [
    `### ${t(`${namespace}.title`)} (${url(locale, namespace === 'About' ? ROUTES.about : ROUTES.rules)})`,
    '',
    ...(t.raw(`${namespace}.sections`) as Section[]).flatMap(({ title, paragraphs }) => [
      `#### ${title}`,
      '',
      ...paragraphs.flatMap((paragraph) => [paragraph, '']),
    ]),
  ]
  const faq = (t.raw('Faq.groups') as FaqGroup[]).flatMap(({ title, items }) => [
    `#### ${title}`,
    '',
    ...items.flatMap(({ question, answer }) => [`**${question}**`, '', withLanguageValues(answer, locale), '']),
  ])
  const daily = DAILY_FAQ.flatMap((n) => [`**${t(`Daily.faq${n}Question`)}**`, '', t(`Daily.faq${n}Answer`), ''])
  const maker = MAKER_FAQ.flatMap((n) => [`**${t(`Custom.faq${n}Question`)}**`, '', t(`Custom.faq${n}Answer`), ''])
  return [
    `## ${LOCALE_LABELS[locale]}`,
    '',
    ...sections('About'),
    `### ${t('Daily.faqTitle')} (${url(locale, ROUTES.daily)})`,
    '',
    ...daily,
    `### ${t('Custom.faqTitle')} (${url(locale, ROUTES.custom)})`,
    '',
    ...maker,
    ...sections('Rules'),
    `### ${t('Faq.title')} (${url(locale, ROUTES.faq)})`,
    '',
    ...faq,
  ]
}

export const buildLlmsFullTxt = (): string => [...header(), '', ...LOCALES.flatMap(longForm)].join('\n')
