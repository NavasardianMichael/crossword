# Competitor sweep: landed-cost calculator + per-VIN history reports for imported cars, Armenia (as of 18 Dec 2026)

Planned product, for reference: a neutral landed-cost calculator (individual vs company customs regimes, eco tax, EV rules, shipping via Poti) plus paid per-VIN reports (Copart/IAAI photos, title brands, mileage, Korea history) in hy/ru/en, priced at about 2,000–4,000 AMD a report.

Method note: carmar.am and myvin.am render on the client, so WebFetch saw only "Loading...". I downloaded their raw HTML (Next.js RSC payload and schema.org JSON-LD) with curl and read the UI strings and structured data directly. Strings quoted below come from that source. Traffic figures (Similarweb and similar) could not be retrieved for any site.

## 1. carmar.am and carawon.com: what they offer, and is either already the product?

### Takeaway
**carmar.am is the closest thing to the planned product found so far, and it is very new.** It is a trilingual (hy/ru/en) Armenian car marketplace, launched in or around late 2026. It has a detailed import-fee calculator that models Armenia's rules, and a per-listing "US auction scan for this VIN" with historic auction photos. It does not estimate shipping or total landed cost, and it does not sell standalone paid reports. carawon.com is not a competitor: it is a B2B exporter marketplace with a generic "Import to Armenia" guide.

### Cited Findings
**carmar.am**
- Sitemap: 33 URLs in en/hy/ru. Pages: home, /cars, /blog, /dealers, /sell, /tools, and three calculators: /tools/car-tax-calculator, /tools/ev-charging-cost-calculator and /tools/vehicle-import-fee-calculator. No lastmod dates. — [carmar.am sitemap](https://carmar.am/sitemap.xml)
- Calculator meta description: "Work out every liability on a car cleared into Armenia — the individual flat rate or customs duty, VAT, environmental tax and state duty — in drams at the CBA rate." Keywords target hy/ru/en searches, for example "калькулятор растаможки автомобиля Армения" and "ՀՀ ավտոմեքենայի ներմուծման մաքսային վճարների հաշվիչ". — [carmar.am calculator](https://carmar.am/en/tools/vehicle-import-fee-calculator) (page source)
- The calculator models Armenia's rules in detail. Strings in the page source:
  - "A single flat rate stands in for duty and VAT together" (the individual regime)
  - "Customs duty on the customs value, then VAT on top of it" (the company/goods regime)
  - "An individual's first vehicle from the EAEU in a tax year is VAT-free… (RA Government Decision No. 171-N)"
  - "Customs duty was dropped under Armenia's duty-free quota for electric vehicles (EEC Council Decision No. 111)… the quota runs to 31 December 2026"
  - "Electric vehicles are VAT-free in Armenia this year (RA Tax Code art. 64(2)(58.2), added by Law HO-487-N)… expires on 31 December 2026"
  - Hybrid rules, age bands that change "on the vehicle's anniversary", and the 1 July default when the manufacture month is unknown
  - State duty "…5,000 AMD on a goods declaration, rising to 7,000 AMD on 1 September 2026"

  — [carmar.am calculator](https://carmar.am/en/tools/vehicle-import-fee-calculator) (page source)
- Its scope stops at customs. The inputs are "Acquisition cost", a "Copart, IAAI or a similar lot" option, "Carriage to the border" and commissions, all typed in by the user, and the page says "Registration, broker and carriage fees are outside this calculation." Output: "Line-by-line breakdown in drams". It does not estimate auction fees, US inland transport, ocean freight to Poti or the Georgia transit leg. — [carmar.am calculator](https://carmar.am/en/tools/vehicle-import-fee-calculator) (page source)
- VIN features inside the marketplace:
  - "Run a US auction scan for this VIN and compare historic photos with the current listing"
  - "Auction history for this VIN", "Open original auction page", "No recent US auction records were found for this VIN in the checked time window"
  - "Compare mileage, price and location with the current listing. Large differences can indicate flipped or re-registered vehicles."
  - VIN or registration-document scan to fill in a listing ("No VIN prefills left this week" suggests a weekly quota)

  No per-report price for buyers appears. The scan looks like a free feature of the marketplace. — [carmar.am](https://carmar.am/en/tools/vehicle-import-fee-calculator) (page source)
- How it makes money: dealer subscriptions ("Pick a launch plan", "Free launch plan") and listing promotions ("Boost", "Exclusive premium takeover"), paid through Ameriabank ("Ameriabank confirmed your payment…"). — [carmar.am](https://carmar.am/en/tools/vehicle-import-fee-calculator) (page source)
- Signs of age: the blog's dated items range from 2026-12-06 to 2026-12-17, and the page shows dealer empty states such as "0 listings" and "As soon as your approved listings start getting traffic…". The listing count could not be read because it renders on the client. — [carmar.am/en/blog](https://carmar.am/en/blog) (page source)
- Operator not identified. A web search for "carmar.am" returned only unrelated Spyur entries, such as "ՔԱՐՄԱՐԿ ԱՐՄԵՆԻԱ", an auto-import company whose link to carmar.am is unconfirmed. — [Spyur search results](https://www.spyur.am/en/companies/40651) (unverified link)

**carawon.com**
- A B2B platform run by carawon.tech LLP (© 2026). Buyers post requests, verified exporters quote, and the site advertises "Marketplace SaaS", an exporter CRM and "Inspection-as-a-Service" (a 50-point inspection with photos). Sources: Korea, Japan, UAE, Europe, USA and China. Languages: EN/RU/KO. No calculator, no standalone VIN history report, no prices. The footer links an "Import to Armenia" guide among about a dozen country guides. — [carawon.com](https://carawon.com)
- The guided URL /import/armenia returned 404, so I could not read the guide. Web search finds no Armenian coverage of Carawon. — [carawon.com/import/armenia](https://carawon.com/import/armenia) (404)

### Inferences
- carmar.am already delivers about half of the planned value proposition, the accurate Armenia-specific customs and VAT engine with EV rules in three languages, plus free auction-photo VIN scans on its own listings. It is the most important competitor to watch. It is a marketplace, though, not a neutral pre-purchase tool. It does not cover freight and Poti costs or Korea history, and it sells no standalone report to people buying from a broker or an auction.
- Its calculator texts flag a time bomb: the EV duty quota and the EV VAT relief both expire on 31 Dec 2026. EV landed costs in Armenia change from 1 Jan 2027, so any calculator must be maintained, and the change itself creates search demand.
- carawon.com is irrelevant for Armenian retail buyers.

### Gaps
- carmar.am: who runs it, its launch date, listing and dealer counts, traffic, and whether the VIN auction scan is free for every visitor or gated by login or plan. It renders on the client and has no About page in the sitemap.
- The text of carawon's Armenia guide (404).

## 2. Other Armenian customs and import calculators (web and apps)

### Takeaway
Free customs-only calculators are plentiful. The official SRC and hartak.am calculators cover individuals and companies, there is an NGO calculator frozen at 2020 rates, carmar.am has one, and brokers offer their own (found earlier). One iOS app exists. I found no Armenian Android app and no neutral tool that adds auction fees, freight and the Poti/Georgia leg into a full landed cost.

### Cited Findings
- **SRC official calculator** (exim.src.am/en/transport): covers HS 8703 passenger cars only and outputs customs duty, VAT, excise, environmental tax and state duty in AMD at the CBA rate. It warns that the SRC may review the customs value, uses 1 July when only the year is known, and excludes insurance and carriage. — [exim.src.am](https://exim.src.am/en/transport)
- **hartak.am** (government services portal): separate calculators for individuals (value, engine volume, engine type, release date) and legal entities (with a hybrid question). Free and approximate. — [hartak.am individual](https://english.hartak.am/services/e21fb389-879f-4f2c-a582-72f611f79d84/online); [hartak.am legal entity](https://english.hartak.am/services/17d54844-30b8-400b-984d-1ea48e04f5cb/online)
- An online SRC duty calculator has existed since 2018, per ARKA. — [ARKA](https://arka.am/en/news/business/online_calculator_for_car_customs_clearance_appears_in_armenia_/) (page returned 403, so I saw the date only in search snippets)
- **calculator.uic.am** (Union of Informed Citizens NGO, credits Michael Ghukasyan): for individuals' passenger cars from third countries. It outputs customs value, duty, VAT, environmental fee and total in AMD, in hy/en/ru. It uses "customs rates effective from 1 January 2020", is © 2019, and its year selector ends at 2020. — [calculator.uic.am](https://calculator.uic.am/?hl=en)
- **ArmTax iOS app** (developer Oleg Hovsepyan, App Store id1629215389): an import duty and tax calculator for Armenia, free. Listed on several regional App Store pages. — [App Store (CY)](https://apps.apple.com/cy/app/armtax/id1629215389). The US store URL returned 404, so I could not check its rating count or last update.
- **Autohelp arm iOS app** (developer Artak Arakelyan, free): a car-related app whose function is unclear. — [App Store](https://apps.apple.com/us/app/id1555106550) (not examined in detail)
- A search for Armenian car customs calculators on Google Play found none. The only hit was an Azerbaijan customs-calculator app. — [Google Play (AZ app)](https://play.google.com/store/apps/details?id=com.asn)
- Russian-language "растаможка" calculators (drom.ru, tks.ru) model imports into Russia and the EAEU, not Armenia's individual regime. The ru-language results for Armenia are dominated by "Armenia → Russia re-import" content. — [drom.ru](https://www.drom.ru/world/calculator/); [ucsol.ru](https://ucsol.ru/rastamozhka/avto/iz-armenii)
- No Armenia calculator covers the full chain from Korea (Encar). Encar-based landed-cost calculators exist for Moldova (mobile.md), Ukraine (carspy.io) and the Gulf (my-car-way). — [mobile.md import-kr](https://mobile.md/en/tools/import-kr); [carspy.io](https://www.carspy.io/en/calculator)
- Copart has a Yerevan lounge run by Caucasus Auto Import, a Copart Certified Reseller for AM/AZ/GE/KG/UA. I found no public calculator or published Armenia delivery price from them. — [Copart Yerevan lounge](https://www.copart.com/content/us/en/lounges/armenia-yerevan); [caucasusauto.com](https://caucasusauto.com)
- Found in earlier research, not re-examined: broker calculators (usamotors.am, americamotors.am), carfast.express Armenia shipping. — [carfast.express](https://carfast.express/en/worldwide-shipping-armenia)

### Inferences
- The customs maths is a commodity, given free by the state, an NGO, carmar.am and brokers, so no one will pay for it on its own. What is missing is a broker-neutral full landed cost: auction fees + US inland + ocean freight + Poti/Georgia transit + Armenian customs + EV rule changes.
- The stale uic.am calculator (2020 rates) and the obscure ArmTax app suggest earlier free hobby tools did not grow into businesses. That fits "customs-only calculators don't monetise", not "no demand for information".

### Gaps
- No direct Google Play or App Store search results for "մաքսազերծում" or "растаможка Армения". No download counts or last-update dates for ArmTax.

## 3. Armenian VIN-check sites, Telegram bots and marketplaces

### Takeaway
**The "paid per-VIN report in AMD" niche is already occupied by local resellers at the exact planned price point.** CheckVIN.am sells Carfax/AutoCheck at 2,000 AMD and has done so for years. MyVin.am, newer, sells them at 1,999 AMD and a spec decode at 1,499 AMD, with a Telegram bot, in hy/ru/en. auto.am, the largest classifieds site examined, links to myvin.am in its footer.

### Cited Findings
- **CheckVIN.am:** Carfax and AutoCheck reports by VIN, "Գնել 2000 դրամ" (buy for 2,000 AMD) a report. Credit packs of 5/10/25 at 10/20/30% off, credits never expire. Payment by card, Idram or Telcell. Armenian first, with an English section. Footer "© 2010-2026". Reports load within about 10 seconds. Contact +374 95 566 885, WhatsApp and Viber. No Copart photos mentioned. — [checkvin.am](https://checkvin.am/) (page source confirms the 2,000 AMD string)
- Spyur lists CHECKVIN.AM in Yerevan under "Checking vehicle history by VIN code / vehicle history report by VIN" (a 13.11.2019 date appears in the listing). — [Spyur CHECKVIN.AM](https://www.spyur.am/en/companies/45217)
- **MyVin.am:**
  - Products in the schema.org data: "Carfax Report" at **1,999 AMD**, "AutoCheck Report" ("Auction & Ownership") at **1,999 AMD**, "Configuration Data" (OEM specs) at **1,499 AMD**
  - Delivered by email about 2 minutes after payment, 24/7, with a "100% money-back guarantee" if a report fails
  - Bulk discounts "coming soon"
  - Languages: hy/ru/en
  - Telegram bot t.me/myvin_am_bot, phone +374 91 003 311, address in Ajapnyak, Yerevan, © 2026
  - The "Report Examples" link is a placeholder; no operator named

  — [myvin.am](https://myvin.am/en) (page source JSON-LD)
- **auto.am** (hy/ru/en):
  - Filters for origin (USA, South Korea), "customs-cleared", "at auction", "in transit"
  - The footer links myvin.am
  - No built-in VIN history or customs calculator was visible

  — [auto.am](https://auto.am/)
- **carmar.am:** free per-listing US auction scan with historic photos (see section 1).
- **AutoHelperBot** (autohelperbot.com): a multi-country auction-history site with an Armenian (/hy/) interface.
  - Free: Copart lot photos (about 14), sale price, damage zone, mileage, repair estimate
  - Paid: CarHistory/AutoCheck reports, bid history, AI damage analysis, valuation (no prices shown)
  - Has Telegram and Viber bots, a Chrome extension and Android/iOS apps
  - No Armenia delivery or customs features

  — [autohelperbot.com/hy example](https://autohelperbot.com/hy/car/JM3KFBDM4P0167429_60591186)
- A dense field of free Copart/IAAI history sites shows photos, sale prices and damage by VIN at no cost: stat.vin, vesticar, saleshistory.org, clean-vin, autobidcar, carwhere, vinrewind. — [vesticar.com](https://vesticar.com/); [saleshistory.org](https://saleshistory.org/); [clean-vin.com](https://www.clean-vin.com/); [stat.vin blog](https://stat.vin/blog/how-to-check-a-cars-sales-history-on-copart-by-vin-a-step-by-step)
- No Armenia-specific Telegram bot for customs calculation surfaced in ru/hy searches, apart from myvin_am_bot for reports. — [search context: ucsol.ru](https://ucsol.ru/rastamozhka/avto/iz-armenii)

### Inferences
- Pricing benchmark: local Carfax/AutoCheck resale sits at **about 2,000 AMD (about $5)**, with discounts down to about 1,400 AMD a credit on 25-packs at CheckVIN. A 2,000–4,000 AMD report has no price headroom unless it clearly bundles more than Carfax: Copart/IAAI photos, a landed-cost estimate, Korea history and an Armenian-language explanation.
- Copart/IAAI photos alone are not a paid product: they are free on many sites, including in Armenian (AutoHelperBot) and on carmar.am.
- CheckVIN.am has existed for years (Spyur 2019, footer from 2010) and a second entrant (MyVin.am, 2026) appeared, linked from auto.am. Together they show **real, sustained willingness to pay a small amount per VIN in Armenia**, and that the space is contested, not empty.

### Gaps
- Order volumes, traffic and reviews for CheckVIN.am and MyVin.am: no Similarweb data, and their social pages were not found by search.
- Whether list.am or mycar.am offer VIN checks (not examined).
- No tgstat/telemetr directory searches were possible, so smaller Telegram resellers of Carfax in Armenia may exist unseen.

## 4. International players active in or entering Armenia

### Takeaway
International VIN-report brands serve Armenia only incidentally. None found has AMD pricing or an Armenian interface, except AutoHelperBot's /hy/ UI. bidcar.eu has an Armenia landing page focused on European dealer specs and service history.

### Cited Findings
- **bidcar.eu** (Belarus/Poland phone numbers):
  - Armenia VIN page offering a 10-section report (specs, options, service history from European dealers, "scrapped abroad (e.g. in the USA)" data)
  - Says it is "free for registered users" yet also asks for payment for release-date checks; no prices on the page
  - UI in EN/RU/DE/PL/LT/RO/UA, no Armenian
  - Pitches release date "important for customs calculations"

  — [bidcar.eu Armenia](https://bidcar.eu/en/vin/report/armenia)
- **carVertical:** no Armenia locale (carvertical.com/am returns 404). Russian-language versions exist for LV/LT/EE/MD/UA, and it claims 900+ databases. No Armenia price found. — [carvertical.com/am](https://www.carvertical.com/am) (404); [carVertical MD-ru](https://www.carvertical.com/md/ru/vin-dekodirovanie)
- **Carfax** retail: $44.99 for one report; third-party resellers about $18.99 (per a vendor site, unverified). Carfax data covers US and Canada only, so it has nothing on Korea, Japan or Europe-only cars. — [vininfohub.com](https://vininfohub.com/carfax) (vendor source)
- **VinCars.az** (Azerbaijan): a local startup selling a Carfax-style report at 3.99 AZN, per its founder's LinkedIn post. It is a regional analogue of the Armenian resellers. — [LinkedIn](https://az.linkedin.com/in/ismayil-suleymanov)
- **myauto.ge:** a Georgian expat guide credits MyAuto with a "built-in" VIN check. No evidence it serves Armenian buyers or prices in AMD. — [expathub.ge](https://expathub.ge/how-to-buy-a-car-in-georgia-country/)
- **stat.vin:** auction history, photos and a cost calculator (auction fee, inland, ocean, duties) with country pages for Georgia and Azerbaijan. No Armenia-specific page was found in this sweep (earlier research reported one; not re-verified). — [stat.vin Azerbaijan](https://stat.vin/auto-from-usa/azerbaijan); [stat.vin GE](https://stat.vin/ge/auto-from-usa)
- **EpicVIN, autoDNA, ClearVin** (ru): generic global sellers with Russian-language pages and no Armenian localisation. — [ClearVin ru](https://www.clearvin.com/ru/); [EpicVIN ru](https://epicvin.com/ru/vehicle-history)

### Inferences
- No international brand has made Armenia a priority, and the local resellers have filled the per-VIN niche cheaply. Korea history (Encar/insurance accident records) for Armenian buyers was not offered by anyone found, which makes it the clearest uncovered data item. The Korea data source and its cost were not researched in this sweep.

### Gaps
- carVertical, Autoteka and bid.cars pricing for Armenian users; whether Autoteka (RU) serves Armenia; myauto.ge use by Armenians. None confirmed.

## 5. Failed or abandoned attempts, and verdict inputs

### Takeaway
There is no single dominant incumbent across the whole bundle, but each piece of the bundle already has a cheap or free provider. The leftover gap (neutral full landed cost incl. freight, Korea history, Armenian-language interpretation) is real but narrow. The signs of stagnant free calculators say "the calculator alone won't be paid for". The persistence of 2,000 AMD report resellers says "people do pay for history".

### Cited Findings
- Stale or abandoned: the calculator.uic.am NGO calculator still uses 2020 rates (© 2019, years to 2020). — [calculator.uic.am](https://calculator.uic.am/?hl=en)
- Spyur shows a defunct Armenian car-domain business, "CARSHOP.AM", listed as not operating. It is a marketplace, not a VIN product. — [Spyur CARSHOP.AM](https://www.spyur.am/en/companies/carshopam/47166/)
- Surviving and paid: CheckVIN.am (2019 listing / © 2010–2026) still sells at 2,000 AMD. — [checkvin.am](https://checkvin.am/)
- New entrants in 2026: MyVin.am (1,999 AMD, linked from auto.am) and carmar.am (a marketplace with an EV-aware calculator and auction scans). — [myvin.am](https://myvin.am/en); [carmar.am](https://carmar.am/sitemap.xml)

### Inferences (verdict inputs)
- **Obvious incumbent?** There is no single incumbent for the whole bundle, but there are four partial ones:
  - SRC/hartak: official customs maths, free
  - carmar.am: the best Armenia rule engine plus free auction scans, inside a marketplace
  - CheckVIN.am / MyVin.am: Carfax/AutoCheck at about 2,000 AMD
  - Free global auction-photo sites, some in Armenian
- **Is the gap real?** Partly. Uncovered:
  - (a) a broker-neutral full landed cost, from auction price to registered in Yerevan (auction fees, US inland, freight to Poti, Georgia transit, customs, EV rule changes after 31 Dec 2026)
  - (b) Korea-origin history
  - (c) one combined report with plain Armenian interpretation ("is this a good buy at this all-in price?")
- **Is the gap a sign of no market?** Mixed. Customs-only tools have been free for years and earlier hobby tools stalled, which suggests that piece does not monetise. Two local resellers sustain a 2,000 AMD price, a second entered in 2026, and the top classifieds site links one, which suggests the per-VIN report market exists. It is price-anchored at about $5, though, so a 2,000–4,000 AMD product must clearly beat "Carfax for 1,999 AMD".
- **Watch risk:** carmar.am could add freight estimates or paid reports quickly, since it already has the rule engine, the VIN infrastructure and a trilingual UI.

### Gaps
- Traffic and volume for every competitor (no Similarweb access).
- Whether MyVin.am and carmar.am share an operator (both are Next.js, 2026, trilingual; no evidence either way).
- Facebook groups and Telegram channels of Armenian import brokers, which may give free calculations as a lead magnet. Not searchable with the tools available.
