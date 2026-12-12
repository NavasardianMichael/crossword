# Eight more languages

The site grows from 33 to 41 languages: Finnish, Danish, Norwegian, Slovak, Bulgarian, Croatian,
Georgian and Telugu. Each one becomes a full puzzle language: its own interface, word pool, daily
crossword and maker samples. Chosen for crossword culture, spending power and how little
competition there is in the language (discussion of 2026-12-11).

## Decisions

| | Decision |
|---|---|
| Languages | `fi`, `da`, `nb`, `sk`, `bg`, `hr`, `ka`, `te`. Turkish and Azerbaijani are not added now (owner, 2026-12-12). |
| Order | Cheapest scripts first, three languages a phase. Each phase is applied, checked, committed and pushed on its own. |
| Norwegian | Bokmål, code `nb` (URL `/nb/…`, hreflang `nb`). |
| Croatian | `lj`, `nj` and `dž` are **one cell** each, as in Croatian puzzle magazines, with their own keys. A word where the pair spans a prefix boundary (`injekcija`, `podžupan`, `nadživjeti`) is dropped, never repaired: a listed set of prefixes decides. |
| Scope now | Per language: wiring in code, the whole interface catalogue (written natively), the Gemini prompt material, ~150 hand-written seed words, **500** Claude-written seed words (one file, `01.json`), the maker's samples. The daily crossword follows from the seed (its reserve takes up to 30% of the pool). |
| Later | The SEO guides (10 per language) are a separate later phase, not part of these three. |
| Language count in copy | The texts that said "33 languages" take `{count}` from `LOCALES.length`, and the FAQ's list of languages is built from the language names, so adding a language never touches that copy again. |
| Gemini | No change to `DAILY_CALL_BUDGET`. Generation is on need, so a new language with no players costs nothing; watch the budget once they have traffic. |

## Per language

| Piece | Where |
|---|---|
| Locale, letters, typing | `LOCALES` in the puzzle twins, the alphabet twins (letters, script, folding, cells), `src/constants/keyboards.ts`, `scripts/i18n-sync.mjs` |
| Web tables | `src/i18n/config.ts` (endonym, OpenGraph locale), `antdLocale.ts`, `src/helpers/share.ts`, `src/components/marketing/Hero.tsx`, `src/styles/fonts.ts` (scripts beyond Rubik/Nunito's Latin and Cyrillic) |
| Interface | `src/messages/<code>.json`, every key of `en.json`, written natively; `pnpm check:messages` |
| Prompt material | `server/src/lib/content/<code>.ts` + `index.ts` |
| Seed words | `server/prisma/seed/entries.<code>.json` (~150, hand-written) and `seed/claude/<code>/01.json` (500, `docs/WORD_SEEDING_BRIEF.md`); `check-seed.ts <code>` |
| Maker samples | `src/content/customSamples/samples/<code>.ts`, then `pnpm exec tsx scripts/custom-samples.ts <code>` for the layouts |
| The maker's other languages | the code leaves `MORE_LANGUAGE_TAGS` (`src/helpers/custom/languages.ts`) once it is a site language |
| Count in docs | `CLAUDE.md` names the number of languages |

**Left for the guides phase:** about 45 passages in the guides of 15 languages still say "thirty-three"
(spelled out and inflected, e.g. `W trzydziestu trzech`, `dreiunddreißig`, `thirty-three`), and the
guides on the maker name Georgian among the languages beyond the site's own. Rewrite them with the final
count once the three phases are done (`grep -rn` the number words in `src/content/guides`).

## Letters

| | Cells | Notes |
|---|---|---|
| `fi` | a–z, `å ä ö` | Marks kept. Loan letters `š ž` are not cells (words with them drop). |
| `da` | a–z, `æ ø å` | `é` (allé, idé) folds to `e`. |
| `nb` | a–z, `æ ø å` | `é` folds to `e`. |
| `sk` | Slovak alphabet, marks kept | `ch`, `dz`, `dž` are two cells, as Czech `ch` is here. |
| `bg` | 30 Cyrillic letters | `ѝ` folds to `и`. |
| `hr` | 30 letters, `dž lj nj` one cell each | See Decisions. |
| `ka` | 33 Mkhedruli letters | No capitals: a cell prints as written, never as Mtavruli. |
| `te` | Grapheme clusters, like Hindi | Vowel signs and virama on a key row of their own. |

## Status

| Phase | Languages | State |
|---|---|---|
| 1 | `fi`, `da`, `nb` | done 2026-12-12: everything in Scope; 163/153/150 hand-written + 500 Claude-written words each |
| 2 | `sk`, `bg`, `hr` | done 2026-12-12: everything in Scope; 152/193/183 hand-written + 500 Claude-written words each |
| 3 | `ka`, `te` | done 2026-12-12: everything in Scope; 192/196 hand-written + 500 Claude-written words each |
| Later | guides in the eight languages, and the "thirty-three" in the old guides | **next**, not planned yet |

## Notes from phase 1

- Search snippets have a width budget (`tests/unit/seo/metadataCopy.spec.ts`): Finnish ran over in
  ten places and was shortened. Expect the same for long-word languages; run the test early.
- A catalogue writer cannot see the maker's samples it describes: `CustomUseCases.*.sampleText` must
  be checked against `samples/<code>.ts` once both exist.
- The seed checker misses a short compound part inside a longer answer (`kaari` in a clue for
  `sateenkaari`), which Finnish, Danish and Norwegian are full of; the writers removed those by hand.
- The first cold run of `customSamples.spec.ts` sometimes fails on the stored grids and passes on a
  rerun (the 5 s timeout in `docs/ISSUES.md`).
- From phase 2 on, the sample themes are fixed in both writers' briefs (teachers: a nature lesson;
  kids: ten animals; gifts: a birthday scanword; learners: ten English food words), so the catalogue's
  `sampleText` and the samples agree without a second pass.
- The Croatian split-prefix rule also drops a few real `dž` words (`odžak`, `hodža` is kept): the safe side.

## Notes from phase 3

- Georgian has no capitals: `displayCell` prints its letters as they are (Mkhedruli has a capital
  block, Mtavruli, which is not used in running text or in crosswords).
- Telugu words are short in cells (most are 2 to 5 aksharas), so the hand-written and Claude-written
  sets lean on 4- and 5-cell words to give the layout crossings. Words that need a zero-width joiner
  are left out.
- The seed checker reads Georgian poorly: case endings, prefixes and circumfixes hide a shared stem
  from it, so the writers checked clues for the answer's root by hand (`docs/SUGGESTIONS.md`).
