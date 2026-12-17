# Issues found along the way

Problems noticed during other work and left unfixed there: outside the task, unreproduced, or too
big to fix on the side. Planned work belongs in its plan (`docs/*_PLAN.md`), not here.

Each entry has: the date, where it showed up, what happened, what is known, and a next step. Fix an
entry by removing it in the same commit as the fix. Anything fixed during the task that found it is
not listed: its commit tells the story.

## Open

### A leftover `server/.env` holds a dead Gemini key (2026-12-17)

- **Where:** `server/.env` on the development machine; the docs say this file does not exist.
- **What happened:** a one-off script that imported `services/entryPool.ts` first got "API key not valid"
  from Gemini, while the same call through `config.ts` worked.
- **Known:** `@prisma/client` loads that file when it is imported, and values already set win over
  `.env.development.local`. The API imports `config.ts` first and gets the right key; a script that
  imports Prisma first gets the old one. `DATABASE_URL` comes out the same in either order.
- **Next step:** the owner deletes the file after checking that nothing in it is needed.

### The Russian "hard" level asks for archaic words (2026-12-16)

- **Where:** `difficultyGuide[3]` in `server/src/lib/content/ru.ts`.
- **What happened:** it asks for «редкие, книжные и старинные слова», while the prompt's and the judge's
  shared rule for that level (`VOCABULARY_FLOOR` in `entryGen.ts`) says "never archaic".
- **Known:** Gemini gets both lines in one prompt, so old words may be written and then struck out by the
  judge, wasting part of a batch. Not measured.
- **Next step:** reword the Russian line (an old thing is fine, an obsolete word is not), and check that the
  other languages' guides do not say the same.

### A grapheme language accepts any letter of its script block (2026-12-12)

- **Where:** `isCell` in the alphabet twins, for `hi`, `mr`, `bn`, `ta`, `th` and `te`.
- **What happened:** the Telugu seed writer noticed that an archaic letter (`ఱ`) passes: for these
  locales a cell is valid when every character is in the script's Unicode block, not in `ALPHABETS`.
- **Known:** the same holds for the older grapheme languages; a word spelled with an archaic letter would
  pass validation and could reach a grid.
- **Next step:** decide per script which block letters are archaic, and check a cluster's base letter
  against `ALPHABETS[locale]` as well.

### The maker's PDF dialog still talks about printing (2026-12-10)

- **Where:** the custom maker's PDF dialog (`components/custom/PrintDialog.tsx`), after its button and
  title were renamed to "Save as PDF" (the board's own `Play.pdf.open` / `Play.pdf.title`).
- **What happened:** the button and the title say PDF, but the price line still reads "Printing: 5 credits"
  (`Custom.print.cost`), the retry note says "your last print didn't finish" (`Custom.print.retryFree`),
  and the unsupported-letters note says "can't be printed yet" (`Custom.print.unsupported`), in all 33
  catalogues. The maker FAQ (`Custom.faq5Answer`) and the code names (`PrintDialog`, `useCustomPdf().print`,
  `POST /custom/print`, `customPrint`) say print too.
- **Known:** the rename was asked for the button only. Rewording these is copy in every language.
- **Next step:** write the three lines (and the FAQ answer, if wanted) about a PDF in every language, group
  by group, and apply them with `pnpm i18n:sync`; the code names can stay.

### Unit tests fail once, on the first run after a new import (2026-12-08)

- **Where:** `tests/unit/seo/sitemap.spec.ts` and `tests/unit/seo/structuredData.spec.ts`, phase 6 of
  the custom maker.
- **What happened:** each failed once, on the first `vitest run` right after a source file gained an
  import (an async sitemap; new constants in `helpers/llms.ts`). The next runs passed: three in a row,
  a cold run after `touch`, and the full `pnpm verify`. The failing run's message was not captured.
- **Again (2026-12-09), captured:** in `pnpm verify`, right after the custom twins changed, every
  `customSamples.spec.ts › stores the grids the layout makes` (33 tests) hit the 5 s test timeout, each
  running 12–75 s; the file took 1,116 s. Alone the same file takes 0.9 s and the whole unit project 8 s
  (1,039 tests), both passing, minutes later with nothing changed.
- **Again (2026-12-14), a hang:** after twin changes (`DAILY_PRINT_CREDITS`), `pnpm test:unit` sat for over
  10 minutes with vitest and its worker at near-zero CPU, printing nothing; stopped by hand. The next run
  failed 8 `customSamples.spec.ts` grid tests (ka and te at 19–20 s each, "Worker exited unexpectedly"),
  the run after passed with every grid test at ~10 ms, and the full project then passed (1,197). Two
  Playwright test servers and another busy Claude session were running. Idle CPU rules out plain
  starvation for the hang: suspect a stuck worker (the error names the forks pool, vitest 4's default, so `pool: 'forks'` below changes nothing).
- **Again (2026-12-16), not the code:** `customSamples.spec.ts` failed in five runs out of five (5-15 grid
  tests over the 5 s timeout, then "Worker exited unexpectedly"), on the changed tree and on a clean worktree of
  `ada62d5` alike. The same layouts called from `tsx` take 20 ms at most, and the rest of the unit project
  passed. Two Playwright test servers and another project's session were running.
- **Known:** the first run's import phase took ~4.5 s against ~2 s later, so suspect Vite re-optimizing
  dependencies on a cold run, or a hook (`beforeAll` awaiting the sitemap) running out of time. The 2026-12-09
  run points the same way: a whole file slowed down a thousandfold (CPU-bound layout code), which looks like
  the machine or the worker being starved rather than a slow import.
- **Next step:** when it happens again, look at what else is using the CPU (another `pnpm build`, a
  `pnpm dev` with a watcher rebuilding, a second session's tests). If it is always the first run after
  twin or layout changes, try `pool: 'forks'` or fewer workers for the unit project.

### `prisma migrate dev` wants to reset the dev database (2026-12-08)

- **Where:** `server/`, creating the `custom_projects` and `custom_gallery` migrations (phases 5 and 6).
- **What happened:** `prisma migrate dev --create-only` reported drift and asked to reset the dev
  database. Declined; the migrations were written with `prisma migrate diff --from-schema-datamodel
  <schema at HEAD> --to-schema-datamodel prisma/schema.prisma --script`, then applied with
  `prisma migrate deploy`. Both applied cleanly and the integration database (built from migrations)
  passes.
- **Known:** the dev database differs from what the migration history produces, so something was once
  applied outside a migration (or a migration was edited after it ran).
- **Next step:** `prisma migrate diff --from-migrations prisma/migrations --to-url <dev database url>
  --script` (with a shadow database) to see the difference, then either a migration that records it or
  a one-off fix to the dev database, until `migrate dev --create-only` runs without asking.

### The dev servers go bad after a long session of edits (2026-12-08)

- **Where:** `POOL_REFILL_ENABLED=false pnpm dev`, left running through phase 6.
- **What happened:** the web server answered `/en` with a 500 ("Jest worker encountered 2 child process
  exceptions, exceeding retry limit"), and the API's watcher was no longer listening on :9007.
  Restarting `pnpm dev` fixed both.
- **Known:** both followed many edits to server and web files while the servers ran; a `pnpm build`
  (in `pnpm verify`) may have run at the same time.
- **Next step:** if it recurs, note whether a build was running; if it is the build, make
  `scripts/shot.mjs` or the docs say to stop `pnpm dev` before `pnpm verify`.
