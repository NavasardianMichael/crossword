# Government notifications market in Armenia: sources, existing services, willingness to pay

Research date: 18 December 2026. About 22 searches and fetches. "Unverified" marks items that came only from a search-engine summary or a vendor's marketing page, not from a primary page I read in full. AMD to USD conversions are approximate, at about 390 AMD per USD; this rate is assumed, not sourced.

## Q1. Official sources: what can be monitored, and do they offer subscriptions, RSS or APIs?

### Takeaway
Almost every official Armenian source can be read on the open web, but nearly none of them pushes alerts or offers a documented API, RSS feed or OCDS open-data feed. The one clear exception is Road Police fines, which already have free official email alerts. A product would have to scrape HTML, and the procurement system is due to be replaced in 2027.

### Cited Findings
- **Procurement, gnumner.minfin.am (Ministry of Finance procurement portal).** It publishes notices, an archive, CPV code lists as XLS files, yearly reports (2024, 2025) and Appeals Board broadcasts. I saw no subscription, RSS, email alert or statistical open-data download on the statistics page. — [gnumner statistics page](https://gnumner.minfin.am/en/main/statistics/)
- **Procurement, armeps.am (ARMEPS, the e-procurement system).** Economic operators can attach CPV codes to their organisation profile ("Edit CPV codes" in the user manual). I found no source confirming that ARMEPS emails suppliers about new tenders matching their CPV codes. The only confirmed automatic email is the registration notice. The manual dates from 2010, so the current interface may differ. — [ARMEPS EO manual](https://armeps.am/epps/walkthrough/en/EO_ARMEPS_Economic_Operator_User_Manual.pdf;jsessionid=RHzA7mlnE1Xp5vvORPeilw__); [ARMEPS CPV page](https://armeps.am/epps/cpv/displayCpvAction.do)
- **Procurement, eauction.armeps.am (e-auction portal).** Its public listings show procedure code, title, number of lots, status (Finished, Failed) and dates, from 2021 to 2025. They are readable without logging in. — [eauction.armeps.am listing](https://eauction.armeps.am/en/public/tender/by_status/2/start/200)
- **Procurement, OCDS and open data.** Armenia's Open Government Partnership (OGP) commitments call for a new e-procurement system that publishes open data and links to other government databases, including beneficial-ownership data. Officials have been in contact with the Open Contracting Partnership about adopting OCDS. I found no evidence that any OCDS feed is live as of December 2026. — [OGP commitment AM0053](https://www.opengovpartnership.org/members/armenia/commitments/am0053/); [OGP Armenia journey](https://www.opengovpartnership.org/armenias-open-government-journey/); [Armenia OGP Action Plan 2025–2027](https://www.opengovpartnership.org/wp-content/uploads/2026/01/Armenia_Action-Plan_2025-2027_EN.pdf)
- **Procurement, new system.** The Prime Minister's press release on the Ministry of Finance's 2025 activity report says the new electronic procurement system will start operating in 2027. — [primeminister.am, 3 Feb 2026](https://www.primeminister.am/en/press-release/item/2026/02/03/Prime-Minister-Nikol-Pashinyan-meeting-Ministry-of-Finance/)
- **Procurement, fragmented systems.** The 2026 MAPS assessment of Armenia's procurement system (as summarised by search; the PDF returned 403 to me) describes several platforms: ARMEPS, the PPCM contracts system, and procurement.am as a bulletin. It says ARMEPS's coverage is limited and much of its data is not available. Unverified: I could not open the PDF. — [MAPS Armenia 2026 report](https://www.mapsinitiative.org/content/dam/maps-initiative/en/assessments/armenia/maps-assessment-armenia-main-report.pdf)
- **Public notices, azdarar.am.** This is Armenia's official public-notifications site, and it carries liquidation (and bankruptcy-related) announcements; creditors get at least two months from a liquidation notice to lodge claims. Publishers pay AMD 10 per character, with a minimum of AMD 2,000 and a maximum of AMD 100,000. I found no subscription or alert feature. Unverified: these details come from a law-firm guide and registry pages, not from azdarar.am itself. — [armenian-lawyer.com liquidation guide](https://armenian-lawyer.com/business-immigration/armenia-company-liquidation-dissolution-procedures/); [e-register.am definition](https://e-register.am/en/docs/180)
- **Legislation, arlis.am.** The homepage lists the latest acts with adoption date, entry-into-force date and status. I saw no email subscription. — [arlis.am](https://www.arlis.am/en/)
- **Traffic fines, roadpolice.am.** Free official email notifications of fines are available to citizens, and paying after an electronic notice earns a 20% discount on the fine. A Telegram bot (@ROADPOLICEbot) and an `offense.roadpolice.am` camera-violation database also exist. Unverified: the bot and the database are reported by a third-party guide. — [hartak.am fine notifications](https://english.hartak.am/services/387c70b8-998c-4d55-9e9e-8a0c7a0bcd9a/online/); [superflight guide](https://superflight.online/en/articles/roadpolice-am-guide)
- **State property auctions, e-auctions.am.** The State Property Committee moved fully to electronic auctions and planned to extend the system to other agencies and the private sector. Municipalities, such as Ararat on 20 August 2026, also sell through e-auctions.am. Armenpress republishes the lists of real estate, cars and other movable property offered there (April to September 2026). — [Armenpress, SPC moves to e-auctions](https://armenpress.am/eng/amp/957080); [Armenpress, 34 properties](https://armenpress.am/hy/article/1248010/amp); [Armenpress, cars and movable property list](https://armenpress.am/hy/article/1256846); [Armenpress, Ararat auction](https://armenpress.am/hy/article/1256891/amp)
- **Other auctions.** The Ministry of Internal Affairs runs its own e-auction for special licence plates. — [auction.mia.gov.am](https://auction.mia.gov.am/en/about)
- **Enforcement.** The Compulsory Enforcement Service (DAHK) operates under a law in force since 1 January 2026. Undisputed debts above AMD 2,000,000 left unpaid for 90 days open the bankruptcy-petition route. I found no public notification service for enforcement proceedings. — [armenian-lawyer.com debt recovery guide](https://armenian-lawyer.com/business-immigration/armenia-debt-recovery-foreign-creditor/)

### Inferences
- Every candidate product depends on scraping HTML. Procurement has the richest data but carries the largest platform risk, because the new system goes live in 2027. It may also bring OCDS open data, which would lower the cost of building but also lower the barrier for competitors.
- Citizen fine alerts are already free and official, and they come with a financial incentive (the 20% discount). This removes most of the value a paid service could add for fines.

### Gaps
- I did not verify whether e-register.am, datalex.am (courts), e-request.am, e-draft.am or ceo.am/harkadir.am offer subscriptions or APIs. None of my searches surfaced any, but I did not open those sites.
- Whether ARMEPS currently sends CPV-based alerts to registered suppliers is not settled. Logging in as a supplier would answer it.

## Q2. Public procurement tenders (deep dive): volume, bidders, existing alert services, what a product must beat

### Takeaway
The market is large in transactions: about 127,000 procedures a year and more than 23,000 suppliers registered on ARMEPS. A paid Armenian tender-alert service, **Tender.am**, has existed since 2012 and charges **from 5,000 AMD a month (about $13)** or **from 250 AMD per notification**, and a solo-developer SaaS (**Tendra**) is in trials. The space is not empty, so a new product would have to win on intelligence (bid history, price benchmarks, red flags, outcomes) rather than on alerts alone.

### Cited Findings
- **Volume.** 127,490 procurement procedures in 2024, up 1.6% from 125,539 in 2023. In 2023, 114,657 procedures were "potentially competitive", and 87.6% of those were competitive. Unverified: these figures come from a search summary of the MAPS report, whose PDF returned 403. — [MAPS Armenia 2026](https://www.mapsinitiative.org/content/dam/maps-initiative/en/assessments/armenia/maps-assessment-armenia-main-report.pdf)
- **Suppliers.** ARMEPS has more than 23,000 registered suppliers. ARMEPS was used for 42% of procedures and 58% of value in 2023. The system does not classify suppliers by size, so SME participation cannot be tracked. Unverified: same source and caveat as above. — [MAPS Armenia 2026](https://www.mapsinitiative.org/content/dam/maps-initiative/en/assessments/armenia/maps-assessment-armenia-main-report.pdf)
- **2025 statistics.** Not found. gnumner.minfin.am has a "Reports of 2025" section, but the page I fetched showed no figures. — [gnumner statistics](https://gnumner.minfin.am/en/main/statistics/)
- **Tender.am, the main local competitor.** It describes itself as a search system for tenders in Armenia, has a 2012–2026 copyright, accepts Visa and Idram, and filters by CPV and marz. — [tender.am](https://www.tender.am/)
  - Pricing: pay per notification from **250 AMD** per notification (postpaid). Public-sector subscription from **5,000 AMD for one month** (prepaid), with matching notifications included. Opening a restricted (private) tender costs from **500 AMD** each. — [tender.am/pricing](https://tender.am/pricing)
  - Free tier: search, viewing public and international tenders, unlimited "targets" (saved searches), and bookmark monitoring of clarifications, changes, deadline changes and cancellations. — [tender.am/pricing](https://tender.am/pricing)
  - Advanced features: a "My lots" table (buyer, quantity, unit price, deadline, CPV filter) and "red flags" in tender documents. Paid post-deadline monitoring of appeals, litigation and outcomes is marked "coming soon". — [tender.am/pricing](https://tender.am/pricing)
  - Email alerts by chosen sector, on an Armenian-language page. The "procurement specialist services" page is "in the editing stage", and no subscriber numbers are published. — [tender.am email alerts](https://www.tender.am/en/email-alert-service.html); [tender.am specialists](https://www.tender.am/en/specialists.html)
- **Tendra (GitHub "TenderIQ"), an emerging competitor.** "Bid intelligence for suppliers who bid on public tenders", starting with Armenia. It crawls eauction.armeps.am (invitations, public bid ledgers), gnumner.minfin.am (paper tenders, amendments, contract and failure notices), armeps.am (documents) and PPCM (results and bidders' tax IDs). The backend runs, there is no frontend yet, trial and promo subscriptions are under way, and card payments have not started. — [github.com/Serg0At/TenderIQ](https://github.com/Serg0At/TenderIQ)
- **Another open-source crawler.** "armenia-procurement-watch" reports a pilot crawl of 936 tenders from a 1,000-ID range of eauction.armeps.am. — [github.com/SntGeorge/armenia-procurement-watch](https://github.com/SntGeorge/armenia-procurement-watch)
- **Spyur iTender (АЙ ТЕНДЕР LLC, Yerevan).** It offers tender information and help preparing bids, and its page emphasises tenders in the Russian Federation. No prices are shown. — [spyur.am/itender](https://spyur.am/itender)
- **International aggregators covering Armenia.** TendersInfo, TendersOnTime, Tender Impulse and BidsFactory (which has a source page for ARMEPS) mostly sell paid memberships aimed at foreign bidders. The World Bank's alert service is free for projects it finances. — [TendersInfo](https://www.tendersinfo.com/global-armenia-tenders.php); [TendersOnTime](https://www.tendersontime.com/armenia-tenders/); [Tender Impulse](https://tenderimpulse.com/armenia-tenders); [BidsFactory ARMEPS](https://bidsfactory.com/en/tenders/source/armeps-am)
- **Fragmentation.** Tenders are spread across ARMEPS, eauction.armeps.am, gnumner/procurement.am (paper tenders), PPCM (contracts) and agency sites such as isaa.am and armroad.am. Unverified: the MAPS characterisation comes from a search summary. — [isaa.am tenders](https://isaa.am/en/tender-announcements); [armroad.am tenders](https://armroad.am/en/tenders/90); [MAPS](https://www.mapsinitiative.org/content/dam/maps-initiative/en/assessments/armenia/maps-assessment-armenia-main-report.pdf)

### Inferences
- **Price anchor.** Tender.am sets the local price at about 5,000 AMD a month ($13) for alerts. Plain alerting is therefore commoditised and cheap, and a new entrant cannot charge much more for alerts alone.
- **What a paid product would need to beat Tender.am and Tendra:**
  1. Coverage of every source in one feed, including paper tenders on gnumner, agency sites and e-auctions.
  2. Bid history and price intelligence: who won, at what price, how many bidders. PPCM and the eauction bid ledgers make this possible, and Tendra is already building it.
  3. Document parsing and red flags (Tender.am already has red flags), with Armenian-language AI summaries of the technical specifications.
  4. Deadline and amendment tracking through to the outcome, including appeals.
  5. Telegram delivery, which none of the sources found mention.
  6. Help with bid preparation: document checklists and templates.
- **Revenue ceiling.** With 23,000 registered suppliers, 2–5% paying 5,000–15,000 AMD a month would mean roughly 460–1,150 customers and about $6k–$44k MRR (my arithmetic). That is meaningful for a solo developer but contested by two players.
- **Platform risk.** The 2027 system replacement could break every scraper. If it brings OCDS, the data-collection moat disappears and the competition moves to analytics and user experience.

### Gaps
- Tender.am's number of subscribers, revenue or traction.
- Whether ARMEPS's built-in CPV alerts exist and work (they would be a free substitute).
- Armenian Telegram channels that repost tenders. None surfaced in my searches, but I did not search Telegram directly.
- Fees charged by procurement consultancies for bid preparation.
- The share of SMEs among bidders. MAPS says it is not measured.

## Q3. Other existing Armenian alert and monitoring services (legal updates, counterparty, credit, auctions) and their prices

### Takeaway
Paid monitoring is already accepted in Armenia, but it is cheap. ACRA's personal credit monitoring costs 600 AMD a month or 6,000 AMD a year, and ACRA's company reports cost 700–3,000 AMD each. Legal updates come free from law-firm newsletters. I found no Armenian counterparty-monitoring product in the style of Kontur.Focus, and no subscription service for azdarar.am, court or enforcement notices.

### Cited Findings
- **ACRA Monitoring (individuals).** It alerts on changes in the number of credits, balance, past-due amount, number of inquiries and the date of the last inquiry, by SMS, email or both. It costs **600 AMD for one month or 6,000 AMD for one year**. — [ACRA monitoring](https://acra.am/%D5%A1%D6%84%D5%BC%D5%A1-%D5%B4%D5%B8%D5%B6%D5%AB%D5%A9%D5%B8%D6%80%D5%AB%D5%B6%D5%A3/?lang=en)
- **ACRA commercial credit reports on companies.** AR0 short 700 AMD; AR1 1,300 AMD; AR2 2,000 AMD; AR3 full report, the only one that includes owners, 3,000 AMD (VAT included). Partners get reports on a quid-pro-quo basis. Unverified: figures from a search summary of ACRA's price pages. — [ACRA price list](https://acra.am/?lang=en&page_id=584); [ACRA credit report](https://acra.am/%D5%AF%D5%B8%D6%80%D5%BA%D5%B8%D6%80%D5%A1%D5%BF%D5%AB%D5%BE/%D5%BE%D5%A1%D6%80%D5%AF%D5%A1%D5%B5%D5%AB%D5%B6-%D5%A6%D5%A5%D5%AF%D5%B8%D6%82%D5%B5%D6%81/?lang=en)
- **Foreign intermediaries' Armenian company reports.** About €50–€200 per report, covering the registry, UBOs, court cases and enforcement actions, with 2–5 working days for a fresh report. Unverified marketing claim. — [intercreditreport.com](https://intercreditreport.com/countries/country/am); [companyinformation.com](https://www.companyinformation.com/armenia-company-credit-report)
- **Legal updates.** Law firms publish free monthly English updates linking to ARLIS acts: Legelata (monthly, 2025–2026), PwC Armenia and Crowe Armenia. — [Legelata legal updates](https://www.legelata.am/legal-updates); [PwC Armenia legal update](https://www.pwc.com/am/en/assets/pdf/Legal%20update_December_January_first%20edition%20of%202023.pdf); [Crowe Armenia](https://www.crowe.com/am/news/recent-legislative-changes-and-government-decisions-in-armenia)
- **Driver tools.** Commercial and bank apps already show fines: TUGANQ (a traffic-fines and law portal) and EasyGarage in easywallet (fines, points, parking). — [TUGANQ](https://kuberstar.com/products/tuganq); [EasyGarage, afm.am](https://afm.am/en/journal/easywallet/easygarage-a-complete-guide-to-the-service-for-drivers-in-armenia)
- **Auctions.** I found no alert service for e-auctions.am. The public channel is Armenpress articles that republish auction lists. — [Armenpress auction list](https://armenpress.am/hy/article/1256846)

### Inferences
- Willingness to pay for "monitoring" exists but is priced low: 600 AMD a month for personal credit alerts and 700–3,000 AMD per company report. A counterparty-monitoring product for Armenia would sit well below Russian prices, perhaps 5,000–20,000 AMD a month for lawyers, banks and distributors (my estimate, not sourced).
- **Combined monitoring may be the white space.** No product found watches azdarar.am liquidation and bankruptcy notices, enforcement and court cases, and registry changes together for a watch-list of companies. This is the core of Kontur.Focus, YouControl and Fedresurs-style monitoring.
- Citizen fine alerts are crowded and free (official email alerts plus bank and fintech apps), so they are a poor niche to charge for.

### Gaps
- Whether Spyur, Infotrade or banks offer company watch-list monitoring with alerts. I did not find it, but I did not search exhaustively.
- Whether datalex.am offers case-event alerts to parties or lawyers.
- Prices of law-firm "regulatory monitoring" retainers.

## Q4. Post-Soviet analogues as evidence of willingness to pay

### Takeaway
In Russia, counterparty monitoring is a mature paid category. Kontur.Focus charges about 30,000–115,000 RUB a year, with a 1,900 RUB 24-hour pass and paid API tiers. Ukraine's YouControl uses a freemium model with a free monitoring tier. Analogues confirm the business culture pays for these tools, but at Russian scale. I could not get YouControl or Kompra.kz prices.

### Cited Findings
- **Kontur.Focus (Russia), 2026.** Basic about 29,760–33,500 RUB a year, Premium about 79,050–89,000 RUB a year, Corporation 115,000 RUB a year; sources differ. Monthly plans: Basic 3,990 RUB, Premium 9,990 RUB; a 24-hour pass costs 1,900 RUB. — [Vakas review, 17 Aug 2026](https://vakas.ru/articles/kontur-focus-obzor/); [Toolfox review](https://toolfox.ru/blog/kontur-fokus-obzor-2026); [pro-kontur.ru](https://pro-kontur.ru/fokus/stoimost/)
- **Kontur.Focus API, from 1 September 2026.** Basic data from 96,000 RUB a year, Optimal from 160,000 RUB, Universal from 315,000 RUB, Anticorruption from 252,000 RUB. — [Toolfox API](https://toolfox.ru/blog/kontur-fokus-api-integratsiya)
- **Kontur.Focus plan retirement.** The Business+, Maximum and Maximum+ plans stop at the start of 2027. — [focus.kontur.ru news](https://focus.kontur.ru/site/news/86769-tarify_deystvuyut_do_konca_goda)
- **YouControl (Ukraine).** The free OpenData tier covers 22 registries, 7 profiles a day and 10 companies in monitoring. Paid tiers include OpenData (12 of 35 tools), Standard (full) and Team/People. Prices were not retrieved. — [YouControl services](https://youcontrol.com.ua/en/services/); [YouControl monitoring](https://youcontrol.com.ua/monitoring/); [YouScore pricing](https://youscore.com.ua/en/pricing)
- **Kompra.kz (Kazakhstan).** No pricing found. — [digitalbusiness.kz tag](https://digitalbusiness.kz/tag/kompra-kk)

### Inferences
- These analogues show the product shape that sells: watch-lists, event alerts and risk scoring on top of public registries. They make most of their money from lawyers, banks, procurement teams and sales teams that vet counterparties.
- Armenia is roughly 1/50th of Russia by population, and prices are lower. ACRA reports at 700–3,000 AMD suggest a market expectation of cheap per-check pricing.

### Gaps
- YouControl and Kompra prices and user numbers.
- Published adoption figures for any of the analogues.

## Q5. Which niche looks most monetizable for a solo engineer in Armenia?

### Takeaway
The best-supported niche is **tender intelligence for SME suppliers**: there is proof of payment (Tender.am's paid tiers), a large base of 23,000+ registered suppliers and 127k procedures a year, and data that is technically reachable. Alerts alone are commoditised at about 5,000 AMD a month, though, and Tendra is building the same intelligence layer. The **least-served** niche is **company watch-list monitoring**: azdarar.am liquidation and bankruptcy notices, enforcement, court and registry changes. No local product was found, the analogues prove the model, and the evidence of Armenian willingness to pay is indirect. Citizen alerts (fines) and legal-update alerts are already served free.

### Cited Findings
- Tender alerts are paid in Armenia today, at 5,000 AMD a month or 250 AMD per notification. — [tender.am/pricing](https://tender.am/pricing)
- Large supplier base: 23,000+ suppliers on ARMEPS and 127,490 procedures in 2024. Unverified, from a summary of MAPS. — [MAPS 2026](https://www.mapsinitiative.org/content/dam/maps-initiative/en/assessments/armenia/maps-assessment-armenia-main-report.pdf)
- A second entrant is building tender intelligence from bid ledgers and PPCM results. — [Tendra GitHub](https://github.com/Serg0At/TenderIQ)
- Procurement platform change in 2027. — [primeminister.am](https://www.primeminister.am/en/press-release/item/2026/02/03/Prime-Minister-Nikol-Pashinyan-meeting-Ministry-of-Finance/)
- Liquidation notices on azdarar.am give creditors a deadline of at least two months. Missing one costs a creditor money, which is a reason to pay for monitoring. — [armenian-lawyer.com](https://armenian-lawyer.com/business-immigration/armenia-company-liquidation-dissolution-procedures/)
- Fine alerts are free and official, with a discount for electronic notices. — [hartak.am](https://english.hartak.am/services/387c70b8-998c-4d55-9e9e-8a0c7a0bcd9a/online/)
- Legal updates are available free from law firms. — [Legelata](https://www.legelata.am/legal-updates)
- ACRA's paid personal monitoring (600 AMD a month) shows that Armenians pay small amounts for alerts. — [ACRA monitoring](https://acra.am/%D5%A1%D6%84%D5%BC%D5%A1-%D5%B4%D5%B8%D5%B6%D5%AB%D5%A9%D5%B8%D6%80%D5%AB%D5%B6%D5%A3/?lang=en)

### Inferences
Ranking (my judgement, from the evidence above):
1. **Tender intelligence for SMEs, not just alerts.** Pros: proven willingness to pay, a large base, a clear ROI story (one contract won pays for years). Cons: two competitors, low price anchor, 2027 platform risk. To differentiate: Armenian-language AI summaries of tender documents, past winning prices for similar lots, competitor and buyer profiles, Telegram delivery, deadline and amendment tracking, and coverage of the many paper and agency sources.
2. **Company watch-list monitoring (B2B: lawyers, banks, distributors, landlords, accountants).** Watch azdarar.am liquidation, bankruptcy and reorganisation notices, e-register changes (director, owner, address), and court and enforcement events. No local competitor was found. Willingness to pay is shown by the analogues and by ACRA's paid reports, but Armenian monitoring prices are low and the data is hard to reach (unverified access to e-register, datalex and enforcement data).
3. **Auction alerts (e-auctions.am, the MIA plates auction, municipal auctions) for investors and car buyers.** There is no alert service and the audience is clear, but it is small and the willingness-to-pay evidence is weak. It works best as a free funnel inside another product.
4. **Citizen alerts (fines, credit, enforcement).** Fines are free and official, credit is covered by ACRA at 600 AMD a month, and I found no evidence of a public enforcement-alert channel. Low priority.
5. **Legislation alerts.** Free law-firm newsletters and ARLIS exist. Paid value would need personalisation, such as "changes affecting my tax regime or industry", for accountants. Weak evidence.

### Gaps
- No primary customer data, such as surveys or interviews with suppliers, lawyers or accountants, on willingness to pay.
- Tender.am's and Tendra's traction is unknown.
- Whether e-register.am, datalex.am and the enforcement service expose data to unauthenticated users. This needs a hands-on check of each site and decides whether option 2 is feasible.
