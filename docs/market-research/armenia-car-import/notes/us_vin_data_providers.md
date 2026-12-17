# US VIN / vehicle history data providers for a car-import report product (Armenia)

Research date: 2026-12-17. Prices are USD. "Fetched" means I read the provider's own page on that date. Many pricing pages in this niche come from competing report sellers (carcheckervin.com, carwhere.com, vincheck.it.com) that publish SEO comparison content. Their figures are marked **unverified / competitor-sourced**.

## 1. Carfax and AutoCheck (Experian): APIs, reseller programs, wholesale prices, ToS, CIS resellers

### Takeaway
Neither Carfax nor Experian publishes an API, a wholesale price list, or a reseller program for non-US businesses. Both sell through dealer subscriptions and integration partnerships negotiated with sales. Carfax's terms explicitly forbid reselling reports, and Carfax has sued companies that pulled reports out of its consumer service. The $1 to $3 "Carfax/AutoCheck" reports sold in CIS Telegram bots are grey-market: they break the terms, and the reseller's account can be cut off at any time.

### Cited Findings
- Consumer retail prices: Carfax $49.99 for one report, $69.99 for 2, $119.99 for 4, updated 2026-11-26. Carfax raised the single report from $44.99 to $49.99 in late 2026. AutoCheck is about $29.99 for one or $59.99 for 5. (Competitor-sourced, Carfax does not publish these on its marketing pages.) — [CarWhere: Carfax report cost](https://www.carwhere.com/guides/carfax-report-cost); [Carmechan](https://carmechan.com/buying-guide/how-much-is-a-carfax-report/); older AutoCheck figure of $24.99 / 5 for $49.99 in [Capital One](https://capitalone.com/cars/learn/managing-your-money-wisely/carfax-vs-autocheck-vehicle-history-reports-compared/1621)
- No published Carfax or Experian dealer or wholesale price. Dealer pricing is "reported" at about $40 to $50 per report. (Competitor-sourced, unverified) — [carcheckervin: Carfax for dealers](https://www.carcheckervin.com/carfax-for-dealers)
- Carfax Canada sells a Vehicle Valuation API to OEMs and fleets through a named sales contact. No public price. — [CARFAX Canada](https://go.carfax.ca/aro-solutions)
- A third-party Carfax integration proxy (Truto) says some dealer tiers can only pull reports for VINs already in their Carfax inventory, and others must buy each report. The API is tied to a dealer account, not open. — [Truto Carfax integration](https://truto.one/integrations/detail/carfax/)
- Carfax terms: content is "solely for your own personal and non-commercial use. You may not resell or make any commercial use". The business-site terms bar "copying, redistribution, retransmission, publication or commercial exploitation" without written permission. Service History Check terms bar selling the reports or "information derived from" them. (Summarized by search; I could not fetch the full current PDFs.) — [Carfax B2B Terms of Use PDF](https://static.carfax.com/mcs/pdf/b2b/docs/TermsOfUse.pdf); [Service History Check terms](https://servicehistorycheck.carfax.com/terms)
- Enforcement: Carfax suspends guest accounts suspected of commercial use. Etsy listings selling Carfax reports were removed after press coverage. — [The Autopian](https://www.theautopian.com/my-bad-while-reporting-about-how-people-are-selling-carfax-reports-on-etsy-i-got-all-of-the-listings-removed/)
- Litigation: in Oct 2019 Carfax sued Patrick K. Willis Co. (American Recovery Service), alleging it violated myCARFAX terms by illegally accessing Carfax data. Carfax called ARS "one of several companies" it had identified. No outcome reported. — [Auto Remarketing, 2019-10-25](https://www.autoremarketing.com/technology/carfax-files-lawsuit-alleging-data-theft)
- Carfax itself faces a 2025 DPPA class action over selling police crash reports without driver consent, and failed to get it dismissed. This shows that the accident data in reports carries US privacy-law risk. — [ConsumerAffairs](https://www.consumeraffairs.com/news/carfax-sued-for-allegedly-selling-police-crash-reports-030725.html); [Bloomberg Law](https://news.bloomberglaw.com/ip-law/carfax-stuck-with-consumer-lawsuit-over-sale-of-crash-reports)
- Experian AutoCheck: pricing is behind a sales form ("competitively priced", "various pricing options"). The real-time API product is **Auto AccuSelect**, which delivers AutoCheck attribute packs into partner platforms. Integration partners apply by phone (888-409-2204). — [Experian AutoCheck business](https://www.experian.com/automotive/autocheck-business); [Auto AccuSelect API](https://www.experian.com/automotive/auto-accuselect); [AutoCheck integrations](https://experian.com/automotive/autocheck-integrations)
- AutoCheck runs a consumer affiliate (referral) program, which is a way to earn commission without reselling. — [AutoCheck affiliate program](https://autocheck.com/vehiclehistory/affiliate-program)
- CIS grey market: AutoHelperBot (Copart/IAAI analytics, launched 2020, 60M+ lots claimed) is reported to sell AutoCheck reports for **$2, or $1 for premium subscribers**. (Unverified, from a competitor's review of its page) — [carcheckervin: AutoHelperBot review](https://www.carcheckervin.com/autohelperbot-review)
- Russian-language intermediaries such as avto.pro sell "full Carfax reports by VIN" delivered by email within minutes. — [avto.pro Carfax report](https://avto.pro/carfax-report/)

### Inferences
- A $1 to $2 "Carfax/AutoCheck" price in CIS bots is far below any legitimate dealer rate (tens of dollars). These services almost certainly resell dealer or myCARFAX subscriptions against the terms. They are copyable but fragile: the account can be suspended and the supply stops. Carfax actively hunts this kind of commercial use.
- Experian is the more realistic of the two for a formal partnership (an API product and a partner phone line exist), but a solo founder in Armenia selling to consumers is unlikely to meet its partner criteria.
- To show "Carfax-brand" data legally, the product would at most link to or refer buyers to Carfax/AutoCheck consumer purchases, for example through the AutoCheck affiliate program.

### Gaps
- No official wholesale or partner per-report prices for either company. Getting them needs a sales inquiry.
- I could not fetch the current full Carfax consumer Terms of Use. The quoted clauses come from search summaries and may be older versions.
- I found no court case specifically against a CIS Telegram Carfax reseller, and I did not research Armenian or EAEU law on database rights.

## 2. NMVTIS-approved providers: B2B APIs, wholesale prices, coverage, non-US resale

### Takeaway
NMVTIS data (title brands, junk, salvage and insurance total-loss records, odometer at title events) is the cheapest legal core for a report. Wholesale cost is about $0.25 to $1 per report at the source. The most transparent API is **VinAudit**: $100/month plus $1 per history query, self-service, US-only data. ClearVin's business plan works out to about $2.50 to $2.89 per extra report, with auction history included. Most providers' standard terms forbid resale without a written reseller or enterprise agreement, so a resale contract is required.

### Cited Findings
- The official BJA list has 18 approved providers. **Consumer and commercial:** Bumper.com (BeenVerified), Carsforsale.com (VehicleHistoryReport.com), **Carvertical.com**, Checkthatvin.com, Clearvin.com, EpicVin.com (VinGurus, Vininspect), GoodCar.com, Titlecheck.us, Vinaudit.com (VinCheck.Info), Vindata.com, VinReport, Vinsmart.com. **Commercial only:** AIB (oneaib.com), add123.com, CARFAX (California only), Vitu.com, Experian, Yassi.com. The page gives no prices and no per-provider data coverage. — [BJA Approved NMVTIS Data Providers](https://vehiclehistory.bja.ojp.gov/nmvtis_vehiclehistory) (fetched 2026-12-17)
- NMVTIS source cost "starts at about $1 per report and drops to roughly $0.25 at high volumes". This is a VinAudit blog post dated 2025-02-25. — [VinAudit blog](https://test.vinaudit.com/affordable-vs-premium-vehicle-history-api)
- **VinAudit Vehicle History API:** free trial up to 10 queries. **Self-Service is $100/month plus $1 per query.** Enterprise pricing is custom, with volume discounts and an SLA. It returns NMVTIS title brands (salvage, flood, fire, lemon, theft recovery), salvage records, insurance history "when available", all odometer readings, theft, accident and damage indicators, recalls and "sale records". Output is JSON, XML or HTML. Coverage is US only. Photos come from a separate Vehicle Images API. — [VinAudit Vehicle History API](https://data.vinaudit.com/vehicle-history-api) (fetched 2026-12-17)
- VinAudit's general data-API pricing page lists Self-Service at $100/month plus $0.10 per query, limited to "qualifying developers and early-stage startups only". This appears to apply to its non-history APIs (specs, market value), because the history API page states $1 per query. — [VinAudit pricing](https://data.vinaudit.com/pricing) (fetched 2026-12-17). Note the internal inconsistency between the two pages.
- VinAudit's API docs say access requires a reseller account, each unique report ID is billed at most once, and repeat requests return cached data. (Search summary) — [VinAudit API documentation](https://www.vinaudit.com/api-documentation)
- **VinAudit website ToS (September 2025):** reports may not be transferred, sold or sublicensed, and the buyer may not "act as a service bureau". There is "no reselling … redistribution … or commercial exploitation" without written permission. There is no explicit territorial ban, but it lists "circumvent geographic or account restrictions" as abuse. The data is NMVTIS-based and the terms disclaim that "NMVTIS does not contain information on all motor vehicles". — [VinAudit Terms](https://www.vinaudit.com/terms) (fetched)
- **ClearVin business plans:** $29.99/month with 5 reports and extras at $2.89, or $279/year with 35 reports and extras at $2.50. Both include bulk VIN check (100 VINs), search by plate or auction lot number, CSV upload, market values and a free decoder and recalls. The API and NMVTIS API exist but are unpriced. The consumer single report costs $17.99. — [ClearVin dealer pricing](https://www.clearvin.com/dealer/pricing/) (fetched); [ClearVin API subscribers](https://www.clearvin.com/en/api-subscribers/)
- ClearVin's API line-up includes Market Valuation, VIN Decoder, **Auction History** (sale price, location, mileage, real photos, damage, document type, final bid) and NMVTIS APIs. Access is by contact or partner sign-up. — [ClearVin API](https://www.clearvin.com/en/api-subscribers/); [ClearVin dealer program](https://www.clearvin.com/en/dealer/)
- **EpicVIN:** retail is about $5.40 per report in a 16-report package. Dealer subscriptions run $49.99 to $159.99/month, with extra reports at $4.50 to $5.50. Its affiliate page offers to "create an API for your company". There is no public wholesale API price. — [EpicVIN prices](https://epicvin.com/price); [EpicVIN dealers](https://epicvin.com/dealers); [EpicVIN affiliate](https://epicvin.com/affiliate)
- **carVertical** is NMVTIS-approved, operates in Europe and the CIS and has a business API (quote only). It advertises a "US-origin alert" feature that is free for partners. — [carVertical business API](https://www.carvertical.com/business/api)
- CarCheckerVIN advertises a $5 on-demand API report and $1 to $3 wholesale for committed volume, sourced from NMVTIS, NICB and NHTSA. (Self-reported) — [carcheckervin VIN check API](https://www.carcheckervin.com/vin-check-api)

### Inferences
- VinAudit is the fastest legitimate start: self-service sign-up and a published price. At 100 reports a month the cost is $100 + $100 = **$2.00 per report**. At 1,000 reports a month it is about **$1.10 per report**. Enterprise pricing should approach the $0.25 to $1 NMVTIS floor.
- Resale to Armenian consumers needs written permission or a reseller/enterprise contract with whichever provider is chosen. The standard website ToS prohibits it. Ask explicitly about non-US end users, Armenian-language white-labelling, and NMVTIS display rules: NMVTIS consumer-access reports must carry the federal disclaimer.
- carVertical is a likely competitor in Armenia as well as a possible supplier. It already sells into the region, so check whether it is active in Armenia.

### Gaps
- No public wholesale or API price for ClearVin, EpicVIN, Bumper, GoodCar, VinSmart or carVertical.
- Whether any provider forbids non-US end customers was not stated in the pages I could read.
- The NMVTIS FY24 annual report has a "Consumer Access Market and Price Assessment" section that I could not open. — [FY24 NMVTIS annual report](https://vehiclehistory.bja.ojp.gov/doc/fy24-nmvtis-annual-report.pdf)

## 3. Auction history and photo archives (bidfax, stat.vin, autoastat, poctra, AutoHelperBot, carfast.express, auction-history APIs)

### Takeaway
For Armenian buyers of Copart and IAAI cars, the most valuable data is the auction lot's photos, damage, odometer and final bid. That data is available through unofficial scrape-based archives and resellers. Wholesale API access costs fractions of a cent to $0.01 per request, but none of these vendors holds rights to Copart or IAAI content. Two trends are pushing in opposite directions. The consumer archives are getting less reliable: bot walls, domain changes and lost photo sets. And a paid "VIN history removal" industry (such as carfast.express) deletes records from them. Both point to keeping your own archive.

### Cited Findings
- **API Auctions (apiauctions.io):** an archive of public lot listings with Copart 10.4M records (US, CA, FI), IAAI 8.1M (US) and Emirates Auction 5.0M. It claims 20M+ historical records and 30k+ new lots a day, with sale history including bid trail, photos, condition, odometer, title and sale price.
  - Pricing: pay-as-you-go $0.01 per request (minimum $25 top-up, balance never expires); 100k requests for $100 or 1M for $250 (30-day packs); "Active Lots Pro" at $150/month; Enterprise with "reseller terms".
  - Its FAQ says Pro and Enterprise allow resale through your own product.
  - It states it is not affiliated with Copart or IAA and indexes only publicly published listings.
  - Source: [API Auctions](https://apiauctions.io/) (fetched 2026-12-17)
- **Apify marketplace scrapers:** about $10 per 1,000 VIN reports for Copart/IAAI history (sale price, damage, odometer, title, photos, relists). A sold-prices scraper costs $2.50 per 1,000 lots, limited to the 1,200 most recent auctions per make/model/year. Copart lot scrapers cost from about $0.70 to $9.90 per 1,000 lots. — [Apify VIN auction history](https://apify.com/donzely/vin-auction-history-report/api); [Apify sold prices](https://apify.com/donzely/copart-iaai-sold-prices); [Apify Copart scraper](https://apify.com/ahmed_jasarevic/copart-scraper.md)
- **Apibara.tech** offers a Copart/IAAI auction data API with VIN or lot sale-history endpoints: photos, damage, odometer, title status, bids. It has no public price. — [Apibara API reference](https://apibara.tech/en/products/vehicle-auction-data-api/endpoints); [dev.to article](https://dev.to/apibara-tech/building-vehicle-auction-products-with-copart-and-iaai-data-apis-2j35)
- **CarStat (api.market):** a Copart/IAAI API for the USA and Canada, with VIN and lot lookup, photos, archives and statistics. It explicitly states that "API access does not grant those rights" and advises getting republication rights from the copyright owners before displaying or redistributing the data. — [CarStat on api.market](https://api.market/store/carstat) (fetched)
- **stat.vin:** a bid-and-ship broker plus auction-history report packs, from 3 reports for $18.63 to 50 for $258.75. (Competitor-sourced) It says the Copart/IAAI history check is free, with registration needed to see final prices. — [carcheckervin: stat.vin review](https://www.carcheckervin.com/stat-vin-review); [CarWhere: bidfax alternatives (RU)](https://www.carwhere.com/ru/guides/alternativy-bidfax)
- **autoAstat:** weekly Copart, IAAI and Impact sale statistics. Reportedly $14.99 for a full report, or $9 each in a 10-pack. (Unverified) — [autoAstat digest](https://digest.autoastat.com); [carcheckervin: autoastat review](https://www.carcheckervin.com/autoastat-review)
- **bidfax.info:** a free archive of Copart and IAAI lots by VIN or lot number. On 2026-11-08 to 09, bidfax.info, bid.cars, autoauctionhistory.com and autoastat.com all showed bot challenges. Unofficial archives have "gone offline, changed domains and lost photo sets". The content belongs to Copart and IAAI. (CarWhere, a competing seller) — [CarWhere: what is bidfax](https://www.carwhere.com/guides/what-is-bidfax); [CarWhere RU](https://www.carwhere.com/ru/guides/what-is-bidfax)
- **vinfax.net**, a similar archive, runs a DMCA takedown policy. It says the copyright in each mirrored photo belongs to whoever took it, "typically the originating yard". — [vinfax DMCA](https://vinfax.net/legal/dmca)
- **History-removal industry:** carfast.express (a US-auction brokerage) advertises deleting a car's VIN history and hiding its photos on sites such as AutoHelperBot and Poctra. Paid "VIN history cleaning" services contact each BidFax-type site to request deletion. — [carcheckervin: carfast.express](https://www.carcheckervin.com/carfast-express); [CarWhere RU](https://www.carwhere.com/ru/guides/alternativy-bidfax); [Trustpilot carfast.express](https://au.trustpilot.com/review/carfast.express)
- I found no reported lawsuit or court takedown by Copart or IAAI against bidfax or similar photo archives. — searches summarized in [CarWhere](https://www.carwhere.com/guides/what-is-bidfax); no docket found

### Inferences
- Auction photos and damage are the "killer content" for Armenian buyers, because most imports are salvage or damaged Copart and IAAI cars. A cheap wholesale source exists: API Auctions charges $0.01 per request, so a report that needs 3 to 5 calls costs about $0.03 to $0.05.
- Legal exposure sits with whoever republishes the photos. Copyright belongs to Copart/IAAI or the yards, and the vendors disclaim it. Low-profile, non-US operation reduces the practical risk (no enforcement cases found), but the risk is not zero. A DMCA or hosting takedown process should be planned for.
- Deletion-for-pay services make archives less complete. Caching every lot you serve, building your own archive, raises the product's value and resilience. It also lets you show "history was scrubbed elsewhere", which is a selling point.

### Gaps
- No official prices from Apibara, bid.cars, Poctra or AutoHelperBot APIs.
- Archive depth (how many years back) for API Auctions is not stated. Its demo shows sales from 2018 to 2024.
- I could not verify bidfax's current status or ownership.

## 4. Copart and IAAI official data: APIs, feeds, broker programs, photo terms

### Takeaway
I found no public Copart or IAAI developer API or third-party data licence for US lots. Copart's member terms incorporate an "Image and Data License Agreement" and the Website Terms of Service. The UK version of that licence bans scraping but allows licensees to embed photos by linking with Copart's file-naming scheme. Third parties outside the member or broker relationship have no stated right to the data.

### Cited Findings
- Copart US Member Terms incorporate "the Image and Data License Agreement, the Copart Website Terms of Service, and the Copart Privacy Policy". The pages render client-side and I could not fetch the text. — [Copart Member Terms](https://copart.com/Content/US/EN/Member-Terms-and-Conditions)
- The UK Image and Data License Agreement defines "Photographs" (images of Copart vehicles posted for sale) and "Data". It says the licensee "shall not use data scraping, page spidering, web crawling … or any other method to obtain the Licensed Materials", and lets licensees embed photos on their own sites through links built with Copart's standard file naming. — [Copart UK Image and Data License Agreement](https://www.copart.co.uk/Content/UK/EN/buyer/Sales/Image-and-Data-License-Agreement) (via search summary; direct fetch returned only a template)
- Scraper listings state they work "without an official API". — [Apify Copart scrapers](https://apify.com/crawloop/copart-scraper)
- IAAI's general website terms were not found in search. Third-party IAAI scrapers tell users they alone are responsible for complying with IAAI's terms. — [Apify IAAI scraper](https://apify.com/crawloop/iaai-scraper)

### Inferences
- The legitimate route to Copart and IAAI data is to become a broker or member partner, or to partner with an Armenian importer who holds a broker account, and use the licensed embed-by-link mechanism. That covers active lots, not historical archives once the lot page is gone.
- Historical lot data in practice comes only from unofficial archives (section 3).

### Gaps
- No text of the US Image and Data License Agreement or IAAI terms was retrieved. Read them before launch.
- Copart and IAAI broker/partner data feeds, if any exist, are not publicly documented.

## 5. Free sources: NHTSA vPIC, NHTSA recalls, NICB VINCheck

### Takeaway
NHTSA vPIC (VIN decoding) is free, needs no key and has no daily cap, but it is rate-controlled. A downloadable standalone database is available for bulk use. NICB VINCheck (theft and insurance total loss) is free but capped at 5 searches per IP per 24 hours and is not designed for commercial use.

### Cited Findings
- vPIC FAQ: "there is no limit to the amount of actions that can be run on the API per day". Requests are subject to an "automated traffic rate control mechanism", and the standalone databases avoid the limits. Batch decode is supported (third parties say 50 VINs per batch, unconfirmed). — [vPIC FAQ](https://vpic.nhtsa.dot.gov/api/home/index/faq); [vPIC API](https://vpic.nhtsa.dot.gov/api/); [About vPIC](https://vpic.nhtsa.dot.gov/about)
- NICB VINCheck: "a maximum of five searches within a 24-hour period per IP address". Use is subject to its terms, which include a no-liability clause. — [NICB VINCheck](https://www.nicb.org/node/16)

### Inferences
- Use vPIC (ideally the downloaded database, self-hosted) for free decoding of specs, engine and trim, and the NHTSA recalls API for open recalls. Together they cover the "free tier" teaser report.
- NICB cannot be automated at scale. Use it at most as a manual "check it yourself" link.

### Gaps
- I did not retrieve the NHTSA recalls API documentation or limits.
- I did not retrieve NICB's commercial-use terms.

## 6. Market-value and pricing data for US cars

### Takeaway
MarketCheck has transparent API pricing: $299/month Basic, $749/month Standard, plus per-call fees, with price prediction at $0.07 per call. It suits "US retail value" estimates. Salvage auction final-bid data (API Auctions or ClearVin Auction History) is the better source for "what this car actually sold for at auction", which is what Armenian importers care about.

### Cited Findings
- MarketCheck US: Free $0 (500 calls/month, 100-mile radius); Basic $299/month plus data fees (5,000 calls/month); Standard $749/month plus data fees (unlimited, 40/sec, 500-mile radius); Enterprise custom.
  - Per call: Inventory Search $0.002; **MarketCheck Price $0.07**; History by VIN (listing history) $0.006; Basic VIN decode $0.0015; NeoVIN decode $0.08.
  - The page states no resale terms.
  - Source: [MarketCheck pricing](https://www.marketcheck.com/pricing.md) (fetched 2026-12-17)
- ClearVin offers a Market Valuation API (unpriced). VinAudit sells market value through its data API (enterprise quote). — [ClearVin API](https://www.clearvin.com/en/api-subscribers/); [VinAudit pricing](https://data.vinaudit.com/pricing)

### Inferences
- A $299/month MarketCheck floor is heavy for an early-stage product. Start with auction sale prices from the archive API, plus VinAudit or ClearVin market value. Add MarketCheck once volume exceeds a few thousand reports a month.

### Gaps
- MarketCheck resale and redistribution terms for non-US display are not stated.

## 7. Best cost-per-report combination for a product priced at about $5 to $13 per report

### Takeaway
A legal-enough stack costs about **$1.10 to $2.20 per report** at launch volumes (100 to 1,000 reports a month): VinAudit NMVTIS history, an auction-archive API, and free vPIC/recalls. At a $5 to $13 price that leaves a 60 to 90% gross margin. Licensed Carfax or AutoCheck content is not affordable or available to resell. CIS bots selling them at $1 to $2 are grey-market and should not be relied on.

### Cited Findings
- Each component cost is taken from the sections above:
  - VinAudit history: $100/month plus $1 per query ([VinAudit](https://data.vinaudit.com/vehicle-history-api)).
  - API Auctions: $0.01 per request, or $0.00025 to $0.001 per request in packs ([API Auctions](https://apiauctions.io/)).
  - vPIC: free ([vPIC](https://vpic.nhtsa.dot.gov/api/home/index/faq)).
  - ClearVin: $2.50 to $2.89 per extra report, NMVTIS and auction history in one ([ClearVin](https://www.clearvin.com/dealer/pricing/)).
  - MarketCheck Price: $0.07 per call plus $299/month ([MarketCheck](https://www.marketcheck.com/pricing.md)).

### Inferences
- **Option A, lean and legal-leaning (recommended start):**

  | Component | Cost |
  |---|---|
  | vPIC decode + recalls | $0 |
  | API Auctions lot history and photos (about 5 calls) | about $0.05 |
  | VinAudit NMVTIS history | $1 + $100/month fixed |
  | **Total per report at 100/month** | **about $2.05** |
  | **Total per report at 1,000/month** | **about $1.15** |

  Below about 10 paid reports a day, run the history query only when the user buys the full report: the teaser comes from the auction archive plus vPIC.
- **Option B, single vendor:** ClearVin business at about $2.50 to $2.89 per report gives NMVTIS, auction history and market value in one. Simpler, but check resale and API terms first.
- **Option C, premium add-on:** offer AutoCheck or Carfax as a pass-through link to the official consumer purchase ($29.99 or $49.99), possibly through the AutoCheck affiliate program, rather than reselling.
- **Own archive:** cache every Copart/IAAI lot you fetch, so repeat VINs cost nothing and records that removal services scrub from other sites stay in your data.
- **Before launch, get in writing:**
  - VinAudit (or ClearVin) permission to resell to non-US end users under an Armenian white-label.
  - The API Auctions reseller tier.
  - Copart/IAAI photo exposure, with a DMCA process ready.

### Gaps
- Enterprise volume pricing from any provider. Every vendor quotes this privately.
- Whether Armenian or EAEU law creates any additional liability for showing scraped US auction photos was not researched.
