# Software ideas for the Armenian market: conversation log

A conversation with Claude (17–18 Dec 2026), unrelated to the crossword project, saved here to read on another
machine. The research it produced is in `armenia-car-import/`:

- `report.md`: imported-car cost and history reports (competitors, data providers, spec); notes in `notes/`.
- `demand-check.md`: will people pay, and the competitors the first report missed; notes in `notes/demand-check/`.
- `government-auction-alerts.md`: alerts for government auctions and notices; notes in
  `notes/government-auction-alerts/`.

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
