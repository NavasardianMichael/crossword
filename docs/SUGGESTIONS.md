# Suggestions

Ideas for a better experience, product or codebase, noticed during other work. Not bugs (those are in
`docs/ISSUES.md`) and not planned work (that is in `docs/*_PLAN.md`): things worth deciding on.

Each entry has: the date, what is suggested, why (what was seen that prompted it), and a rough size
(small: an hour or two; medium: a day; large: a plan of its own). Remove an entry when it is done or
turned down; a turned-down one can leave a line under "Decided against" so it is not suggested again.

## Experience

### The report dialog should start with no reason chosen (2026-12-08) — small

- **Why:** `CustomReportDialog` opens with "offensive" selected, and a single `offensive` report unlists
  the page at once. A visitor who opens the dialog and presses Send without reading takes a page out of
  the gallery. Clue reports on pool puzzles have the same default but a much smaller effect.
- **Suggested:** no reason selected and Send disabled until one is picked; or "Something else" first.

### Tell creators the gallery's rules before they pay to publish (2026-12-08) — small

- **Why:** the "10 words or more" and "sign in" conditions appear only under the Public switch, which
  shows after publishing (5 credits). A creator who wanted the gallery learns afterwards that a 6-word
  puzzle can never join it.
- **Suggested:** one line in the publish dialog ("To appear in the gallery: sign in, 10+ words") when
  the list is short or the creator is a guest.

### Don't hide the Public switch behind the share dialog (2026-12-08) — small

- **Why:** after publishing, the share dialog opens over the editor and covers the published box, so
  the Public switch is first seen only after closing it, if at all.
- **Suggested:** a "Make it public" line or switch inside the share dialog's footer, for a signed-in
  creator.

### Say when a newly listed puzzle will show in the gallery (2026-12-08) — small

- **Why:** the gallery page is rebuilt every 10 minutes and the API's answer is cached for 5, so "It's in
  the gallery" can be followed by a gallery without it for up to ~15 minutes.
- **Suggested:** revalidate the gallery path when a page is listed or unlisted (an on-demand
  revalidation endpoint the API calls), or add "it may take a few minutes to appear" to the status.

### Gallery: pagination, a format filter, small grid thumbnails (2026-12-08) — medium

- **Why:** the gallery shows the newest 60 in the page's language and 24 in others, as text cards.
  Fine while it is young; it will not scale, and cards with no picture all look alike.
- **Suggested:** when there are more than ~60 listed pages in one language: pages (`?page=`), a
  classic/scanword filter, and a small empty-grid thumbnail per card (no letters; the same drawing as
  phase 7's link previews: `GridFrame` in `components/brand/SocialCard.tsx`).

### Guides: say "11 free credits a month", not "first puzzle free" (2026-12-09) — small

- **Why:** 33 guide files in every guide language say "your first puzzle each month is free". The real
  rule is `FREE_MONTHLY_CREDITS` (11): one medium puzzle at medium difficulty, or two small ones, and
  the maker's print and publish are paid from the same credits.
- **Suggested:** reword to "11 free credits every month (a medium puzzle)", with a `updated` bump, a
  group of languages at a time.

### Link the older guides to the new maker guides (2026-12-09) — small

- **Why:** the make and teachers guides now mention the maker in a sentence, but their `related` lists
  (`['solve','scanword','teachers']`, `['make','solve','scanword']`) don't include `own-words` or
  `vocabulary`, so the guide footer doesn't lead there.
- **Suggested:** add `own-words` to make's `related` and `vocabulary` to teachers', in every guide language.

## Codebase and tooling

### A dev script for a signed-in, verified test user (2026-12-08) — small

- **Why:** checking signed-in flows (project sync, the Public switch) needed a user inserted with `psql`
  and an argon2 hash made by hand, then deleted again.
- **Suggested:** `prisma/dev-user.ts [--delete]` (development database only, guarded like the
  integration setup) that creates `dev@example.test` with a known password and a verified email.

### Seed published custom puzzles for screenshots and e2e (2026-12-08) — small

- **Why:** an empty development database has no published pages, so the gallery, a puzzle page and the
  report flow could only be shot after publishing pages through the API by hand and listing them with SQL.
- **Suggested:** a dev seed (`prisma/seed-custom.ts`) that publishes a few pages in two or three
  languages and lists some of them; `scripts/shot.mjs` could then cover `/custom/gallery` reliably.

### Turn the one-off browser checks into e2e tests (2026-12-08) — medium

- **Why:** the phase 5 sync check (two browsers, one account) and the phase 6 checks (report → noindex;
  the Public switch) ran as throwaway Playwright scripts. They found real problems and would catch
  regressions.
- **Suggested:** `tests/e2e/custom-sync.spec.ts` and `tests/e2e/custom-gallery.spec.ts`, using the two
  dev scripts above for their data.

## Decided against

(Nothing yet.)
