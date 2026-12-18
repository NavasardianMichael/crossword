# Software ideas for the Armenian market: conversation log

A conversation with Claude (17–18 Dec 2026), unrelated to the crossword project, saved here to read on another
machine. The research it produced:

- `armenia-car-import/report.md`: imported-car cost and history reports (competitors, data providers, spec); notes in
  `armenia-car-import/notes/`.
- `armenia-car-import/demand-check.md`: will people pay, and the competitors the first report missed; notes in
  `armenia-car-import/notes/demand-check/`.
- `armenia-car-import/government-auction-alerts.md`: alerts for government auctions and notices; notes in
  `armenia-car-import/notes/government-auction-alerts/`.
- `accounting-company-monitoring/report.md`: a practice manager for accountants plus company watch-list monitoring;
  notes in `accounting-company-monitoring/notes/`.
- `social-shop-order-manager/report.md`: an order and cash book for shops selling through Instagram and Telegram;
  notes in `social-shop-order-manager/notes/`.

Sections 9–11 and 13 are idea lists, not researched.

---

## 1. The request

> I want new software ideas for Armenian market, following the requirements:
> 1. digital product
> 2. deep/narrow field
> 3. provides value, that users will pay for it.
>
> Feel free to ask me questions to make better results.

### First answer: ten ideas

A note on the market: Armenia has about 3 million people, so a product does best when it solves a problem foreign
software can't. That usually means one of two things: Armenian rules or the Armenian language (tax regimes, the
State Revenue Committee systems, the ArMed health system, the legal corpus, speech recognition in Armenian), or
selling to the diaspora, which is bigger and pays more. Regulations change often, so check every rule before
building on it.

1. **Bookkeeping for sole traders (ԱՁ) who invoice foreign clients.** IT freelancers on the turnover-tax or
   microbusiness regime: income converted at the central bank's rate on the day it arrives, quarterly reports,
   social payments, deadlines, bank statements. About 5–15k AMD a month, less than the 20–30k an accountant
   charges. Moat: a tax-rule engine kept up to date, plus bank integrations.
2. **Workflow software for outsourced accounting firms.** Firms keeping the books for 20–100 businesses each.
   ArmSoft and Hashvapah are ledgers, not workflow. Tax-deadline calendar per client, e-invoice import, bank
   reconciliation, document requests over Telegram. Charged per client.
3. **Speech-to-text in Armenian for one industry.** Whisper is weak in Armenian. Best buyers: banks, telecoms and
   insurers (call-centre quality checks, compliance); also court and notary transcripts, doctors' notes. On-premise
   installation helps sell it.
4. **AI legal research over Armenian law.** arlis.am (laws, with version history) and datalex.am (court decisions);
   Court of Cassation precedents are binding. Law firms, in-house lawyers, bank legal teams at about $30–100 per user
   a month.
5. **Public tender copilot.** Watch armeps.am / gnumner.am, match tenders, check eligibility, draft bids in
   Armenian, track complaint deadlines; paid market intelligence on who wins what at what price.
6. **Construction cost estimates for Armenian standards.** Contractors and design firms using adapted Russian
   software or Excel; estimates by Armenian norms and current prices, plus tender bills of quantities.
7. **Dental clinic software with ArMed integration and medical tourism.** Fragmented, privately paid; ArMed
   connection, treatment plans and quotes in English and Russian, deposits, before-and-after photos.
8. **Management for residents' associations in new buildings (համատիրություն).** Fee billing via Idram/Telcell,
   open expenses, repair requests, owner voting; sold to developers or at about 200–500 AMD per apartment a month.
9. **Property management for diaspora owners.** Tenant screening, rent to a foreign card, utilities, repairs with
   photo proof, rental income tax; software plus service for a percentage of rent.
10. **Prep for the unified school-leaving exams.** Adaptive practice on the official question bank; 5–10k AMD a
    month.

Top 3 at that point: #2 (accounting firms), #3 (Armenian speech-to-text for call centres), #5 + #6 together.

---

## 2. The answers to the follow-up questions

> 1. accounting
> 2. im alone, engineer
> 3. selling in armenia, B2C ideas also are encouraged, just ensure people will be ready to pay for that value
> 4. 1st option (side project, revenue in about 3 months)
> 5. many small (subscriptions)

### Second answer: accounting-adjacent ideas

- **A. Practice manager for accountants who serve many clients (B2B, small subscriptions).** Today the work lives in
  Excel, memory and WhatsApp; a missed deadline is a fine the accountant often pays. Version 1 in 4–6 weeks, no
  integrations: client list with regime and obligations, a generated filing calendar, a status board, a Telegram bot
  for document requests, reminders. About 10–30k AMD a month by number of clients, free up to 5. Later: bank
  statement import and export to ArmSoft/Hashvapah. Risk: accountants are conservative; it must feel like their
  Excel, automated.
- **B. Bookkeeping for sole traders with foreign income (B2C).** 3–5k AMD a month against an accountant's 15–30k.
  Income entry with the cba.am rate, tax due with figures to copy into the tax portal, deadlines, regime-limit
  warnings, annual summary. Customers via IT Telegram channels and content. Shares the rule engine with A.
- **C. Personal tax declaration and refund helper (B2C, seasonal).** Conditional on the universal income declaration
  and refund programmes; per filing (3–10k AMD) or a share of the refund; build for the spring 2027 season.

Recommendation: A as the core, B alongside (one rule engine, sold twice). Validate first: interview 10 accountants,
pre-sell a mockup to 3–5, publish a free sole-trader tax calculator to measure traffic.

---

## 3. "Other B2C ideas please"

People in Armenia pay when the decision is costly (car, apartment, visa, citizenship), when there is a legal duty
or deadline, or for their children's education.

1. **Total-cost and history reports for imported cars.** Free landed-cost calculator; paid per-car report (VIN,
   auction photos, damage estimate, list.am comparables) at about 2–5k AMD.
2. **Landlord toolkit: lease, rent tracking and rental income tax.** About 2–3k AMD a month; uses the accounting
   background.
3. **Prep for the citizenship exam and the residency process.** Armenian and the Constitution for naturalisation;
   15–30k AMD one-off; reach relocants through Telegram.
4. **Fair-price reports for Yerevan apartments.** Daily listing history from list.am / myrealty.am (check terms);
   3–5k AMD per report or 10k a month.
5. **Adaptive prep for the unified exams in one subject.** 5–10k AMD a month; parents already pay tutors 30–80k.
6. **Visa application helper.** 5–10k AMD per application; no appointment-grabbing bots.
7. **Lab results explainer.** 1–2k AMD a report; liability and lower willingness to pay.

Picks: #1 (car import reports), #2 (landlord toolkit), #4 (apartment price reports). Quick test: a free calculator or
landing page in a week, posted in a few groups, with a paid report from day one; about 1–2% of visitors paying is
worth building.

---

## 4. "Go for the imported-car reports idea"

> 1. first research such competitors in armenia or nearer market
> 2. research such sources of providing info about the car (most probably by VIN), reliable information providers
>    (if paid, price of payment)
> 3. other specifications of the software.

The research ran in four parts (competitors; US VIN and auction data; non-US sources; Armenian import rules and
costs), then a report with the software specification: `armenia-car-import/report.md`.

### Summary of the report

Nothing in Armenia combines the full landed cost of an imported car with its auction and title history in
Armenian. Whether Armenian buyers will pay is unmeasured, so the first live weeks should be a pricing test.

**Competitors.** The State Revenue Committee's free calculator (exim.src.am) covers customs only. The other
calculators belong to brokers (USA Motors, America Motors, Caucasus Auto Import), who give history checks away free.
America Motors openly sells "VIN history cleaning": sellers hide salvage pasts, the trust problem a neutral report
solves. myauto.ge (Georgia), Avtoteka (Russia) and Kolesa.kz (Kazakhstan) show buyers in the region pay for history.

**Data sources.**
- Copart/IAAI auction history: API Auctions, about $0.01 per request; paid tiers allow resale.
- US title records: VinAudit ($100 a month + $1 per report) or ClearVin ($2.89 per report); both need written
  resale permission for Armenian buyers.
- Carfax and AutoCheck can't be resold (the $1–2 Telegram bots are resold dealer accounts); affiliate links only.
- Korea: korea-cars.com at $7 per report, bought by hand. Europe: carVertical affiliate. China and the UAE need a
  person to buy and translate. Armenia has no public VIN-history lookup.

**Specification.**
- Two customs regimes: individuals pay a single EAEU payment per cc instead of duty and VAT; companies pay duty plus
  20% VAT; both pay an environmental tax of 0/2/10/20% by age. On a 2018 Camry they differ by about $4,600.
- The EV VAT exemption ends 31 Dec 2026; no 2027 rules published.
- Every rate a dated record with its source; a solver from budget to maximum bid.
- Prices: auction report 1,990 AMD (~96% margin), full US report 3,990 AMD (~87%), Korea report 5,990 AMD. Fixed
  costs about $290 a month: break-even roughly 16 full + 31 auction reports a month.
- A 12-week MVP selling auction reports from week 5–6.

**Check before launch** (19 facts in the report, each with who to ask): how customs values salvage auction cars,
the 2027 EV rules, written resale permission from the data providers, Copart's photo licence. Registration fees,
Georgian transit costs and broker fees are unverified.

---

## 5. "Will people pay? Are there competitors?" (demand check)

> examine whether people will pay for such product, in armenian russian english, specified for Armenian market,
> will we provide a value that users will pay for it? whether there are no obvious competitors that there is no
> market to fill in?

Report: `armenia-car-import/demand-check.md` (notes in `armenia-car-import/notes/demand-check/`).

**Verdict: as planned, not worth building; maybe a narrower version, after cheap tests.**

- **Correction to the first report:** the market is served. checkvin.am (2,000 AMD since at least 2019, 25-report
  packs), myvin.am (1,999 AMD, hy/ru/en, Telegram bot, linked from auto.am), vins.am (1,899 AMD; 2,999 with auction
  photos), vin-info.am (900–1,500). carmar.am, a new trilingual marketplace, has an accurate customs/EV calculator and
  free auction-photo scans. Customs calculators are free in at least seven places.
- **People pay for history, not calculators**, and the market fixed the price at about 2,000 AMD. No Armenian news or
  complaints about hidden salvage; the Russian-language loss stories are 2019–23 and that audience is shrinking. About
  a quarter of imports are Chinese EVs that US databases don't cover. A legal product can't sell the "Carfax" name.
- **Size (assumptions):** 10,000–40,000 reports a year in the whole category ($55k–210k), shared by 5+ sellers; a new
  entrant's first year about 1,000–3,000 reports ($5k–20k).
- **Still defensible:** buyers of cars already in Armenia (list.am/auto.am), a cached archive that keeps records
  others scrub, dealers and brokers (packs, white-label calculator; Ameriabank holds ~50% of car loans), seller-paid
  verified reports.
- **Tests (under ~$500):** mystery-shop the incumbents; audit 200 listings; 15–20 buyer interviews; 8–10 broker calls;
  written resale permission (refused = stop); a real-payment landing page in January 2027 (pass at 30+ paid reports).

---

## 6. Government auction alerts, or government notices generally

> what about making one government car auction notification sender app? is there such for armenian market? and may
> be not only cars, global governmental notification? … may be tenders or https://e-auctions.am/

Report: `armenia-car-import/government-auction-alerts.md` (notes in `armenia-car-import/notes/government-auction-alerts/`).

- **No alert service exists.** Two official sites hold about 1,260 open lots: ajurd.am (enforcement service; 843 open,
  ~120 sold a month; price 80% of appraisal, then −10% per failed round) and e-auctions.am (State Property Management
  Committee and towns; ~420 open, ~50 old ex-government cars). Neither has alerts, saved searches, working RSS or an
  API; both Armenian only; plain HTML, crawling allowed.
- **Niches:** car auctions alone too thin (feature, not product); **all government auctions: start here**; tenders:
  Tender.am (5,000 AMD/month since 2012, free tier) and Tendra already there, new system in 2027 — wait; company
  watch-list monitoring: no competitor, fits accounting, data reach unverified — best second product; citizen alerts:
  already free — skip.
- **Recommendation:** free Telegram channel with every new lot (hy, ru/en summaries) feeding a paid bot at 2,900 AMD a
  month / 24,900 a year (filters, price-drop alerts, deposit reminders), Business 9,900 AMD, car lot check 1,990 AMD.
  Realistic: 30–150 paying users, ~90k–435k AMD a month.
- **Test first:** @DAHKbot, the enforcement service's own Telegram bot (linked from ajurd.am), by hand for 7 days. If
  it already sends filtered alerts, the ajurd half loses its paid value. Stop the channel if under 150 subscribers
  after 4 weeks.

### What "a new procurement system in 2027 would break any scraper" means

A scraper reads a site's pages; it depends on their addresses and layout. The government announced (Feb 2026) a new
e-procurement system for 2027. When it replaces armeps.am / gnumner, a scraper built now stops receiving tenders, needs
rebuilding, and may lose its history. If the new system publishes open data with an API (Open Government Partnership
commitments point that way), anyone gets the data free and the value moves to analysis.

It does not mean policy will ban scrapers. That is unknown: the new system could be more open (official API) or more
closed (login, bot protection, terms forbidding automated access). Tender notices must be public, but access can still be
restricted (not checked against the procurement law). After launch, check: public API or open-data download, pages
viewable without login, terms on automated access. The auction sites are open today (robots.txt allows crawling, no
terms) but could tighten too.

---

## 7. Other ideas (after the three studies)

See the reply in the conversation; the shortlist is recorded here.

1. **Due-diligence report for apartment buyers**, especially off-plan new builds: developer's company health and
   notices, enforcement and auction listings, cadastre rights, permits. Data access unverified.
2. **Practice manager for accounting firms** (from section 2): still the best fit, not yet competitor-checked.
3. **Company watch-list monitoring** for accountants, lawyers, distributors (from section 6).
4. **Sole-trader (ԱՁ) tax assistant** (from section 2): not yet competitor-checked.
5. **Instant rental/sale alerts for Yerevan apartments** in ru/en with price history: depends on listing sites' terms.
6. **Paperwork assistant for foreigners** (residence permit, tax residency, sole-trader registration) in ru/en.

---

## 8. Accounting practice manager and company monitoring

> yes, research accounting practice manager and company monitoring. while researching, tell with simple words,
> precisely, what the app should provide

Report: `accounting-company-monitoring/report.md` (notes in `accounting-company-monitoring/notes/`).

- **Verdict:** worth testing, best as one subscription sold to accountants. Clients they enter are watched
  automatically; they can add their clients' main business partners. Kazakhstan's uchet.kz sells this bundle.
- **What the app provides, in plain words:**
  - *Practice manager:* a list of the accountant's client companies, a deadline calendar per client (built from each
    client's tax regime), reminders, monthly document requests to clients over Telegram, and tasks per staff member.
    It reminds but does not file: only the person the company authorises can file on the tax portal.
  - *Watch-list:* an alert when a watched company enters liquidation or bankruptcy (with the claim deadline read from
    the notice itself), lands on the procurement ban list, or changes owners.
- **Competitors:** EasyTaxes is closest (Telegram bot, reminders, a plan for 5+ companies, price undisclosed) but mainly
  sells "we do your taxes" to businesses, so accountants may see it as a rival. ArmSoft is the free ledger everyone
  uses, with no client list, calendar or tasks. karg.am has data on ~620,000 entities, refreshed daily, API from
  12,000 AMD a month, but no alerts. ACRA reports need the company's consent.
- **Free data:** azdarar.am notices (showed a court-ordered liquidation two days before the register did), the
  e-register card (status, owners), the daily procurement ban list. Not usable yet: director changes (paid 3,000 AMD
  extract per company); tax debt and enforcement (not checkable from this network).
- **Design rules:** Telegram first (WhatsApp only if interviews demand it); tax rules in a table with effective dates,
  not in code (the law changed five times in 2026).
- **Prices to test:** free up to 5 clients; Solo 6,000 AMD (up to 30 clients); Office 15,000; Large office 25,000+;
  watch-list alone 3,000 or 12,000 AMD.
- **Market (estimate):** 2,500–5,500 accountants with several clients; realistic 30–60 paying accounts in three
  months, ~300–600k AMD a month. A small niche business.
- **Tests:** 12 accountant interviews (pass: 8 track deadlines by hand, 6 have 15+ clients, 5 accept 5,000+ AMD);
  8 lawyer/creditor interviews; ask EasyTaxes its accountant price and karg.am about alerts; check the calendar
  against 20 real clients' 2026 filings (95% match); pre-sell to ~100 accountants (pass at 10 paid, stop under 5);
  send alerts by hand to 5–10 people for two weeks; check the tax and enforcement sites from an Armenian network.
- **Unresolved:** the turnover-tax ceiling (115 or 120 million AMD), whether accounting and legal services lost
  turnover tax in July 2025, whether the tax portal already sends deadline reminders.

---

## 9. "Other ideas" (not researched)

Lessons applied: check Armenian-language competitors first; free tools don't sell; people pay for high-stakes moments
and work tools; the accounting background is the edge.

1. **Trainers for professional qualification exams** (strongest): certified accountant, auditor, customs declarant,
   appraiser, insurance broker, bar exam. Question bank, weak-topic practice, explanations citing the law, a "ready to
   pass" score; ~10,000–30,000 AMD per exam season. Start with the accountant certification. Check which exams
   publish question banks, how many sit each, and existing trainers.
2. **Management for tutoring centres and language schools:** attendance, fees, Idram/card payment, Telegram messages
   to parents; ~5,000–15,000 AMD a month. Risk: AlfaCRM or Google Sheets already used.
3. **HR documents and leave pay for small employers:** Labour Code orders in Armenian, average-salary leave and
   severance calculation. Risk: ArmSoft's payroll module.
4. **Help with the new receipt and invoice rules** (1 Sept 2026, 1 Jan 2027): checklist and reminders, or a feature of
   the practice manager. Risk: EasyTaxes.
5. **Armenian speech-to-text** for meetings and media. Risk: big AI models are improving at Armenian.

Earlier ideas still unresearched: residents' associations in new buildings, dental clinic software with ArMed,
construction cost estimates, a landlord toolkit, citizenship exam prep, apartment due diligence.

---

## 10. "Other ideas, absolutely fresh" (not researched)

1. **Bookkeeping for Armenian sellers on Wildberries and Ozon:** import payout reports, profit per product, turnover
   for tax, alerts before the regime limit; ~5,000–10,000 AMD a month. Check seller count and Russian tools (MPStats).
2. **Solar installers and owners:** quotes from roof size and sun data, payback, ENA connection paperwork; owners check
   ENA netting. Installers pay ~10,000–20,000 AMD a month.
3. **Car rental firms: matching camera fines to renters,** billing or keeping the deposit, photo check-in/out,
   contracts in three languages; ~10,000–25,000 AMD a month.
4. **Translation bureaus:** templates for passports, certificates, diplomas with official name transliteration, ready
   for the notary; ~8,000–15,000 AMD a month.
5. **Apartment sales and instalment tracking for developers:** unit board, instalment schedules, reminders, arrears;
   ~30,000–100,000 AMD a month per project. Check Profitbase.
6. **Compliance for small wineries and brandy makers:** production log, excise stamps, labels, export documents.
   Probably only ~150 producers.

Recommendation then: #1 and #5 fit the accounting background best; #1 is faster to test.

---

## 11. "No, others" (not researched, except #1)

1. **Order manager for shops selling through Instagram and Telegram:** chat message to order, auto-replies, courier
   hand-off, cash-on-delivery tracking per courier; ~5,000–12,000 AMD a month. Researched in section 12.
2. **Pawnshop software:** loan register, interest and penalties, gold valuation, reminders, auction of unredeemed items,
   Central Bank reports; ~20,000–50,000 AMD a month. Regulated and accounting-heavy, hard for generic tools to copy.
3. **Estate agents: post once, appear everywhere** (list.am, myrealty.am, bnakaran.com, Telegram); ~8,000–20,000 AMD
   a month. Depends on the portals' terms.
4. **Bookings for wedding and event halls:** dates, deposits, menus per guest, guest count, reminders;
   ~15,000–30,000 AMD a month.
5. **Vet clinic reminders:** pet card, vaccination schedule, Telegram reminders, bookings; ~8,000–15,000 AMD a month.
6. **Compulsory car insurance (ԱՊՊԱ) renewal and comparison:** paid by insurer commission.

---

## 12. Order manager for social shops

> research for the first idea

Report: `social-shop-order-manager/report.md` (notes in `social-shop-order-manager/notes/`).

- **Verdict:** worth building only in a narrower form, and a weaker bet than section 8. Realistic three-month result:
  20–40 paying shops, ~150–300k AMD a month. The accounting background matters less here.
- **Why the scope is cut:** nobody counts these shops (a guess gives ~320–1,500 that might pay); no published source
  on sellers' pain beyond fake payment screenshots; auto-replies are free in Meta's own inbox; Instagram needs Meta's
  App Review (no timeline) while Telegram works from day one and WhatsApp charges per message; an SRC clarification
  (24.08.2026) says chat orders need a hardware cash register for now, with a government decision due late December
  2026; payment links need each shop's own merchant agreement.
- **Competitors:** no Armenian product does the whole job. Ucraft (shop builder and back office) is the most likely to
  move in; Fly Delivery advertises cash-on-delivery tracking (site didn't load: rival or partner); Yandex couriers
  can't carry cash.
- **What to build: a Telegram-first order and cash book for cash-on-delivery shops.** Forward a chat or screenshot,
  AI drafts the order, one tap confirms; stock decreases with a warning before overselling; couriers tap "delivered,
  took X AMD" or "returned"; cash held per courier, marked settled; unpaid orders with proof; an evening summary; a
  ready buyer message in Armenian or Russian. Later, each on a condition: Instagram inbox (after Meta approval),
  payment links, receipts (if the rules allow).
- **Prices to test:** free up to 20 orders a month, then 6,900 or 12,900 AMD; first 20 shops 4,900 AMD for a year if
  they pay three months ahead. AI extraction costs ~$0.0002–0.001 per order.
- **Tests (~3 weeks):** count active shops by hand (pass at 1,500+, stop under 500); 15–20 seller interviews (pass: 8
  report the pain, 5 pre-pay; stop under 3); ask SRC in writing about receipts for chat and cash-on-delivery orders;
  check what Fly Delivery offers; run the AI on 100 real Armenian chats (85% of orders right after one fix, 95% of
  phones); apply for Meta review in week 1.

---

## 13. Ideas outside commerce: culture, education, heritage (not researched)

> no, new ideas, you only dig for one area, why not in some cultural, intellectual, or any other fields

The diaspora (several million people) pays in dollars or euros through app stores, avoiding the small-wallet and
local-payment problems of the earlier ideas.

**Education**
1. **Unified exam trainer:** practice on the official published question banks, weak-topic tracking, timed mocks,
   explanations. Parents pay ~5,000–10,000 AMD a season. Exams are in summer: build in January, sell February–June.
2. **Tutor's desk:** schedule, lessons each parent owes for, reminders, homework; ~3,000–5,000 AMD a month.

**Language and heritage (diaspora)**
3. **Grandma's letters reader:** photos of old handwritten letters and documents in Western Armenian or the old
   spelling → transcription, modern spelling, English; ~$5–15 a document, more with human review. Test handwriting
   accuracy on 20 real letters first.
4. **Village-of-origin finder:** family name and town → survivor lists, village memory books, archive references,
   maps; a paid report ~$20–50. Houshamadyan covers part of the data for free.
5. **Western Armenian for diaspora children:** daily lessons, stories, alphabet; ~$5–8 a month. Needs a native-speaking
   teacher as partner.

**Music and church**
6. **Church choir rehearsal tracks:** each singer's part of the liturgy, slowed down, with transliterated words;
   parishes pay ~$20–40 a month. Needs a musician partner.
7. **Music school practice log:** students record practice, the teacher comments. Generic; foreign tools exist.

**Media and intellectual work**
8. **Armenian subtitles and transcripts** for YouTubers, podcasters, TV, journalists, with an editor and English
   version; ~5,000–15,000 AMD a month. Global tools handle Armenian badly today.
9. **Thesis checker for Armenian-language papers:** copied passages, citation format, language errors; per check.
   Needs a large Armenian text collection.
10. **Court decision search for lawyers:** plain search, AI summaries, similar cases; ~10,000–20,000 AMD a month.

**Tourism and culture**
11. **Monastery audio guides:** ~30 sites, several languages, offline, bought by QR code; ~$3–5 a site.
12. **Therapist practice manager:** booking, private notes, payments, reminders; ~4,000–6,000 AMD a month.

**Ranking:** (1) unified exam trainer, (2) grandma's letters reader, (3) Armenian subtitles, (4) church choir tracks.
