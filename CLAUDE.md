# Crossword AI

An AI crossword and scanword generator in forty-one languages: 11 free credits a month, then
credits (`docs/BILLING.md`). A Next.js App
Router PWA and an Express/Prisma API in `server/`, in one pnpm workspace. Words and clues are
written by Gemini natively per language and pooled in Postgres; every device excludes the
words it has seen, so nothing repeats until a player has used up a language's words. Seed words
(hand-written, and Claude-written in development) are the non-AI base; a free daily crossword per
language lives at `/[lang]/daily`.

**Stack:** Next.js 16 (App Router, `src/proxy.ts`) · React 19 · TypeScript 6 · Ant Design 6 +
Tailwind 4 (one token chain) · Zustand + immer · next-intl 4 · idb · pnpm · Express 5 · Prisma 6 ·
PostgreSQL 16 · `@google/genai` · Sentry · GA4. Built from `../who-wants-to-be-a-millionaire/docs/STACK_BLUEPRINT.md`.

## Commands

```bash
pnpm install                  # postinstall: prisma generate, then migrate deploy if Postgres is up (not in CI)
pnpm db:up && pnpm db:setup   # Postgres in Docker (port 5007), migrate + seed the hand-written words
POOL_REFILL_ENABLED=false pnpm dev   # web :7007 + api :9007; without the flag the refill job may call Gemini
pnpm verify                   # typecheck → typecheck:server → gates → lint → test → build — run before "done"
pnpm test:unit                # fast, no database (layout fuzzing, alphabet, validation, board logic)
pnpm test:integration         # real API against a throwaway crossword_test database, Gemini off
pnpm test:e2e                 # Playwright, needs `POOL_REFILL_ENABLED=false RATE_LIMIT_ENABLED=false BILLING_ENABLED=false pnpm dev`
node scripts/shot.mjs /en/credits [--mobile|--desktop] [--full]   # PNGs of one page (desktop + mobile), needs `pnpm dev`
pnpm screenshots              # re-capture the manifest's install screenshots, needs `pnpm dev` running
pnpm check:messages           # every catalogue matches en.json (keys, placeholders, plurals, nothing left in English)
pnpm i18n:sync --from=copy.json   # apply copy written per language to every catalogue (also --remove=, --show=)
pnpm --filter crossword-server exec tsx prisma/check-seed.ts [locale]   # validate seed words + prompt material
pnpm --filter crossword-server exec tsx prisma/seed-status.ts [locale [--sample=40]]   # seed counts per language; a language's words; a review sample
pnpm exec tsx scripts/custom-samples.ts [locale]   # lay out the maker's use-case samples again (after editing one, or a LAYOUT_VERSION change)
pnpm build:api                # server/dist + the deployable out/api release
pnpm env:base64 production | clip   # server/.env.production.local -> the ENV_API_BASE64 secret
gh workflow run deploy.yml    # redeploy web + API with no code change (a changed secret) — never a placeholder commit
```

## Where things live

| Looking for | Go to |
|---|---|
| Locales, formats, topics, sizes, the puzzle wire shape | `src/constants/puzzle.ts` ↔ twin `server/src/lib/puzzle.ts` |
| What a letter is (`ու`/`և` one cell, `ё`→`е`), typing rules | `src/constants/alphabet.ts` ↔ twin `server/src/lib/alphabet.ts` |
| Grid layout (classic, scanword), pure + seeded | `server/src/lib/layout/` — fuzzed in `tests/unit/layout/` |
| Native prompt material: style guides, examples, subtopics | `server/src/lib/content/{en,ru,hy}.ts` |
| Seed words (non-AI base, integration data) | hand-written `server/prisma/seed/entries.<locale>.json` (every language) · Claude-written `seed/claude/<locale>/*.json` (`docs/WORD_SEEDING_BRIEF.md`) · reader `prisma/seedFiles.ts` · loader `prisma/seed.ts` · checker `prisma/check-seed.ts` (balance too; `tests/unit/seed.spec.ts`) |
| The daily crossword | `docs/DAILY_PLAN.md` · `server/src/services/daily.ts` · job `jobs/dailyBuild.ts` · route `routes/daily.ts` · web `src/app/[lang]/daily/` + `src/components/daily/` |
| The custom maker (own words, any language) | `docs/CUSTOM_PLAN.md` (decisions, and what each phase built) · row checks: twin `src/constants/custom.ts` ↔ `server/src/lib/custom.ts` · layout `server/src/lib/layout/custom.ts` · route `routes/custom.ts` · web `src/app/[lang]/custom/`, `src/components/custom/`, `src/store/custom/editor/`, `src/helpers/custom/` · published puzzles: `POST /custom/publish`, page `src/app/[lang]/c/[id]/` → `CustomPuzzlePage` / `CustomBoard` (the shared board: `source` + `help` in `store/puzzle/play`, layouts in `BoardFrame`) · any-language cells: the `*In` functions in the alphabet twins · projects on the account: `src/store/custom/sync/` ↔ `/custom/projects` (`services/customProjects.ts`), guest pages move at sign-in (`startSession` in `routes/identity.ts`) · public pages, the gallery and reports: `services/customListing.ts` (checks → `indexedAt`), page `src/app/[lang]/custom/gallery/`, the admin's look at a reported page: `prisma/custom-review.ts` · use-case pages `src/app/[lang]/custom/[useCase]/` (presets `helpers/custom/presets.ts`, samples `src/content/customSamples/` laid out ahead by `scripts/custom-samples.ts`) |
| Generation: prompt, validation, judge pass | `server/src/services/entryGen.ts`, `entryValidation.ts` |
| The pool: upsert, diversity seeding, drawing, reports | `server/src/services/entryPool.ts` · refill job `server/src/jobs/poolRefill.ts` |
| Building + storing a puzzle, fallback ladder | `server/src/services/puzzleBuilder.ts` · routes `server/src/routes/puzzles.ts` |
| Gemini (model chain, cooldowns, the only key reader) | `server/src/lib/gemini.ts` |
| The board (grid, clue bar, lists, keyboard, toolbar) | `src/components/puzzle/` (layouts `BoardFrame`, pool puzzles `PuzzleBoard`) · state `src/store/puzzle/play/` (a pool or custom `source`) · rules `src/helpers/puzzle/` (`BoardPuzzle`) |
| Creating puzzles, seen-list | `src/store/puzzle/create/` · `src/helpers/puzzle/seen.ts` · `src/helpers/offline/db.ts` · account's list: `src/store/puzzle/plays/` → `POST /puzzles/plays` → `server/src/services/plays.ts` |
| Billing: free and bought credits, Paddle | `docs/BILLING.md` (model) · `docs/PADDLE_SETUP.md` (manual setup) · `server/src/services/billing.ts`, `paymentNotifications.ts` (admin mails), `lib/paddle.ts`, `routes/billing.ts` · prices `CREDIT_PACKS`/`SIZE_CREDITS` in the puzzle twins · web `src/components/billing/`, `src/store/billing/` |
| Keyboards (on-screen rows, physical-key fallback) | `src/constants/keyboards.ts` |
| Topic colours and icons | `src/constants/topicStyles.ts` |
| HTTP calls from the web | `src/api/puzzles/` — `endpoints`, `types`, `processors`, `main` |
| Locales, routing, metadata, hreflang | `src/i18n/` · catalogues `src/messages/` · adding a language: `docs/LANGUAGES_PLAN.md` (what each one needs) |
| Design tokens | `src/styles/tokens.ts` (owner) → `theme.ts` (antd) → `globals.css` §1 mirror + §2 `--ant-*` aliases |
| UI kit (antd wrappers) | `src/components/ui/` (`bare/` and `layout/` render on the server) |
| Guides (SEO/GEO articles, per language) | `src/content/` (typed copy, `guides/<locale>/<slug>.ts`, registry `index.ts`, languages `locales.ts`) · routes `src/app/[lang]/guides/` · `src/components/content/` · checks `tests/unit/content` · own pipeline `.github/workflows/content.yml` + `scripts/content/indexnow.mjs` (`docs/DEPLOYMENT.md`, "Content") |
| SEO/GEO: sitemap, robots, JSON-LD, link preview, llms.txt | `src/app/sitemap.ts`, `robots.ts`, `og/` + `src/components/brand/SocialCard.tsx`, `llms.txt/`, `src/linkedDataSchema/`, `src/helpers/llms.ts` |
| Printing a puzzle (PDF in every script, RTL mirrored) | `src/helpers/puzzle/pdf.ts` (layout) · `pdfText.ts` (script fonts, font runs, bidi, `unprintable`) · fonts `public/fonts/pdf/` (the custom maker's scripts beyond the site's languages too, each fetched only by a sheet that needs it), cut by `scripts/pdf-fonts.py` (fonttools) · a custom puzzle's print: `src/hooks/useCustomPdf.ts` → paid `POST /custom/print` (receipt) |
| Sharing a puzzle (app links, copy, share sheet) | `src/components/puzzle/ShareDialog.tsx` · `src/helpers/share.ts` |
| PWA: manifest, service worker, offline play shell | `src/app/manifest.ts` + `src/constants/pwa.ts` (screenshots in `public/screenshots/`), `src/app/sw.js/route.ts` + `src/helpers/pwa.ts`, `src/app/[lang]/play/` |
| Deploying | `docs/DEPLOYMENT.md` (how) · `docs/PRODUCTION_SETUP.md` (manual setup, in order) · `deployment/`, `.github/workflows/` |

Per-layer rules: `src/CLAUDE.md` (web) and `server/CLAUDE.md` (API).

## Working rules

- **Ask rather than guess.** When a feature or fix depends on something the request, the code and the
  docs don't settle (what the player sees, prices and limits, copy, what happens at the edges), ask the
  owner before building it; don't ask what the codebase already answers. For a large feature (a new
  page, flow, plan or anything touching money or data), interview the owner first, a few questions at a
  time, and write the answers into the plan's Decisions before writing code.
- **Inspect before writing.** Follow the structure of neighbouring files in the same domain.
- **Twin files stay identical** below their marker line (puzzle, alphabet, custom) — `tests/unit/twins.spec.ts`.
- **Named exports declared inline**; default exports only where a framework requires them.
- **Errors for two audiences**: translated copy by error *kind* in production (`ErrorAlert`,
  `classifyError`), the original message added in development. Never render a server's message.
  A deliberate silence goes through `reportError`.
- **Every user-visible string** is in `src/messages/en.json`, then written natively (not
  translated word for word) in every catalogue; `pnpm check:messages` keeps them in step. Write
  the copy for every language into one JSON file (scratchpad) and apply it with
  `pnpm i18n:sync --from=<file>`; read a key everywhere with `--show=`. Never open or edit the
  catalogues one by one. Copy is never machine-translated: Gemini writes only puzzle words and clues.
- **All-language work goes group by group.** Copy, samples or guides for every language are written a group of
  languages at a time; each group is applied, checked, committed and pushed on its own, and the feature's plan
  records which groups are done and which is next, so another session or machine resumes from there.
- **Never call Gemini without asking.** The owner's key is **paid, in development and in production**: every
  request costs money (prices and measured costs: `docs/WORD_SEEDING_PLAN.md`, "Sizes and cost"). Say what a
  run would cost when asking, and weigh tokens when changing the prompt, the models or the budget.
  The API with its refill job on calls it too: start it with `POOL_REFILL_ENABLED=false`. A hook asks first (`.claude/hooks/ask-before-gemini.mjs`).
- **Look at visual changes before calling them done:** `node scripts/shot.mjs <path>` (desktop
  and mobile), then open the PNGs. If nothing runs on :7007, start
  `POOL_REFILL_ENABLED=false pnpm dev` in the background.
- **Light only.** No `dark:`, no dark colour-scheme query. No hex outside the token files, no bare
  antd `Modal`/`Drawer`, no `var(--ant-*)` outside globals.css §2 — `pnpm gates` enforces it.
- **Server-render what crawlers should see.** Pages fetch through `src/helpers/serverData.ts`,
  which degrades to empty when the API is down.
- Comment only where the purpose is not obvious from the code.
- **Log what you find and leave.** A problem noticed during a task and not fixed in it (outside its
  scope, unreproduced, too big to fix on the side) goes into `docs/ISSUES.md`; an idea for a better
  experience, product or codebase goes into `docs/SUGGESTIONS.md`. Both in the task's commit, not only
  into the reply. Remove an entry in the commit that does it (or, for a suggestion, when it is turned down).

## Easy to get wrong

- **No word repeats for a device** (or, signed in, for an account on any device) **while unseen
  words remain**; only then do the oldest-seen come back (`READMIT_STEPS`), never the words of the
  player's latest ~20 puzzles. A language stops growing at `POOL_MAX_WORDS` (7,000). Entry
  ids are the identity a device excludes: never delete an `Entry` (retire it), never re-key one,
  and add a puzzle's ids to the seen-list when it *arrives* (created or opened from a link). A
  gate forbids deleting entries. The account's list is `PuzzlePlay`: one row per puzzle shown,
  its word states one byte each in word order — a puzzle's `entryIds` must never be reordered.
- **Money moves only with a ledger row.** `User.credits` changes in the same transaction as a
  `CreditEntry`; a puzzle is charged in the transaction that stores it, help on the board (check, reveal,
  clear wrong letters: `helpCredits`) by `POST /puzzles/:id/help` before the board changes. Stored amounts are **tenths of a credit**
  (`toTenths`/`fromTenths`); prices and the API speak credits. Webhooks are idempotent by
  `PaymentEvent.id` and the `Payment.status` guard — test redelivery when touching them.
- **Lengths are in cells, not string length.** Always `toCells` / `cellCount`. Armenian `ու`
  is one cell, `և` is one cell, and `'և'.toUpperCase()` is the classical `ԵՒ` — print letters
  with `displayCell`, never CSS `uppercase` (gated in `src/components/puzzle`).
- Normalization strips only stress marks and invisibles: NFD + dropping combining marks would
  turn `й` into `и`.
- **Code decides, the model speaks.** The layout, lengths, validation and difficulty are code;
  the model only proposes words and clues, which are dropped (never repaired) when invalid.
- **Gemini only on need, only in the background.** A request never waits on it: after a build the
  builder checks whether the player's *next* puzzle could be filled with unseen words and records
  the gap (`PoolDemand.shortfall`); the refill job (event-driven, no polling) generates exactly
  that, within `DAILY_CALL_BUDGET` (100 requests a day, hardcoded in `entryPool.ts`, failed and
  fallen-through requests counted too). `docs/WORD_SEEDING_PLAN.md`.
- **The daily crossword** draws only from the daily reserve (`Entry.dailyReserve`), which custom
  puzzles never touch; today's answers never reach `/[lang]/daily`'s HTML (`docs/DAILY_PLAN.md`).
- **Static rendering hinges on `src/i18n/request.ts`:** the locale comes from `lang()`, and
  `requestLocale` must never be destructured — that silently makes every page dynamic.
- `useSearchParams` needs a `<Suspense>` boundary; read `window.location` instead (see `OfflinePlay`).
- Integration tests only ever touch `crossword_test` (guarded in `tests/setup/integration.ts`).
- **The API's env file is picked by `NODE_ENV`:** `server/.env.<NODE_ENV>.local`, `development`
  when unset (`server/src/load-env.ts`, shared by `prisma.config.ts`). There is no `server/.env`.
