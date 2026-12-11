# The custom crossword maker

Anyone types their own words and clues, in any language, and gets a classic crossword or a scanword:
to print, or to share as a page others solve. **One URL per language: `/[lang]/custom`.** Written
for the Claude session that implements it. **Decided 2026-12-07** in an interview with the owner;
built phase by phase — see **Status** below for what is done and what comes next.

Why: the home page ranks for "AI crossword generator", but most people searching "crossword
generator / maker" want to make one from *their own* words (class, family, a gift). This feature
earns that keyword and gives the maker its own pages in every language.

## Decisions

| | |
|---|---|
| Input | **Words + the creator's own clues only.** No AI anywhere in this feature: no Gemini, no pool. |
| Audience | **Everyone.** Teachers, parents, gifts and events, language learners get their own pages, but no copy may read as "only for X". |
| Formats | **Classic and scanword.** Scanword clues must fit a cell (`MAX_SHORT_CLUE_LENGTH`, 24). |
| Languages | **Any script.** The 33 locales keep their exact cell rules; any other language splits into grapheme cells (`Intl.Segmenter`) and is typed with the device keyboard. |
| Fitting | **Every word is placed.** The grid grows until all fit. A word that shares no letter with any other is flagged before layout ("add a word that crosses it"). |
| Size | **Auto-sized to the words.** 5–50 words, each 2–20 cells. No size picker. |
| Answers | **One word, letters only.** Spaces, hyphens, apostrophes and digits are rejected by the form, not stripped. |
| Projects | **Free to create and edit, without limit.** Guests keep projects in the browser; signed-in creators' projects sync to the account. |
| Price | **5 credits for each PDF download and each publish**, every time, even with nothing changed (`CUSTOM_ACTION_CREDITS = 5` in the puzzle twins). The 11 free monthly credits cover two, so the SEO copy says "free". |
| Guests | Pay from the device's free credits like any spend. When those don't cover 5, they get `signInRequired` (buying needs an account), as today. |
| Republish | **Same link, updated.** Version goes up; solvers part-way through start over with a "This puzzle was updated" notice. |
| Solver help | **The creator decides** at publish: check/reveal on or off. When on, help is **free** to solvers. |
| Extras | Title + instructions, answer key page (PDF), optional word bank (PDF and page), completion message (shown when solved). |
| Results | **Names + times.** A solver may type a name at the end; the creator sees names, times and counts. |
| Indexing | **Unlisted (noindex) by default.** Signed-in creators can tick **Public**: the page joins the gallery and is indexed once it passes automatic checks. |
| URL | `/[lang]/custom` (the owner's choice over `/crossword-maker`: the path carries little ranking weight). |
| Keywords | **The maker owns "crossword maker / generator / make your own crossword"**; the home page is retitled to free AI crosswords and scanwords and links to the maker. |
| Entry | Row editor, paste a list, CSV/Excel upload. |
| Guides | **Four new maker guides in each of the 15 guide languages** (decided 2026-12-08): make a crossword with your own words, a crossword for a gift, vocabulary crosswords for class, a crossword in any language. The existing `make` and `teachers` guides (the AI generator) stay as they are; the new ones take their own slugs and phrases ("with your own words", "vocabulary"). |
| Use-case samples | **Each use-case page has a hand-written sample in each of the 33 languages** (decided 2026-12-08): 8–10 native words with clues, shown as the finished grid, and a "Start with these words" button that loads them into the editor. |
| Use-case presets | (decided 2026-12-08) **Teachers:** classic, answer key and word bank on, help off. **Kids:** classic, word bank on, help on. **Gifts:** help on, the completion message prompted (a placeholder suggests one). **Learners:** word bank on, help on, the puzzle language picker first. |

## Kept apart from the pool (easy to get wrong)

Custom words are **not `Entry` rows** and never touch the pool, the seen-lists, `PuzzlePlay`,
`PoolDemand` or the daily reserve. A custom puzzle is **not a `Puzzle` row** either: `Puzzle.entryIds`
and the byte-per-word play states assume pool entries. New tables, new routes, same board component.

## Pages

| Path | What | Index |
|---|---|---|
| `/[lang]/custom` | Landing + the maker: the editor above the fold, then how-to, examples, FAQ. Server-rendered copy; the editor is a client island. Lists the creator's projects. | yes, × 33 |
| `/[lang]/custom/teachers`, `/kids`, `/gifts`, `/learners` | Use-case pages: the same maker preset (e.g. answer key and word bank on for teachers, completion message for gifts), their own copy and a sample puzzle. English slugs, like topic slugs. | yes, × 33 |
| `/[lang]/custom/gallery` | Public puzzles that passed the checks, newest first, filtered to that page's language (plus an "other languages" section). | yes, × 33 |
| `/[lang]/custom/edit` | The editor for one project (`?id=`, read from `window.location`, no `useSearchParams`). | noindex |
| `/[lang]/c/<id>` | A published puzzle: title, instructions, empty grid, clue lists, word bank if on, "Play". The board opens full screen as for the daily. | noindex unless public and checked |

A published puzzle has **one canonical URL**: under its own language's prefix when that is one of
the 33, otherwise under `/en/`. The other 32 prefixes render the same page with a canonical link to it
and no hreflang set (it exists in one language only).

## The editor

- **Puzzle language** picker, separate from the UI language, defaulting to it: the 33 first, then a
  searchable list of languages named with `Intl.DisplayNames` in the UI language. Stored as a
  BCP-47 tag. Text direction comes from `Intl.Locale#getTextInfo()` with a fallback list for RTL
  scripts (the 33's RTL set plus e.g. `ku-Arab`, `ps`, `yi`, `sd`, `ug`, `dv`).
- **Format**: classic or scanword. Switching to scanword flags every clue over 24 characters.
- **Rows**: word + clue, with live checks: letters only (`\p{L}\p{M}` after normalization), 2–20
  cells (counted with the cell rules, never `.length`), duplicates, empty clue, a clue that contains
  its answer (warning only), scanword clue length, classic clue up to 120 characters.
- **Paste**: one pair per line, separated by tab (Excel, Google Sheets), ` - `, ` – `, ` — ` or `:`.
  A preview shows parsed rows and rejected lines before they are added.
- **Upload**: `.csv` and `.xlsx`, first two columns, header row detected. Parsed in the browser
  (pick a small, maintained xlsx reader; check its licence and bundle size).
- **Extras**: title, instructions, word bank on/off, completion message, help on/off (applies at
  publish), all editable for free.
- **Preview**: the grid is shown **filled with the answers** (the creator's view), built when the
  creator presses **Build the grid** (decided 2026-12-07: a button, not a rebuild on every edit),
  then **Shuffle** for another layout (free). An edit to the words greys the grid until it is built
  again; clue edits show at once. There is no free empty-grid view, and print CSS hides the
  editor: the empty grid is what the PDF and the published page sell.
- Projects autosave (IndexedDB via `helpers/offline/db.ts`; to the account when signed in).

## Cells in any language

- The 33 locales: `toCells` / `normalizeWord` / `displayCell` as they are.
- Any other tag: NFC, strip invisibles and stress marks only (never NFD + drop marks), lowercase with
  `toLocaleLowerCase(tag)`, split with `Intl.Segmenter(tag, { granularity: 'grapheme' })`, print with
  `toLocaleUpperCase(tag)` (Turkish `i` → `İ` comes for free). Add these as tag-taking variants in
  **both alphabet twins**.
- Board input for other tags: no on-screen keyboard; focus a hidden input so the device keyboard
  (and IMEs) type, and match each typed grapheme against the cell.

## Layout

Same engine (`server/src/lib/layout/`), new option `placeAll` (`layout/custom.ts`):
1. Before layout, flag words that share no cell with any other word, and stop.
2. Start from an estimated box (total cells and the longest word), try N seeds; if a seed places
   every word, keep the most compact result. Otherwise grow the box a step and repeat, up to a cap
   (classic about 30×30; scanword keeps its portrait ratio). Report "can't fit these words" only
   past the cap.
3. Classic crops to what was placed (as today). Scanword fills empty cells with stickers (as today).
4. Deterministic from `(words, format, seed, LAYOUT_VERSION)`: the browser gets layouts from a
   stateless, rate-limited `POST /custom/layout` (free). Publishing sends the words and seed, and the
   server **re-runs and re-validates** the layout itself, never trusting a client grid.
5. Fuzz `placeAll` and growth in `tests/unit/layout/` next to the existing fuzzing, including 2-cell
   words, grapheme scripts and 50-word lists.

## Money

- New `CreditReason` and `SpendReason` values `customPrint`, `customPublish`. Every charge is a
  `CreditEntry` in the same transaction as the change, in tenths, free credits first, guest per-IP
  limits as for generation (`docs/BILLING.md`).
- **Print**: `POST /custom/print` charges 5 and returns a receipt. The browser renders the PDF
  (`helpers/puzzle/pdf.ts`, with the answer key page and word bank). A receipt allows **one**
  successful download within 10 minutes, so a failed render can retry without paying twice.
- **Publish / republish**: `POST /custom/publish` charges 5 in the transaction that writes the new
  version.
- Help on custom pages never charges (no `/puzzles/:id/help`); when the creator turned it off, the
  toolbar hides check and reveal.
- Document both in `docs/BILLING.md`; the credits page and FAQ say "making and editing is free; two
  prints or shares a month are free; more with credits".

## Data

```text
CustomProject   id, userId?, title, instructions, lang (BCP-47), format, items Json [{answer, clue}],
                wordBank, answerKey, helpAllowed, completionMessage, seed, createdAt, updatedAt
                (accounts only; guests keep the same shape in IndexedDB and upload it on sign-in)
CustomPuzzle    id (10 base62, like Puzzle), projectId?, ownerHolder (user:<id> | guest:<id>),
                version, lang, format, layoutVersion, data Json (view: grid, clues, title, extras),
                solution, helpAllowed, isPublic, indexedAt?, unlistedAt?, reportCount,
                playCount, solveCount, publishedAt, updatedAt
CustomSolve     id, puzzleId, version, name (≤ 40, optional), seconds, deviceKey (hashed), createdAt
CustomReport    id, puzzleId, reason (REPORT_REASONS), note, ipHash, createdAt
```

Ownership for republish: `ownerHolder` must match the request's holder; a guest's puzzle moves to the
account when they sign in. One `CustomSolve` per device per version.

## Public, gallery, moderation

- Only **signed-in** creators can tick Public.
- Indexed (`indexedAt` set, in the sitemap and gallery) when: 10+ words, 3+ solves from different
  devices, no open reports, verified email.
- Every custom page has a Report button. Two reports, or one `offensive`, **unlists automatically**
  (noindex, out of the gallery, the link keeps working) and emails the admin (the existing mailer).
- The completion message and solution reach the solver's device, as every puzzle's do: say so in the
  editor ("visible to anyone who looks at the page's code"), not a secret.

## SEO / GEO

- **Retitle the home page** in all 33: free AI crosswords and scanwords in the language, no
  "generator". The maker's title and H1 target "make your own crossword, free" with the
  language's real search phrases, written natively (e.g. ru «Создать кроссворд онлайн бесплатно —
  со своими словами», es «Crear crucigrama gratis con tus palabras»), not translated.
- The header gets a "Create" link in every language; the home hero links to the maker.
- JSON-LD: `WebApplication` (offer price 0) + `HowTo` + `FAQPage` + `BreadcrumbList` on the maker and
  use-case pages; `ItemList` on the gallery; `CreativeWork` on an indexed public puzzle. Through
  `src/linkedDataSchema/`.
- Link preview images (`og/`): one for the maker; one per published puzzle (its title over the empty
  grid, never answers).
- Sitemap: the maker, four use-case pages and the gallery × 33 with hreflang; indexed public puzzles
  once each at their canonical URL (newest N if it grows large).
- `llms.txt` / `llms-full.txt`: what the maker does, its price in plain words, the any-language support.
- Guides (`src/content/guides/`, the 15 guide languages): "How to make a crossword", "A crossword for
  a birthday or a gift", "Vocabulary crosswords for class", "Making a crossword in any language".
- Copy: all strings in `en.json`, written natively for all 33 and applied with
  `pnpm i18n:sync --from=<file>`. The privacy page gains the solver names and custom puzzles.

## Status

Work through the phases in order; a new session starts at the first one not marked done, reads
this whole file first, and marks its phase done here (with "What was built" notes) in the same
commit as the code. Problems found along the way and not fixed in the phase go into
`docs/ISSUES.md`, ideas for improvements into `docs/SUGGESTIONS.md`.

| # | Phase | Status |
|---|---|---|
| 1 | Any-script cells (twins) + every-word layout + fuzz tests | **Done 2026-12-07** |
| 2 | Editor (rows, paste, upload, extras, preview, Shuffle) + local projects + the maker landing | **Done 2026-12-07** |
| 3 | Print: billing reasons, `POST /custom/print`, PDF with answer key and word bank | **Done 2026-12-07** |
| 4 | Publish: tables, `POST /custom/publish`, `/[lang]/c/<id>`, board for custom puzzles (help toggle, completion message, device keyboard for other scripts), results (names + times), republish | **Done 2026-12-07** |
| 5 | Accounts: project sync, guest → account handover | **Done 2026-12-08** |
| 6 | Public: checks, gallery, reports, auto-unlist, admin mail, sitemap | **Done 2026-12-08** |
| 7 | SEO: home retitle, use-case pages, JSON-LD, OG images, llms files, guides, navigation | **Done 2026-12-09** |
| 8 | Discoverability: the two-mode switch, "Make your own" in the header, the third home card | **Done 2026-12-10** |

Each phase ends with `pnpm verify` and screenshots (`node scripts/shot.mjs`); billing phases add
integration tests (charge, insufficient credits, guest `signInRequired`, print receipt retry,
republish ownership).

### Phase 1 — what was built

- **Limits** in the puzzle twins: `CUSTOM_MIN_WORDS` 5, `CUSTOM_MAX_WORDS` 50,
  `CUSTOM_MIN_WORD_LENGTH` 2, `CUSTOM_MAX_WORD_LENGTH` 20, `CUSTOM_MAX_CLUE_LENGTH` 120.
  `CUSTOM_ACTION_CREDITS` is left for phase 3, with the billing reasons.
- **Cells in any language**, in both alphabet twins: `isLanguageTag`, `tagLocale` (a tag of one of
  the 33 → that locale's exact rules), and tag-taking variants `normalizeWordIn`, `toCellsIn`,
  `cellCountIn`, `displayCellIn`, `displayWordIn`, `foldTypedIn`, `mergeTypedIn`,
  `compositionOpenIn`. Other tags: grapheme cells, every mark kept, invisibles dropped,
  `toLocaleLowerCase/UpperCase(tag)` (Turkish `I` → `ı`, `i` → `İ`); Georgian and Cherokee are never
  case-mapped for display (Cherokee not lowercased either). Callers validate the tag with
  `isLanguageTag` first: an invalid tag throws. Tests: `tests/unit/alphabet.spec.ts`.
- **Layout** (`server/src/lib/layout/custom.ts`): `layoutCustom(format, cells[], { seed })` returns
  `{ ok: true, layout }`, `{ ok: false, reason: 'unconnectable', words }` (outside the largest group of
  words sharing letters, checked before any layout) or `{ ok: false, reason: 'noFit', words }` (the
  words the fullest attempt in the largest box left out). Boxes grow from an estimate to
  `CUSTOM_MAX_BOX` (classic 32×32, cropped; scanword 26×34, portrait), 40 attempts each. Engine
  option `placeAll`: keeps same-stem words and alternates best-first attempts with
  most-constrained-first ones (the word with the fewest legal spots goes next). The scanword seed
  falls back to a short word when a list has none of 4+ (pool lists always do, so pool layouts are
  unchanged and `LAYOUT_VERSION` stays 1).
- **Measured** (200 random English lists of 5–50 words): classic 2 and scanword 4 cannot be built
  (e.g. `stone, jar, dragon, pine, yak`: `jar` and `yak` can only meet at their one `a`, and every way
  lays two words flush); median 12 ms, p95 about 40 ms, max about 60 ms. More attempts did not help.
  The editor must therefore show `noFit` words with a hint: add a word that links them, or try
  classic (a scanword needs a clue cell before every answer, so it fails more often).
- Tests: `tests/unit/layout/custom.spec.ts` (fuzz, stems, 2-cell words, Georgian, reproducibility,
  unbuildable and unconnectable lists); grid invariants shared in `tests/unit/layout/invariants.ts`.

### Phase 2 — what was built

- **Decided with the owner (2026-12-07):** the maker stays **hidden until phase 4**: `/[lang]/custom`
  and `/custom/edit` are `noIndex`, out of the sitemap (`ROUTES.custom` is not in `INDEXABLE_ROUTES`)
  and the navigation, with no Print/Publish buttons yet; phase 4 adds the buttons and lists the page,
  phase 7 gives it its SEO. The preview is built **on a button**. `.xlsx` is read with
  **read-excel-file** (MIT), its single-thread build (`read-excel-file/universal-single-thread`: no
  worker, so no `blob:` for a CSP to allow), imported only when a file is chosen. The landing's editor
  **edits a new project**: kept once something is typed, and the address becomes
  `/custom/edit?id=…` through `history.replaceState` (no reload).
- **Shared checks — a third twin pair**, `src/constants/custom.ts` ↔ `server/src/lib/custom.ts`
  (`tests/unit/twins.spec.ts`): `checkCustomItem(s)` (issues `answerMissing`, `letters`, `script`,
  `tooShort`, `tooLong`, `duplicate`, `clueMissing`, `clueTooLong`, and the warning
  `clueHasAnswer`), `isCustomListReady`, `unconnectable` (moved here from `layout/custom.ts`, so the
  editor flags those words before asking the server), the wire types `CustomGrid` /
  `CustomLayoutView`, and the extras' limits (title 80, instructions 600, message 300). Tests:
  `tests/unit/custom.spec.ts`.
- **`POST /custom/layout`** (`routes/custom.ts` → `services/custom.ts`): `{ lang, format, seed, items }`
  with blank rows left out; refuses (400) a list the editor would not send; 30 a minute per address;
  250 ms layout budget. `layoutCustom`'s `noFit` hint pass now has its own 80 ms budget past the
  deadline (it ran unbounded: 0.5 s on 50 long unbuildable words; now about 0.35 s worst).
  Integration: `tests/integration/custom.spec.ts`.
- **Web:** `api/custom/`, `store/custom/editor` (project, autosave 400 ms after the last edit and on
  hide, build/shuffle, imports), `helpers/custom/` (`project.ts` the device's project shape,
  `importRows.ts` paste/CSV/table parsing with header detection, `spreadsheet.ts` the file reader,
  `languages.ts` the language list, names and text direction), IndexedDB store `customProjects`
  (`IDB_VERSION` 2; an older tab steps aside on `blocking`), components in `components/custom/`
  (`CustomMaker`, `WordRows`, `ImportDialog`, `ExtrasPanel`, `PreviewPanel`, `CustomGridPreview`,
  `LanguagePicker`, `CustomProjects`); the board's arrow and sticker constants moved to
  `components/puzzle/gridParts.ts` so the preview draws scanwords the same way. Tests:
  `tests/unit/customImport.spec.ts`.
- **Project shape** (`helpers/custom/project.ts`): rows carry an `id` (React keys only, dropped when
  sent); `answerKey` was added to the plan's fields (a toggle, on by default; the teachers' preset
  will rely on it). New projects start with five blank rows, `helpAllowed` on, word bank off.
- **Languages:** the 33 first, then about 120 more (`MORE_LANGUAGE_TAGS`, Turkish first: it is not
  among the 33), named with `Intl.DisplayNames`; any other code the browser can name may be typed.
  Direction from `Intl.Locale#getTextInfo()`, else the tag's likely script (Arabic, Hebrew, Thaana…).
- **Copy:** `Custom.*` and `Seo.custom*` in all 33 catalogues, written natively per language.
  Copy is never machine-translated any more: `pnpm i18n:sync` lost its Gemini mode (owner's
  decision, 2026-12-07) and only applies text written per language.

### Phase 3 — what was built

- **Decided with the owner (2026-12-07):** a PDF in a script outside the 33 **loads that script's font on
  demand** rather than refusing to print. The fonts are self-hosted in `public/fonts/pdf/` (no third-party
  request; the service worker caches a font once fetched), each fetched only by a sheet with text in it.
- **Money:** `CUSTOM_ACTION_CREDITS` (5) in the puzzle twins; `CreditReason` / `SpendReason` gained
  `customPrint` and `customPublish` (migration `20261207120000_custom_print`); `services/billing.ts ›
  chargeForCustom(tx, payer, action, id)` (free credits first, never the hourly brake, which counts only
  generation). `docs/BILLING.md` has the section. The credits page and FAQ line ("making and editing is
  free…") waits for phase 4, when the maker is listed; the maker's own FAQ has it (`Custom.faq5`).
- **`POST /custom/print`** (`routes/custom.ts` → `services/custom.ts › printCustom`): the layout request
  plus an optional `receipt`; re-runs the checks and the layout (a 1 s budget, so the same seed reaches the
  preview's grid) and charges in the transaction that writes `CustomPrint` (holder, SHA-256 of language,
  format, seed, answers and clues, words, `usedAt`). A receipt held by the same holder for the same content,
  younger than 10 minutes and not spent, answers again without charging; `POST /custom/print/:receipt/done`
  spends it. 30 prints an hour per address. Integration: guest charge, free retry, other words or another
  device pay again, spent and expired receipts, bought credits with a ledger row, 402 without a receipt,
  400s (`tests/integration/custom.spec.ts`).
- **PDF** (`helpers/puzzle/pdf.ts`): takes a `PdfPuzzle` (a `PuzzleView`, or a custom grid whose `locale`
  is any BCP-47 tag), optional `instructions` (under the header), a `wordBank` (a framed list after the
  clues; on a page of its own when it does not fit; a scanword's grid shrinks to leave it room), and a
  header that wraps a long title. `labels.playOnline` became `labels.footer`. Direction comes from
  `textDirection` for tags outside the 33.
- **Fonts on demand** (`pdfText.ts`, `scripts/pdf-fonts.py`, which now cuts only the scripts named on its
  command line): 21 new cuts — Georgian, Ethiopic, Gujarati, Gurmukhi, Kannada, Malayalam, Oriya, Telugu,
  Sinhala, Myanmar, Khmer, Lao, Tibetan (Noto Serif: there is no sans), Thaana, Ol Chiki, Meetei Mayek,
  Cherokee, Canadian syllabics, Tifinagh (one static weight), Traditional Chinese (Big5, 5 MB, picked by the
  tag's script: `zh-TW`, `yue`) and `extended` (Noto Sans: the Latin, IPA and Cyrillic letters Nunito
  lacks — Lingala ɔ ɛ, Hausa ƙ; the list of what Nunito has is checked against the font in a test).
  `unprintable(texts)` names letters of any other script (Mongolian, Syriac…): the dialog says so and does
  not charge. fontkit crashes on some Gurmukhi and Malayalam mark anchors, so the new scripts shape without
  GPOS positioning (pdf-lib never draws those offsets anyway). Tests: one sheet per script, the Han font by
  tag, a right-to-left custom sheet with instructions and a word bank (`tests/unit/pdf.spec.ts`).
- **Web:** `api/custom` (`customPrintAPI`, `customPrintDoneAPI`), `hooks/useCustomPdf.ts` (opens the tab
  inside the click, pays, builds, spends the receipt; keeps a failed attempt's receipt for 9 minutes),
  `components/custom/PrintDialog.tsx` (look, answer key and word bank — the project's own toggles — the
  price against the balance, "already paid" for a retry, the unprintable note), a **Print** button beside
  Shuffle for an up-to-date grid. A 402 opens `PaymentRefusalDialog` (`subject: 'print'`). PDF labels are in
  the site's language; the sheet reads in the puzzle's direction; the word bank is sorted with
  `Intl.Collator(tag)`; the footer points to the maker.

### Phase 4 — what was built

- **Data** (migration `20261207180000_custom_publish`): `CustomPuzzle` (the plan's columns; `data` is the
  `CustomPuzzleView` minus id, version and dates, solution and completion message included) and
  `CustomSolve` (`version`, optional `name`, `seconds`, `helped` — the solver revealed letters, added for the
  creator's list — and `deviceKey`, SHA-256 of the solver's holder; unique per puzzle, version and device).
  `CustomReport` waits for phase 6. Wire types in the custom twins: `CustomPuzzleView`, `CustomPuzzleWord`,
  `CustomSolveView`, `CustomResultsView`, `CUSTOM_MAX_SOLVER_NAME_LENGTH` (40), `CUSTOM_MAX_SOLVE_SECONDS`.
- **API** (`routes/custom.ts` → `services/custom.ts`): `POST /custom/publish` (the layout request plus the
  extras, `projectId`, and `puzzleId` to republish; 20 an hour per address; extras trimmed, control characters
  dropped, limits in code points) lays out again (1 s budget) and charges `customPublish` with
  `<id>:<version>` in the writing transaction; republishing someone else's puzzle is a 403, an unknown one a
  404, neither charged. `GET /custom/puzzles/:id` (no-cache), `POST /custom/puzzles/:id/start` (a play),
  `POST /custom/puzzles/:id/solve` (`{ version, seconds, helped, name? }`: the first send keeps the time, a
  later one only sets the name; an old version's solve answers `recorded: false`), `GET
  /custom/puzzles/:id/results` (its holder only: counts, then solves, live version first, fastest first, up
  to 500). Word order in the view is the layout's: **a scanword's clue cells name words by their place in
  that list** — phase 2's preview and phase 3's `sheetOf` looked words up by their row (`word.id`) instead, so
  a scanword could print or preview another word's clue in a cell; both are fixed, `sheetOf` moved to
  `helpers/custom/sheet.ts` and is tested (`tests/unit/customSheet.spec.ts`). Integration: charge and page,
  republish ownership and version, 402 storing nothing, bad extras, one solve per device and version, the
  results for the creator only, an old version's solve ignored.
- **The board is shared.** `store/puzzle/play` holds a `source` (`{ kind: 'pool' | 'custom', puzzle }`) and a
  `help` mode (`paid`, `free`, `off`); the board reads a `BoardPuzzle` (`helpers/puzzle/model.ts`: the
  geometry, cells, words and solution, `locale` any tag; a custom puzzle's id is `c:<id>`, so its IndexedDB
  progress is apart, with its `version`). Typing goes through the `*In` alphabet functions; direction through
  `puzzleDirection` (`helpers/custom/languages.ts`). Free help applies at once; `off` hides check, reveal and
  clearing wrong letters; a custom board has no PDF, report or new puzzle, never touches the seen-list or the
  account's plays, and records its solve with `POST /custom/puzzles/:id/solve`. The three layouts moved from
  `PuzzleBoard` into `components/puzzle/BoardFrame.tsx`; `usePoolPuzzle()` is the pool puzzle for what only it
  has (heading, share text, PDF, reports).
- **Other scripts on touch screens:** the on-screen keyboard of a tag outside the 33 is a **visible** field
  (not the plan's hidden input: a hidden one cannot be told apart from a broken grid, and some phones will not
  open a keyboard for it) beside Direction and Erase; it opens the device's keyboard, any input method, and
  each typed grapheme (`Intl.Segmenter`) goes to the cursor. Backspace on the empty field erases, Enter moves on.
- **Pages:** `/[lang]/c/<id>` (`components/custom/CustomPuzzlePage.tsx`): server-rendered title,
  instructions, language, help on/off, the empty grid (`CustomGridPreview empty`), a classic's clue lists, the
  word bank, Play / Continue / See your solved grid, Share, and a "make your own" box; Play opens
  `CustomBoard` at the same URL (back returns to the page). Progress of an older version is dropped with "This
  puzzle was updated…". The solved dialog shows the creator's message and asks for the solver's name, and
  leads to the maker. `noIndex`; `pageMetadata({ canonicalLocale })` canonicals every prefix to the puzzle's
  language (or `/en/`) with no hreflang. Offline play of a published puzzle is not offered (the service worker
  sends only `/p/` to the play shell).
- **Editor:** a **Publish** button beside Print for an up-to-date grid (`PublishDialog`: help and word bank
  toggles, the "answers travel with the page" note, the price; republishing says solvers start over);
  `hooks/useCustomPublish.ts`; the project remembers `published: { id, version, key }` (`publishKey`), so the
  panel shows the link, **Share** (`ShareDialog` takes a `link`), **Results** (`ResultsDialog`) and "changed
  since you published". A 403/404 on republish (another device or account published it) forgets the page and
  says the next publish makes a new one.
- **Listed:** `/[lang]/custom` is indexed and in `INDEXABLE_ROUTES` / the sitemap (weekly, 0.8) and
  `llms.txt` (a key fact with the price); the credits page (`Credits.custom*`) and the home FAQ (`faq7`) give
  the price. The navigation link and the maker's SEO stay with phase 7. The privacy page's "on our server"
  section names published puzzles and solver names. `Faq.groups` (the /faq page) does not mention the maker
  yet: phase 7.

### Phase 5 — what was built

- **Data** (migration `20261208120000_custom_projects`): `CustomProject`, keyed `(userId, id)` — the id is the
  device's 12-character project id, so two accounts never collide — with the plan's columns, `items` as typed
  (blank rows included), `published` (`{ id, version, key }` or null), the device's `createdAt` and `editedAt`
  (its `updatedAt`: **the latest edit wins**), and the server's own `updatedAt`. Accounts only: guests keep
  theirs in IndexedDB. Twins: `CustomProjectRecord` (the wire shape: the device's project minus row ids and
  device state), `CustomProjectStamp`, `CustomProjectSaveResult`, `CustomPublishedRef`, `isCustomProjectId`,
  `CUSTOM_MAX_PROJECTS` (500 per account; more stay on their device), `CUSTOM_SYNC_BATCH` (10),
  `CUSTOM_SYNC_DELETES` (100), and the draft bounds `CUSTOM_DRAFT_ANSWER_LENGTH` (60) /
  `CUSTOM_DRAFT_CLUE_LENGTH` (200) — the editor's `maxLength`, now also applied to imports (`clampDraft`), so a
  project always fits the 64 KB body limit.
- **API** (`routes/custom.ts` → `services/customProjects.ts`, signed in only): `GET /custom/projects` (every
  project's `{ id, updatedAt }`), `GET /custom/projects/records?ids=` (up to 10 in full), `POST /custom/projects`
  (`{ projects, deleted }`; per project `kept`, `newer` with the account's later copy, or `full`). A replace is one
  conditional update (`editedAt <= sent`), so two devices sending at once cannot let the older edit win. Drafts
  are checked for shape and the editor's bounds only, never `checkCustomItems`. Integration: kept and read back
  by that account only, the same id in two accounts, latest edit wins, deletions, the limit, 401s and 400s.
- **Guest → account handover.** `routes/identity.ts › startSession` (password sign-in, password reset, Google's
  callback) moves the device's guest pages (`CustomPuzzle.ownerHolder` `guest:<cookie>` → `user:<id>`,
  `services/custom.ts › claimGuestPuzzles`); a failure never fails the sign-in. The guest cookie stays (a new
  one would mint new free credits). Projects go up from the device (below). Integration: published as a guest,
  signed in with that cookie, republished and results read with the session; the old guest cookie gets 403.
- **Web — `store/custom/sync`.** The device is the source: a full sync (the maker opening, signed in; and
  before the editor says `missing`) compares with the stamps, fetches what it lacks or holds older, drops what
  another device deleted (synced, unchanged here, gone from the account), then pushes; a push (4 s after each
  autosave, at once when the page hides, and from `AppEffects` on sign-in — a guest's projects join the first
  account signed in, as guest games do) sends edited projects and deletions. Device state on the project
  (`helpers/custom/project.ts`): `account` (set at creation when signed in, or when first synced), `syncedAt` (the
  `updatedAt` the account holds; behind `updatedAt` means edits to send), `deletedAt` (a synced project deleted
  here stays, hidden, until the deletion reaches the account). Every write the sync makes is conditional on the
  stored copy (`replaceCustomProject`, `markCustomProjectSynced`, `dropCustomProject` in `helpers/offline/db.ts`),
  and the autosave keeps the sync's fields, so neither undoes the other. An edit made here after another device
  deleted the project brings it back (edit wins).
- **Who sees what on a shared device** (`isVisibleTo`): a guest's projects, and the signed-in account's. Another
  account's stay hidden in IndexedDB until it signs in again; signing out closes an open account project (the
  landing starts a new one, the edit page says `missing`). The maker opens its project only once the session is
  known. `refresh()` takes a later edit from another device into the open project when nothing typed here
  waits to be saved.
- **Publish key.** `published.key` is now a short digest of what the page shows (`publishKey`, cyrb53 × 2) instead
  of the content itself (up to ~40 KB, which would not fit a sync request); `normalizeProject` turns a stored
  content key into its digest, so projects published before keep their "up to date" state.
- **Copy:** `Custom.projects.hintAccount`, `deleteTextAccount`, `missingAccount` (signed-in variants) and a
  privacy paragraph (projects kept in the account; guest pages move on sign-in) in all 33; `LEGAL_UPDATED_AT`
  bumped. Tests: `tests/unit/customProject.spec.ts` (record round trip, clamping, visibility, what needs a sync,
  the key and its legacy form).

### Phase 6 — what was built

- **Public is the creator's own switch, free, separate from publishing.** A published page starts private
  (unlisted, `noindex`); the published box in the editor shows a "Public" toggle (`GalleryListing`) to a
  signed-in creator (`POST /custom/puzzles/:id/listing`, `requireAuth`, owner only) and a sign-in link to a guest.
  It lives on the page (`CustomPuzzle.isPublic`), not on the project, so no sync field was added. Under the toggle
  one line says what is still missing, in the order the checks read: unlisted after reports, email not
  verified, fewer than `CUSTOM_LISTING_MIN_WORDS` (10) words, an open report, fewer than
  `CUSTOM_LISTING_MIN_SOLVES` (3) solves; or "in the gallery" with a link.
- **The checks** (`services/customListing.ts`, `reviewListing`): public, not `unlistedAt`, the owner's email
  verified, 10+ words, 3+ `CustomSolve` rows **of the live version** (one per device per version, so distinct
  devices, and a republish starts the count again), no open report → `indexedAt` set, else cleared. Run after
  every event that can change them: a toggle, a publish/republish, a solve (`reviewAfterSolve`: only a public page
  not yet listed), a report, the admin's review. `CustomPuzzleView.listed` (= `indexedAt` and not `unlistedAt`)
  drives the page's `noIndex`.
- **Reports** (`CustomReport`, `POST /custom/puzzles/:id/report`, 20/h per IP): reasons are the custom twins'
  `CUSTOM_REPORT_REASONS` (`offensive`, `spam`, `personal`, `other`; a note required for `other`), one per
  address (`reporterKey`, the same one-way IP hash as clue reports; a repeat is a no-op). Any open report keeps the
  page out of the gallery; two (`CUSTOM_UNLIST_REPORTS`), or one `offensive`, set `unlistedAt` (a conditional
  update, so two reports at once mail once) and mail the admin with the page link, the reports and the review
  command. The Report button is on every published page (`CustomReportDialog`, reasons shared with
  `Play.report` where they are the same).
- **Admin mail:** `deliver`/`attempt` moved from `paymentNotifications.ts` into `services/adminMail.ts`, shared
  by both. **Review:** `pnpm --filter crossword-server exec tsx prisma/custom-review.ts <id> [--relist|--unlist]`
  prints the page (answers, clues, extras) and its reports; either decision resolves the open reports, `--relist`
  clears `unlistedAt` and re-runs the checks.
- **Gallery** `/[lang]/custom/gallery` (`CustomGallery`, ISR 10 min, `GET /custom/gallery?locale=`, cached
  5 min): the newest 400 listed pages, split into the page language's (≤ 60; `tagLocale(lang) ?? 'en'`, the
  same rule as a page's canonical prefix) and other languages' (≤ 24); each card links to the page's canonical
  URL. Linked from the maker landing. Real pagination, search and sorting wait until there are enough pages
  to need them.
- **Sitemap:** `src/app/sitemap.ts` is async now (`revalidate` 1 h): the gallery × 33 with hreflang, and every
  listed page once at its canonical URL with no hreflang (`GET /custom/sitemap`, newest 5,000), degrading to
  none when the API is down. `tests/unit/seo/sitemap.spec.ts` mocks `fetchCustomSitemap`.
- **Copy:** `Custom.report.*`, `Custom.listing.*`, `Custom.gallery.*`, `Seo.customGallery*` and a privacy
  paragraph (public pages in the gallery and search, private again any time; reports kept with a one-way IP
  hash) in all 33; `CONTENT_UPDATED_AT` bumped. Tests: integration "the gallery" (checks one by one, toggle
  ownership, republish resets solves, gallery split, sitemap) and "reports of a published page" (one per address,
  two unlist, `offensive` unlists at once, the link keeps working, `other` needs a note).

### Phase 7 — what was built

- **Decided with the owner (2026-12-08):** four new guides per guide language, a hand-written sample per
  use-case page per language, and the presets as proposed (see Decisions).
- **Home retitled** in all 33 (`Seo.homeTitle`/`homeDescription`): free AI crosswords and scanwords, no
  "generator"; the maker owns "make your own crossword" (`Seo.customTitle`, `Custom.hero.title`).
- **Use-case pages** `/[lang]/custom/{teachers,kids,gifts,learners}` (`CUSTOM_USE_CASES` in
  `constants/routes.ts`, static, `dynamicParams = false`): hero, the maker opened with the page's preset
  (`helpers/custom/presets.ts` → `CustomMaker preset`, `startNew(lang, start)`), the sample, why ×3, how,
  FAQ ×4, links to the other pages and the gallery. Presets: teachers classic + answer key + word bank, help
  off; kids classic + word bank, help on; gifts help on and the message panel open with a gift placeholder;
  learners word bank + help and a language hint about learning.
- **Samples** (`src/content/customSamples/`): `samples/<locale>.ts` hand-written (8–10 words; gifts a
  scanword with a completion message; learners in Spanish on `en`, in English elsewhere), laid out ahead by
  `scripts/custom-samples.ts` (server `checkCustomItems` + `layoutCustom`, the most compact of seeds 1–60)
  into `layouts/<locale>.json`, because the layout lives in the server code and its route is rate-limited.
  `tests/unit/customSamples.spec.ts` lays each one out again and fails on a `LAYOUT_VERSION` change.
  `CustomSample` shows the filled grid and clues and "Start with these words" fills the editor.
- **JSON-LD** (`linkedDataSchema/`): `makerSchema` (WebApplication, free Offer) + `howToSchema` + FAQ +
  breadcrumb on the maker and use-case pages; `customGallerySchema` (ItemList) on the gallery;
  `customPuzzleSchema` (CreativeWork, no author) on a listed `/c/<id>`.
- **Link previews:** `/og/custom/<locale>.png` (the maker's card, every maker page) and
  `/og/c/<id>-<version>.png` (`CustomPuzzleCard`: the empty grid, the title only in a left-to-right script,
  never answers; immutable for the live version, 5 min otherwise). `SocialCard` shares `GridFrame` and
  `CallToAction` between the pool and custom cards.
- **Navigation:** "Create" in the header and the mobile menu, the gallery in the footer, a maker link under
  the home form. Sitemap: the use-case pages × 33. `llms.txt` links the use-case pages; `llms-full.txt`
  has the maker's FAQ.
- **Guides:** `own-words`, `gift`, `vocabulary`, `any-language` in every guide language; the older
  make/teachers guides no longer say own words are impossible. A "Making your own crossword" group on the
  FAQ page.

### Phase 7 — languages (where the copy stands)

Copy (`Seo.home*`, `Seo.custom*`, `Custom.useCases.*`, `CustomUseCases.*`, the FAQ group, the hints) and
samples are written per language group; each group is committed and pushed with this table updated.
A session resuming here writes the next pending group natively (never Gemini): the English copy in
`en.json` is the source of the keys, `pnpm check:messages <locale>` says what is missing, and
`pnpm exec tsx scripts/custom-samples.ts <locale>` lays out a new sample file.

| Group | Copy in catalogues | Samples + layouts | Status |
|---|---|---|---|
| en | ✓ | ✓ | done |
| fr es it pt | ✓ | ✓ | done |
| de nl sv cs | ✓ | ✓ | done |
| hu ro el sw | ✓ | ✓ | done |
| ar he fa ur | ✓ | ✓ | done |
| id ms fil vi | ✓ | ✓ | done |
| ru uk hy pl | ✓ | ✓ | done |
| hi mr bn ta | ✓ | ✓ | done (teachers is geography, kids everyday words: a cell is a whole syllable, so most science lists would not cross) |
| ja zh ko th | ✓ | ✓ | done (zh kids, zh/ko gifts and ko teachers reworded 2026-12-09: no repeated stems; the gifts are 9 and 8 words, as few as cross well) |

Guides: the four new ones in all 15 guide languages (cs de en es fr hu hy it ja nl pl pt ru sv uk) — done.

### Phase 8 — discoverability

- **Decided with the owner (2026-12-10):** the maker was hard to find (a fifth "Create" link that drops
  out of the header in long languages, a text link under the home form, below the fold). Three changes:
  1. **Two modes above the form.** A two-segment switch, "AI picks the words" | "Use my own words"
     (`MakeModes`), above the generator on the home page; the second links to `/custom`. The same switch
     sits under the maker's headline, the other way round, so either page leads back to the other. It
     replaces the old `Home.makerLink`.
  2. **"Make your own" in the header** (`Nav.create`, the owner's wording over "Crossword maker" and "Your
     words"), third after "My puzzles" and "Daily" so it rarely drops out, and first in the mobile menu.
     Styled like the other links: no icon, no accent (the owner's call, 2026-12-12).
  3. **A third home card, "Your own words"** (`Home.ownFormat.*`) beside Crossword and Scanword; the
     section reads "Two ways to play, or make your own".
- Left for later (`docs/SUGGESTIONS.md`): a use-case band on the home page, a maker offer on the
  finished-puzzle screen.
- **Built:** `components/marketing/MakeModes.tsx` (server-rendered, a `nav` of two links, the page's own
  marked `aria-current`) in the home hero above `GeneratorForm` and in the maker's hero; `PRIMARY_NAV`
  puts it third (MobileMenu: first), styled like the other links; `FormatCards` shows
  three cards (`lg:grid-cols-3`, stacked inside a card from `lg`) and `MiniGrid` an `own` grid with one
  word inked in coral. Where a language's "Create" already read as "make it yourself" (de, nl, sv, ar,
  th), `Nav.create` kept its wording.

Copy: `Nav.create`, `MakeModes.*`, `Home.ownFormat.*`, `Home.formatsTitle`, `Home.formatsSubtitle`,
written natively per group (never Gemini); each group is committed and pushed with this table updated.
`pnpm check:messages <locale>` says what is missing.

| Group | Copy in catalogues | Status |
|---|---|---|
| en | ✓ | done |
| fr es it pt | ✓ | done |
| de nl sv cs | ✓ | done |
| hu ro el sw | ✓ | done |
| ar he fa ur | ✓ | done |
| id ms fil vi | ✓ | done |
| ru uk hy pl | ✓ | done |
| hi mr bn ta | ✓ | done |
| ja zh ko th | ✓ | done |
