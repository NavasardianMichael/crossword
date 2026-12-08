# Web — invariants

- **Routing:** every page lives under `app/[lang]/`; internal links go through `AppLink` /
  `@i18n/navigation` (raw `next/link` and `next/navigation` routing are gated). Paths are
  locale-free constants in `constants/routes.ts`.
- **Metadata:** every page's `generateMetadata` goes through `pageMetadata()` (self-canonical,
  hreflang for all locales + `x-default`, site name and the language's `/og/<locale>.png` preview —
  a page's `openGraph` replaces the layout's; a shared puzzle gets its own `/og/p/<id>.png`, a published custom one `/og/c/<id>-<version>.png`, the maker's pages `/og/custom/<locale>.png`). Personal pages (`/p/[id]`, `/c/[id]`, `/play`, `/history`) pass
  `noIndex` (a published custom puzzle `/c/[id]` also passes `canonicalLocale`: one language, one canonical URL, and is indexed only while `listed`: public and in the gallery); `/play` is also disallowed in `robots.ts`, but `/history` (linked from the navigation)
  and `/p/` are not, so crawlers see their `noindex` and link-preview bots can read a shared puzzle. A preview never shows a clue or an answer.
- **Structured data:** builders in `linkedDataSchema/`; `ContentPage` emits its own (HowTo,
  AboutPage or WebPage + breadcrumb). Bump `CONTENT_UPDATED_AT` (`constants/legal.ts`) with the
  public copy — it is the sitemap `lastmod` and JSON-LD `dateModified`. `/llms.txt` and
  `/llms-full.txt` are generated from the catalogues (`helpers/llms.ts`).
- **Guides:** `content/guides/<locale>/<slug>.ts`, written natively per language (never translated);
  guides sharing a `key` are one page in several languages, each under its own slug, so their
  `pageMetadata` and sitemap entries carry only those languages (`languages`). Text links are
  locale-free paths (`RichText`). Bump a guide's `updated` with its text; a content-only push
  deploys through `content.yml`. Only `content/locales.ts` may reach the browser (nav links).
- **Data:** `api/<domain>/` (4 files) → `store/<domain>/<slice>/` → components. Server reads go
  through `helpers/serverData.ts` and degrade to empty.
- **The board:** rules are pure helpers (`helpers/puzzle/{model,cursor,check,seen}.ts`, unit
  tested); `store/puzzle/play` sequences them, keeps the clock and saves progress to IndexedDB
  (debounced, flushed on hide/pagehide). An unfinished game with letters in it asks before
  the page is left (`hooks/useLeaveGuard.ts`: `beforeunload`, a confirm on in-app links and Back, and
  `confirmLeave()` before any router call — New puzzle, the language switch). Typing goes through `foldTypedIn` / `mergeTypedIn` from
  `constants/alphabet.ts` — Armenian `ո` then `ւ` completes `ու` in the cell `ո` went into. The store plays a pool puzzle or a
  published custom one (`source`, any language tag); a custom puzzle's help is free or off, and it never touches the seen-list.
- **Accessibility:** the grid is an ARIA grid with one tab stop (roving tabindex), labelled
  cells, a polite live region for checks/reveals/solve, `aria-describedby` to the active clue.
  State is never colour alone (strike-through for wrong, corner flag for revealed). Targets are
  44 px or more. Touch devices get the on-screen keyboard; focusing a cell never opens the OS
  keyboard.
- **Design:** light only, playful "sticker" look. Colours are tokens (`styles/tokens.ts` → §1 of
  globals.css); a hex anywhere else fails `pnpm gates`. Buttons are `btn-chunky` + a variant
  (`primary`/`secondary`/`sun`/`outline`/`danger`, globals.css §6) or `ghost`. Topic colours
  are literal class sets in `constants/topicStyles.ts` — never build class names at runtime.
- **UI kit:** antd underneath, wrapped in `components/ui/` — `Button`, `IconButton`, `Dialog`
  (Modal or sheet), `SegmentedControl`, `Chip`, `Toggle`, `Spinner`, `ErrorAlert`, `Toaster`.
  Bare `Modal`/`Drawer` are gated.
- **Offline:** every received puzzle is saved to IndexedDB; the service worker sends an
  uncached `/[lang]/p/<id>` visit to the precached `/[lang]/play?id=<id>` shell. Nothing is
  prefetched: every puzzle is paid for when built (`docs/BILLING.md`).
- **Account seen-list:** signed in, `store/puzzle/plays` reports every game changed since the last
  report (`POST /puzzles/plays`, word states from `wordStates`): after progress is saved (debounced),
  when the page hides, and on sign-in, which also carries the games played here as a guest.
- **Custom projects on the account:** `store/custom/sync` compares the device's projects with the
  account's (`/custom/projects`), latest `updatedAt` wins; every write it makes to IndexedDB is
  conditional on the stored copy, and the autosave keeps its fields (`account`, `syncedAt`). Lists and the
  editor show only `isVisibleTo` projects: a guest's, or the signed-in account's.
- **Billing:** `store/billing` holds the bought credits and this month's free ones, refreshed on
  sign-in/out and after every create. A 402 from `POST /puzzles` opens `CreditsRefusalDialog`
  (sign in / buy credits), never a retry; other create failures go through `CreateErrorAlert`.
  Help on the board is paid too (`helpCredits`: check, reveal, clear wrong letters): `store/puzzle/play`
  asks the server first (`POST /puzzles/:id/help`) and changes the board only once it answers; a 402
  opens `PaymentRefusalDialog`, anything else is a toast. There is no free "check as I type". Paddle.js runs only on `/[lang]/payments/checkout`.
- **Hydration:** anything read from the device (settings, saved games, the seen-list) is read
  after mount; the server render assumes defaults.
