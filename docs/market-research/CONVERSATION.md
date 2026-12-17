# Software ideas for the Armenian market: conversation log

A conversation with Claude (17–18 Dec 2026), unrelated to the crossword project, saved here to read on another
machine. The research it produced is in `armenia-car-import/`: `report.md` (the final report) and `notes/` (the
four research notes behind it).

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
