# Issues found along the way

Problems noticed during other work and left unfixed there: outside the task, unreproduced, or too
big to fix on the side. Planned work belongs in its plan (`docs/*_PLAN.md`), not here.

Each entry has: the date, where it showed up, what happened, what is known, and a next step. Fix an
entry by removing it in the same commit as the fix. Anything fixed during the task that found it is
not listed: its commit tells the story.

## Open

### Ukrainian words with an apostrophe are refused in the maker (2026-12-09)

- **Where:** the custom maker's row check (`checkCustomItem` in the custom twins → the alphabet twins), found
  while writing phase 7's Ukrainian guides.
- **What happens:** `м'ята` and `м’ята` (the apostrophe as Ukrainians type it, U+0027 or U+2019) get the
  `letters` issue, while `мʼята` with the modifier letter apostrophe U+02BC passes and is stored as `мята`.
  Ukrainian crosswords leave the apostrophe out, so all three should become `мята`. Common words are hit:
  сім'я, п'ять, м'ясо, комп'ютер.
- **Known:** U+02BC is `\p{L}`, the other two are punctuation; the uk rules drop U+02BC afterwards. The guides
  tell creators to type such words without the apostrophe for now.
- **Next step:** in the alphabet twins, let `uk` (and `be`, if it is ever added) treat `'` `’` `ʼ` inside a word
  as the apostrophe and drop it before the letters check; a unit test in `tests/unit/alphabet.spec.ts`. Check
  the pool's validation of generated words takes the same path (`entryValidation.ts`).

### Unit tests fail once, on the first run after a new import (2026-12-08)

- **Where:** `tests/unit/seo/sitemap.spec.ts` and `tests/unit/seo/structuredData.spec.ts`, phase 6 of
  the custom maker.
- **What happened:** each failed once, on the first `vitest run` right after a source file gained an
  import (an async sitemap; new constants in `helpers/llms.ts`). The next runs passed: three in a row,
  a cold run after `touch`, and the full `pnpm verify`. The failing run's message was not captured.
- **Known:** the first run's import phase took ~4.5 s against ~2 s later, so suspect Vite re-optimizing
  dependencies on a cold run, or a hook (`beforeAll` awaiting the sitemap) running out of time.
- **Next step:** when it happens again, save the whole output (`> log 2>&1`, not `| tail`). If it is a
  timeout, raise `hookTimeout` for the unit project; if it is dependency optimization, list the
  dependencies in `optimizeDeps.include`.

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
