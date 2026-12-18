# Armenian company-monitoring service: competitors and willingness to pay (research notes, 18 Dec 2026)

Scope: a watch-list service for Armenia that sends plain-language alerts (Telegram or email, in hy, ru and en) when a watched company enters liquidation or bankruptcy, gets enforcement proceedings or court cases, changes its director, owners or address, or gets tax-debt or procurement-blacklist status. It also shows a company card with a timeline.

Method note: several primary pages refused automated fetches (HTTP 403), among them opendatabot.ua, mezha.ua, statsnet.co, astanahub.com, karg.am/api and checko.ru. Where a figure comes only from a search-engine summary or a third-party review, it is marked **(secondary)**. Where it was not checked at all, it is marked **(unverified)**.

## 1. Does anything in Armenia already do this?

### Takeaway
No Armenian service was found that sends **change alerts on a watch-list of companies**. The closest competitor is **karg.am**, launched in 2025 or 2026 by an unnamed operator. It already does most of the "company card" part: it combines the e-register, the tax service (src.am), court data (datalex.am), enforcement (cesa.am) and procurement data in hy, ru and en, refreshes daily, lets users save companies and keeps a change history. Its pages show no alerts, monitoring subscription or Telegram bot. ACRA sells cheap one-off credit reports on companies but publishes no monitoring tariff for companies (its 600 AMD a month monitoring is for individuals). Spyur is a directory and call centre, not a risk-information service. The alert layer is open, but the data-aggregation layer is already taken by karg.am, which could add alerts quickly.

### Cited Findings
**karg.am, the main direct competitor**
- karg.am calls itself an Armenian business portal for companies, sole proprietors (IEs) and NGOs. Its data comes from e-register.am, src.am and datalex.am. It lists about 620,200 entities: ~200,000 active companies, ~424,000 registered sole proprietors, ~20,000 NGOs, ~217,000 inter-company links and ~72,300 court cases. It says the data is refreshed daily. It has search by name or tax ID (TIN, ՀՎՀՀ), filters by region and industry, a regional map, a TOP-1000 ranking, an enforcement-proceedings check, a public-procurement tool, free claiming of a company profile and a "change history". The page mentions no watch-lists, alerts, notifications, subscriptions or Telegram bot. The footer reads © 2026 and the operator is not named. — [karg.am home](https://karg.am/)
- A karg.am company card shows: status, registration date and number, legal form, NACE code, legal address, tax regime (VAT payer) and tax inspection, court cases (as plaintiff or defendant), enforcement proceedings, related companies (shared director, participant, address, phone or site), a 0–95 "data index" and a PDF download. Sources cited: e-register (Ministry of Justice), src.am, datalex.am, cesa.am (enforcement) and armeps (procurement). The site warns that the data "may be incomplete or inaccurate". The director and contact fields are locked behind free registration. Users can save companies after logging in. **Paid: API access from 12,000 AMD a month.** Languages: Armenian, English, Russian. — [karg.am sample card](https://karg.am/company/03037562)
- The full API price list could not be read (karg.am/api returned 403). — Gap.

**ACRA Credit Reporting (the national credit bureau)**
- Tariffs for commercial (legal-entity) credit reports, AMD including VAT, page last updated 29/12/2025:

  | Report | Standard | Creditor organisations | External customers |
  |---|---|---|---|
  | AR0, short | 700 | 768 | 1,152 |
  | AR1, descriptive | 1,300 | 1,344 | 2,016 |
  | AR2, extended | 2,000 | 2,112 | 3,168 |
  | AR3, full (the only tier with owners) | 3,000 | 2,880 | 4,320 |

  — [ACRA tariffs (EN)](https://acra.am/մեր-մասին/սակագներ/?lang=en)
- The tariff page's "ACRA monitoring" product (1 month 600 AMD, 12 months 6,000 AMD) is listed **only under physical entities**. There is no published monitoring tariff for legal entities. "ACRA Signal" (20 AMD per client per day, sold to creditor organisations) alerts on changes in a borrower's credit report. It is a bank-side product. — [ACRA tariffs](https://acra.am/մեր-մասին/սակագներ/?lang=en)
- The January 2025 version of the tariff page had the same commercial prices, so the prices are stable. — [ACRA tariffs (HY, updated 10/01/2025)](https://acra.am/մեր-մասին/սակագներ)
- The tariff page does not say whether the company's consent is needed for a business report. — [ACRA tariffs](https://acra.am/մեր-մասին/սակագներ/?lang=en)

**Spyur (spyur.am)**
- Spyur's own service list is a directory, advertising and call-centre business (113): company listings, e-mail and SMS mailings, tender-offer e-mailing, Excel databases of companies by field of activity, and "Gathering Information on Companies and Organizations" (scope not described). It lists no credit reports, due diligence, KYC or monitoring, and no prices ("Price request" only). — [Spyur services page](https://www.spyur.am/en/companies/spyur-information-system/1)

**The official register, e-register (Ministry of Justice)**
- The portal is now at e-register.moj.am (e-register.am redirects there). English company search is free with no login. The guide says no public API is published, and that the register does not show liquidation, courts or tax debt: active status "doesn't confirm tax compliance", and a tax clearance certificate has to be requested from the State Revenue Committee. Published 6 May 2026, verified 4 Sep 2026. — [Business Data Guide, Armenia](https://businessdataguide.com/blog/jurisdictions/armenia-company-search-guide)
- The same guide lists OpenCorporates (indexes Armenian e-register filings, lags by "weeks to months", "indicative only") and Info-Clipper (English company profile reports with credit-risk indicators) as third-party sources. No prices are given. — [Business Data Guide](https://businessdataguide.com/blog/jurisdictions/armenia-company-search-guide)

**Other aggregators and scrapers**
- Statsnet (a Kazakh service) has pages for Armenian companies, e.g. statsnet.co/companies/am/255456781. The page itself returned 403, so the depth of its Armenian data and any monitoring of Armenian companies are unverified. — [Statsnet AM page (search result)](https://statsnet.co/companies/am/255456781)
- An Apify scraper (`reestri/am-company-lookup`) returns Armenian registry records plus beneficial-ownership declarations as JSON, **from $500 per 1,000 company records**. It is a community scraper, not an official integration **(secondary)**. — [Apify actor](https://apify.com/reestri/am-company-lookup)
- Russian-language "Armenia counterparty check" pages are sold by foreign agents ("СФЕРА" sferaintel.ru, egrul.ru, e-sud.by, vitvet.com). These are one-off document or extract services, not monitoring **(secondary)**. — [sferaintel.ru Armenia](https://sferaintel.ru/countries/armenia.html), [egrul.ru Armenia](https://www.egrul.ru/ino_reestry/armeniya), [e-sud.by](https://e-sud.by/useful/blog/proverka-kontragenta-v-armenii)
- An older Armenian tax-payer search (by name or ՀՎՀՀ, showing address, activity code, registration date and status) is described on osp.am. The post is about 3.6 years old **(secondary)**. — [osp.am](http://osp.am/post/hark-vtcharvoghneri-vorvonman-hamakarg)

**Where liquidation news appears today**
- The Agency for State Register publishes liquidation announcements on azdarar.am (the official public-notifications site). Creditors have a window to lodge claims after the notice: two months according to one guide, and at least two weeks according to an older source, so this needs checking against the current statute. Bankruptcy goes through the Bankruptcy Court. The azdarar.am publication fee is 10 AMD per character (min 2,000 and max 100,000 AMD) **(secondary)**. — [Armenian Lawyer, liquidation 2026](https://armenian-lawyer.com/business-immigration/armenia-company-liquidation-dissolution-procedures/), [iravaban.net](https://iravaban.net/en?p=33390), [MoJ register service](https://moj.am/en/services/register/item/556)
- The Constitutional Court reviewed a bankruptcy-law provision tied to azdarar.am publications. A search summary says the Court noted that ordinary parties cannot realistically follow the site. **Unverified**: the PDF could not be read as text. — [Constitutional Court decision PDF](https://concourt.am/decision/full_text/1189.pdf)

### Inferences
- The specific product, watch-list alerts on Armenian companies, appears **not to exist** as of Dec 2026. The data layer is no longer a moat, though: karg.am already merges registry, tax, court, enforcement and procurement data with daily refresh and a "change history". It is one feature away from alerts. A new entrant must win on alert quality (plain-language explanations, Telegram, the azdarar.am liquidation notices and the creditor-claim deadline, bankruptcy court), not on the company card.
- The creditor-claim window after a liquidation notice on azdarar.am is the sharpest pain point to build on. A creditor who misses the notice can lose the claim, and nobody reads azdarar.am daily. "We tell you the same day, with the deadline date" is a concrete, money-linked promise.
- ACRA's AR0–AR3 reports cost 700–4,320 AMD (≈ $2–11). This anchors one-off check prices very low in Armenia. A subscription must be sold on monitoring, not on single reports.
- It is worth considering a partnership with karg.am or buying its API (12,000 AMD a month) as a data source, versus building scrapers.

### Gaps
- karg.am's operator, launch date, traffic, roadmap (are alerts planned?) and full API pricing were not found (403 on /api).
- No Armenian Telegram bot for checking a company by ՀՎՀՀ was found in hy, ru or en searches. The searches were limited and did not cover Telegram's own search.
- ACRA's consent rules for business reports and whether third parties (not lenders) can buy AR3 were not confirmed. The public tariff has an "external customers" column, which suggests non-creditors can buy.
- The paid tiers of e-register.moj.am (certified extracts, full founder data) were not confirmed. Secondary sources disagree on what is free.
- No Armenian law firms or KYC boutiques advertising "monitoring" retainers were found.

## 2. Foreign analogues: what they prove about demand, features, pricing and customers

### Takeaway
In every post-Soviet market with open registries, a company-check and monitoring service has become a mass product. **Opendatabot** (Ukraine) claims a 1 million-strong user base and built its business on registry-change notifications through a Telegram bot. It made the basic service free for sole proprietors and charges professionals (lawyers, small businesses) for more watched companies and court cases. Russia shows a price ladder, from Checko at ~3,500 RUB a year (secondary) up to Kontur.Focus at ~32,000 RUB a year (secondary). Monitoring is a paid feature in all of them; one-off checks are increasingly free. Customers are accountants, lawyers, sales and procurement staff, banks and compliance teams.

### Cited Findings
**Ukraine**
- Opendatabot says it has a "1 million-strong user base" and access to 16 open registers (company claim). — [Opendatabot, "one million"](https://opendatabot.ua/en/analytics/409-one-million)
- Datanyze estimates Opendatabot's revenue at **$2.5M**. This is a database estimate, not verified. — [Datanyze](https://www.datanyze.com/companies/opendatabot/442814460)
- In Nov 2020 Opendatabot made its service **free for all Ukrainian sole proprietors (FOP)** for tracking registry changes. "Professional" accounts remained, letting small businesses and lawyers **monitor 10 companies or 10 court cases** **(secondary)**. — [itc.ua, 03.11.2020](https://itc.ua/news/servis-opendatabot-sdelali-besplatnym-dlya-vseh-ukrainskih-fop/)
- An older iOS listing showed a Pro account at **$9.99** as an in-app purchase (dated listing) **(secondary)**. — [App Store](https://apps.apple.com/ua/app/%25D0%25BE%25D0%25BF%25D0%25B5%25D0%25BD%25D0%25B4%25D0%25B0%25D1%2582%25D0%25B0%25D0%25B1%25D0%25BE%25D1%2582/id1463927156)
- Visa Business cardholders in Ukraine were offered 1 month of an Opendatabot professional account for 1 UAH. This shows banks bundle the service for SMEs. — [Visa UA partners](https://ua.review.visa.com/en_UA/run-your-business/small-business-tools/partners/opendatabot.html)
- Opendatabot launched "real-time EDR (registry) change monitoring" as a separate product. No price was retrievable **(secondary, page 403)**. — [thepage.ua](https://thepage.ua/ua/news/opendatabot-zapustiv-monitoring-zmin-yedr-v-rezhimi-realnogo-chasu/amp)
- YouControl's free tier lets users check 10 companies on registration; the English site shows "7 profiles / day, 10 companies in monitoring". Monitoring sends changes in counterparties' official data by e-mail. No 2026 prices were found **(secondary)**. — [YouControl EN](https://youcontrol.com.ua/en/), [YouControl monitoring](https://youcontrol.com.ua/monitoring/)

**Russia**
- Kontur.Focus: the price list is in documents only. A third-party review says the Basic plan is **~32,000 RUB a year** after a 5–15% rise on 26 Jan 2026, and the range runs from 990 RUB (one-off check) to 120,000 RUB a year **(secondary)**. Competitors per the same review: SBIS from 13,200 RUB a year, Glavbukh Kontragenty 18,990 RUB a year. — [Kontur.Focus price page](https://focus.kontur.ru/site/price), [ToolFox comparison](https://toolfox.ru/blog/kontur-fokus-vs-sbis-vs-glavbuh), [ToolFox review 2026](https://toolfox.ru/blog/kontur-fokus-obzor-2026)
- Kontur.Focus topped a ranking of counterparty-check systems in 2026. — [Kontur press](https://kontur.ru/press/news/88380-konturfokus_vozglavil_rejting)
- Checko (Gazprombank): a single paid plan at **3,500 RUB a year**. The older Free / Pro 490 / Business 2,990 grid was dropped in 2024. The free tier gives 100 requests a day and the official FNS extract **(secondary)**. — [ToolFox, Checko](https://toolfox.ru/blog/chekko-obzor-tarify-otzyvy)
- Accounting platforms embed monitoring: the MoySklad marketplace app lets users "follow" a counterparty using Checko data. — [MoySklad app](https://www.moysklad.ru/integratsii/apps/kontragenty-buyanovwork/)
- Free counterparty pages from a bank (T-Bank) cover enforcement, debts, arbitration and tax data per company. Banks use free checks as a customer-acquisition tool. — [T-Bank contractor page example](https://www.tbank.ru/business/contractor/legal/320237500088621/)
- Rusprofile and SPARK-Interfax prices could not be retrieved (404s). — Gap.

**Kazakhstan**
- Kompra.kz calls itself Kazakhstan's first online service for checking partners, suppliers and clients. It ran free "Monitoring" during the COVID emergency. Founders mention early corporate deals of 700k–1M KZT. No current price grid was found **(secondary)**. — [weproject.media](https://weproject.media/articles/detail/kazakhstanskiy-startap-daet-vozmozhnost-predotvrashchat-moshennichestvo-v-period-chp/), [Soware catalogue](https://soware.ru/products/kompra)
- uchet.kz bundles a counterparty-check product, including state-procurement data, into its subscription for accountants. The accountant ecosystem is the distribution channel. — [uchet.kz news](https://uchet.kz/ecosystem-news-uchet/uchet-proverka-kontragenta-obnovilsya-blok-informatsiya-o-goszakupkakh-v-uchet-proverka-kontragenta-/), [uchet.kz subscription](https://uchet.kz/podpiska/)

**Georgia**
- NAPR (napr.gov.ge) sells extracts (e.g. "Immediately – 39 GEL"). No official subscription or change-notification service was found. — [NAPR fees](https://napr.gov.ge/en/page/fees-and-terms)
- An Apify scraper exists for the Georgian registry too, and a combined "Caucasus Company Screen" (Georgia · Armenia · Moldova). This suggests someone is building regional KYB tooling **(secondary)**. — [Apify GE lookup](https://apify.com/reestri/ge-company-lookup.md), [Apify Caucasus screen](https://apify.com/reestri/company-screen.md)

### Inferences
- **What drives payment:** across UA, RU and KZ, single checks drift to free (Opendatabot free for sole proprietors, Checko's 100 free requests a day, free T-Bank pages). Revenue comes from **monitoring many counterparties**, court-case tracking, team seats and the API. Tier limits are counted in "companies on monitoring" (e.g. 10 in Opendatabot's Professional plan and in YouControl's free tier).
- **Who pays:** lawyers, accountants and small businesses (Opendatabot Professional); finance, sales and security teams (Kontur.Focus); banks (ACRA Signal, Visa and T-Bank bundles). Banks and accounting software act as distribution partners more often than as competitors.
- **Price ladder to borrow for Armenia** (rough conversion, not sourced): Checko's 3,500 RUB a year is ≈ $40–45 a year. Kontur.Focus Basic at ~32,000 RUB a year is ≈ $350–400 a year. Armenia's smaller market and ACRA's very low report prices point to a consumer and small-office tier around 2,000–5,000 AMD a month and a firm tier around 15,000–40,000 AMD a month. This is a hypothesis to test, not a finding.
- **The scale problem:** Opendatabot reached 1M+ users in a country of ~40M people with a huge sole-proprietor base. Armenia has ~200k active companies and ~424k sole proprietors (karg.am counts), roughly 1/10–1/20 of that scale. A pure consumer freemium play may not reach a meaningful revenue. B2B (law firms, accounting firms, banks, distributors) and the API must carry it.

### Gaps
- Opendatabot paying-subscriber counts, current UAH prices and conversion rates: the primary sources blocked fetching, and no reliable press figure was found.
- No published freemium conversion rates were found for any analogue.
- YouControl, Rusprofile, SPARK, Kompra and Adata current price grids: not retrieved.
- Creditsafe and D&B coverage and prices for Armenia: not searched in depth.

## 3. International KYB and API providers covering Armenia: competitors or data sources?

### Takeaway
Global KYB vendors cover Armenia only as **registry pulls for onboarding**: profile, officers, shareholders, UBO and documents. They are priced per request through sales and aimed at foreign fintechs and banks. None offers plain-language, local-language alerts for Armenian SMEs. They are mostly irrelevant as competitors for local small and mid-sized businesses. They could be data sources, but karg.am's API (12,000 AMD a month) or direct scraping is far cheaper.

### Cited Findings
- **Know Your Customer Ltd (KYC Sphere):** a live Armenian registry connection to the "Electronic Register". It returns entity data, directors and officers (with passport numbers) and shareholders, plus documents (registry extract, registration certificate, charter). It reports 99.4% search availability (30 days to 2 Dec 2026) and a 7.4 s typical search. It offers AML, sanctions and PEP screening and "live monitoring", and sells single company records. No public prices. — [KYC coverage: Armenia](https://www.knowyourcustomer.com/developers/coverage/armenia/)
- **Topograph:** Armenia is in **beta** ("early development", no SLA). It returns the company profile and UBOs from the latest declaration, no documents and no monitoring. Prices through sales. — [Topograph AM](https://www.topograph.co/countries/am)
- **Sumsub** lists business-verification sources by country, Armenia possibly among them (not checked in detail). — [Sumsub docs](https://docs.sumsub.com/docs/business-verification-sources)
- **CRIF and Unternehmen24** sell "Bonitätsauskunft Armenien" (credit reports on Armenian companies) for German buyers **(secondary)**. — [unternehmen24.info](https://www.unternehmen24.info/Firmenauskunft/Armenien/CRIF)
- **OpenCorporates** indexes Armenian filings with a lag of weeks to months. — [Business Data Guide](https://businessdataguide.com/blog/jurisdictions/armenia-company-search-guide)

### Inferences
- Foreign KYB vendors confirm that **foreign** demand for Armenian company data exists: fintechs and banks onboarding Armenian businesses, especially since the 2022 relocation wave of Russian companies to Armenia. An English and Russian alert product could also sell to foreign suppliers and partners of Armenian firms.
- OpenSanctions, Kyckr, Moody's Orbis and Sayari were not checked one by one. They are most likely enterprise data sources and not consumer competitors (unverified).

### Gaps
- Per-request prices of the KYB vendors for Armenia.
- Whether any of them monitors court, enforcement or tax data for Armenia (likely registry only).

## 4. Evidence of demand in Armenia

### Takeaway
There is **little direct evidence** (no survey found) that Armenian businesses pay for counterparty monitoring. There is indirect evidence. ACRA sells company reports to "external customers" (non-lenders). karg.am reached about 620k entities, ~72k court cases and a paid API, which shows someone sees a market. Foreign agents sell "Armenia counterparty checks" to Russian and Belarusian buyers. The liquidation-notice system (azdarar.am, creditor claim window) structurally favours whoever watches it. Willingness to pay is plausible for professionals (lawyers, accountants, distributors selling on credit, banks) and doubtful for micro-businesses.

### Cited Findings
- ACRA's tariff has a separate **"external customers"** price column for commercial reports (1,152–4,320 AMD), so non-lenders buy company reports. — [ACRA tariffs](https://acra.am/մեր-մասին/սակագներ/?lang=en)
- karg.am monetises an API (from 12,000 AMD a month) and offers enforcement and procurement check tools. — [karg.am](https://karg.am/), [karg.am card](https://karg.am/company/03037562)
- Foreign agents sell checks of Armenian counterparties to buyers from Russia and Belarus. — [sferaintel.ru](https://sferaintel.ru/countries/armenia.html), [e-sud.by](https://e-sud.by/useful/blog/proverka-kontragenta-v-armenii), [pravoweb.com DD in Armenia](https://pravoweb.com/due-diligence-pered-investiciyami-armenia/)
- An extract "does not prove solvency, sanctions status, litigation or tax debts". Each needs a separate check, so users today combine e-register, datalex, cesa, src and azdarar by hand **(secondary)**. — [VLO law firm insight (19 Apr 2026)](https://vlolawfirm.com/insights/armenia-company-registry-extract), [Business Data Guide](https://businessdataguide.com/blog/jurisdictions/armenia-company-search-guide)
- Liquidation notices go to azdarar.am, and creditors must lodge claims within a statutory window. — [Armenian Lawyer](https://armenian-lawyer.com/business-immigration/armenia-company-liquidation-dissolution-procedures/)
- No Armenia-specific late-payment survey was found. The OECD SME Policy Index (Eastern Partnership 2024) mentions trade-credit insurance by the Export Insurance Agency of Armenia as a policy tool. A regional Atradius survey (not covering Armenia) found 44% of SMEs paid late and 7% of invoices written off. — [OECD SME Policy Index 2024](https://www.oecd.org/en/publications/sme-policy-index-eastern-partner-countries-2024_3197420e-en/full-report/component-16.html), [Atradius via mynewsdesk](https://www.mynewsdesk.com/sg/riabu/blog_posts/smes-in-eastern-europe-concerned-by-late-payments-and-economic-stability-106639)

### Inferences
- The strongest paying segments, in order: (1) law firms and in-house lawyers (court and enforcement tracking, liquidation deadlines for creditor claims); (2) accounting firms serving many clients (a client's own changes plus their counterparties, and a natural tie-in with an accounting-practice manager); (3) distributors, wholesalers and landlords who extend credit; (4) banks and MFOs (though they already have ACRA Signal, so they are a harder sell).
- Validation should be done with customer interviews (10–15 lawyers and accountants) before building. Ask how they learn today that a counterparty went into liquidation, and whether they ever missed a claim deadline.
- The biggest risk is not a missing market but **karg.am adding alerts**. Speed and depth on the alert experience (Telegram, a plain-language "what this means for you", the deadline) is the differentiator.

### Gaps
- No survey data on how Armenian lawyers and accountants currently learn about counterparties' liquidation or bankruptcy.
- No figures on bad-debt volume or late payments among Armenian SMEs.
- Whether the bankruptcy court's case list, cesa.am enforcement and src.am tax-debt lists can be reliably and legally collected at scale. This matters for feasibility but is outside this note's scope.
- The text of the Constitutional Court decision on azdarar.am notices (could not be extracted).
