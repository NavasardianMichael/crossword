# Suggestions

Ideas for a better experience, product or codebase, noticed during other work. Not bugs (those are in
`docs/ISSUES.md`) and not planned work (that is in `docs/*_PLAN.md`): things worth deciding on.

Each entry has: the date, what is suggested, why (what was seen that prompted it), and a rough size
(small: an hour or two; medium: a day; large: a plan of its own). Remove an entry when it is done or
turned down; a turned-down one can leave a line under "Decided against" so it is not suggested again.

## Experience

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

### The maker's uses on the home page (2026-12-10) — medium

- **Why:** the home page shows the maker only as a mode switch and a card; the four use-case pages
  (`/custom/teachers`, `kids`, `gifts`, `learners`) are reached only from the maker page.
- **Suggested:** a band under the daily teaser, "Make one for your class, a birthday, your kids, the
  language you're learning", each linking to its page (internal links for SEO too). New copy in all 33.

### Offer the maker when a puzzle is finished (2026-12-10) — small

- **Why:** a player who just finished a puzzle is the likeliest to try making one.
- **Suggested:** a line on the completion screen, "Liked it? Make one from your own words", linking to
  `/custom`. New copy in all 33.

### Show the daily PDF's price outside its dialog (2026-12-12) — small

- **Why:** saving a daily crossword as PDF now costs 5 credits, but only its dialog says so. The
  daily page's FAQ and the credits page's price list don't mention it, so a player learns the price
  only after deciding to print.
- **Suggested:** a row in the credits page's price list and a line in the daily FAQ. New copy in all 41.

## Codebase and tooling

### A lighter local build: fewer bytes per page, Defender out of the way (2026-12-14) — medium

- **Why:** a build writes about 30,600 files, 2.5 GB: 1,686 pages at about 0.7 MB each (HTML about
  300 KB, half of it the inlined RSC payload with 22 of the 33 message groups and about 72 KB of
  antd's inline CSS; the full `.rsc`; about 4 prefetch segments), and `output: 'standalone'` copies
  all of `.next/server` again. On the owner's Windows desktop, Defender scans every one of those files
  and the compile's reads, which took the compile from 37 s to 4-5.5 min, and with 19 workers the
  machine froze. The worker cap (`LOCAL_BUILD_WORKERS` in `next.config.ts`) handles the freeze; the
  rest is still slow.
- **Suggested:** on the machine, a Defender exclusion for the repo (or the repo on a Dev Drive). In the
  code, pass the client only the message groups its components read, and see whether the release can
  take the pages from `.next/server` rather than a second copy in `standalone`.

### Seed checker: roots inside clue words, and pairs across the seed files (2026-12-12) — small

- **Why:** the writers of the Finnish, Danish, Norwegian, Slovak, Bulgarian and Croatian seed found
  giveaways `prisma/check-seed.ts` lets through: a short root or compound part inside a longer clue
  word (`kaari` for `sateenkaari`, `hasí` for `hasič`, `tok` for `potok`), and same-root pairs between
  the hand-written `entries.<code>.json` and the Claude-written files (`brankár`/`bránka`), which the
  pair report only checks among the Claude-written words. Each fixed them by hand with a script of its own.
  Georgian adds two more: case endings replace a short noun's final `-ი` (`ხელი` → `ხელის`, syncope
  `მგელი` → `მგლის`), and words derive with prefixes and circumfixes (`თევზი` → `მეთევზე`, `სახლი` →
  `სასახლე`), which the checker and the layout's one-stem-per-grid rule never see, as both compare
  word starts.
- **Suggested:** report (not fail) clue words that contain the answer's first 4+ letters with marks
  stripped, anywhere in the word, and for Georgian the stem without its final vowel; run the same-root
  pair report over all of a language's seed files.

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
