# Vehicle history / VIN data sources for non-US cars imported to Armenia (Korea, Europe, China, UAE, Japan, Georgia, Russia/EAEU) and multi-country aggregators

Research date: 2026-12-17. Search budget was limited (~20 tool calls), so many prices come from vendor pages or app-store listings rather than signed rate cards. Anything not confirmed in this run is in "Gaps" and marked UNVERIFIED.

## 1. Multi-country aggregators (carVertical, autoDNA, Cebia, EpicVIN): coverage, B2B/API, prices, partner terms

### Takeaway
carVertical is the obvious multi-country partner: it has a B2B API, bulk discounts and an affiliate program, but it publishes no per-report API or wholesale price; you get those only through its sales form. autoDNA publishes consumer and bundle prices (about EUR 9.6 to 25 a report). No aggregator in this run showed real coverage of Korean or Chinese domestic records.

### Cited Findings
- carVertical API: offered to B2B customers. Reports are delivered as a dynamic web page or a PDF, plus an ML VIN decoder and a "US-origin alert" that partners get free. The company claims 1,000+ data sources, 37 markets, 2M+ users a year and 11,000+ business partners. No per-country breakdown, no prices, nothing about reselling. Integration starts with a form, then a "dedicated professional" is assigned. — [carVertical API](https://www.carvertical.com/business/api)
- carVertical B2B: "significant discounts to partners who purchase reports in bulk". One business page claims savings of "more than 73%", with "no contracts or obligations". — [carVertical Business GB](https://www.carvertical.com/gb/business); [carVertical Business](https://www.carvertical.com/business)
- carVertical custom packages: if the standard bundles don't fit, contact the business team for "customized packages". — [carVertical help](https://www.carvertical.com/help/for-business-clients/none-of-the-bundles-suit-my-needs)
- carVertical affiliate program: separate from wholesale. Minimum payout EUR 50, 90-day cookie. The commission % was not visible in this run. — [carVertical affiliate program](https://www.carvertical.com/ie/affiliate-program)
- carVertical checks only 17-character VINs, so many JDM chassis numbers (Japan-domestic cars) can't be checked. — [carVertical help (RS)](https://www.carvertical.com/rs/help/nalog-i-resavanje-problema/dobijam-poruku-da-je-vin-netacan)
- carVertical consumer pricing pages (/gb/pricing, /gb/precheck) load prices with JavaScript, so this run could not read them. — [carVertical pricing](https://www.carvertical.com/gb/pricing)
- autoDNA coverage (self-described): more than 26 European countries plus the US and Canada, from more than 50,000 service providers and institutions. — [CarCheckerVIN autoDNA review](https://www.carcheckervin.com/autodna-review)
- autoDNA prices (sources conflict, probably different dates or report types): a single report is EUR 24.99 on its blog and EUR 19.90 in its Help Centre. Bundles: 2 reports at EUR 19.99 each; 20 reports at EUR 12.95 each (EUR 259 total, valid 210 days); 50 at EUR 11.18 each; 100 at EUR 9.59 each. A US-sourced report comes free with an autoDNA report. — [autoDNA pricing blog](https://www.autodna.com/blog/?p=4787); [autoDNA Help Centre](https://support.autodna.com/before-you-check-the-autodna-vehicle-history-reports)
- Cebia (Czech), sold through AUTO.RIA in Ukraine: builds a report from international registers, including accidents and insurance claims abroad, usually within 4 hours. — [AUTO.RIA check-car](https://auto.ria.com/check-car/)
- Automoli (Cebia-based reseller): standard price USD 24.00 a report including VAT. Bundles are cheaper per report, and bought reports are usable for 30 days. — [Automoli](https://www.automoli.com/ru/page/partnerid:80000555)
- EpicVIN affiliate: advertises "up to $29" per referred client. EpicVIN is mainly a US-data provider. — [EpicVIN affiliate](https://epicvin.com/ru/affiliate); [EpicVIN prices](https://epicvin.com/ru/price)
- BidCar already sells an Armenia-targeted VIN report page, claiming dealer service history and factory-option details. This is a commercial claim and a direct competitor signal. — [BidCar Armenia VIN report](https://bidcar.eu/en/vin/report/armenia)

### Inferences
- For a small startup, the realistic options are (a) the carVertical affiliate program (zero integration, commission only), (b) negotiated carVertical or autoDNA bulk credits, where autoDNA's public 100-pack (about EUR 9.6 a report) gives a floor to plan around, or (c) the carVertical API after a sales call. Wholesale cost probably lands around EUR 8 to 15 a report for European-origin cars. That is an inference from autoDNA's bundle curve and carVertical's "73%" claim; neither was confirmed as a price.
- Aggregators are strong for European (and US) cars. They are weak or unproven for Korean, Chinese, UAE and JDM cars, which make up a large share of Armenian imports, so a niche product needs origin-specific sources (sections 2 to 6).

### Gaps
- carVertical per-report consumer prices, B2B tier prices, API price, affiliate commission %, and its country list (37 markets): not visible, because the pages render prices client-side. You have to contact sales.
- Whether carVertical or autoDNA ToS allow reselling or white-labelling reports to third-party consumers in Armenia. Neither ToS was read in this run.
- Cebia API and wholesale pricing: not found.
- Whether any aggregator covers Korean insurance data (KIDI), Chinese 4S data or UAE RTA data: not confirmed.

## 2. South Korea: Carhistory.or.kr (KIDI), Encar, intermediaries, prices, foreigner access

### Takeaway
The authoritative source is KIDI's CarHistory (carhistory.or.kr). It has insurance-paid accident history with repair costs, total loss, flood, theft, owner count and commercial use, and it reportedly has a multi-language interface (including Russian). Russian-language resellers already sell it by VIN for about USD 7 a report, which makes Korean history the cheapest and best-documented origin.

### Cited Findings
- KIDI CarHistory contents: manufacturer, engine size, model year, number of prior owners, commercial-use history, accident records including repair costs paid by insurers, and major incidents (total loss, flood, theft). Its stated purpose is consumer protection, accessed online. The page states no fees and no rules on foreign access. — [KIDI English](https://www.kidi.or.kr/eng/biz_domain/information.jsp)
- Multi-language support (Korean, English, Vietnamese, Spanish, Arabic, Russian, Mongolian). KIDI is also reported to be exporting the "Car History" service to Europe and Africa. — [KIDI page](https://kidi.or.kr/user/nd85096.do) (summary from search; the full page was not read)
- Price of a carhistory.or.kr check: "starts at ~$15 USD", per a third-party site. UNVERIFIED against the official site. — [export119 (third-party)](https://export119-web-7k7.pages.dev/history)
- korea-cars.com sells a "Full car history from Korea" by VIN for **USD 7.00**, paid by card, Russian SBP, SberPay, T-Pay, or crypto (USDT/BTC/ETH/TON). Sources: insurance companies (mileage, accidents) and used-car marketplaces (mileage). Contents: mileage history, number of accidents with settlement amounts and dates, a damage list or diagram where the insurer supplied one, flood, theft, number of owner changes, rental/taxi/car-sharing use, and technical data. Production date may be missing for exported cars. No API is mentioned. — [korea-cars.com report](https://korea-cars.com/en/report)
- Encar's global export service works through vetted exporters. To qualify they need a government license, financial audits, 5+ years of experience and 1,000+ shipments; featured partners include Al Rwasi, Pick Plus, River Trading and U-car. The page doesn't mention inspection reports, accident-history products or prices. — [Encar Global export](https://global.encar.com/export-service/intro)
- Risk signal from a neighbouring market: a Kyrgyz study of 209 cars bought at Korean auctions (May to September 2026) advises cross-checking accident and body-repair records and mileage, plus a body-geometry check. — [economist.kg](https://economist.kg/transport/2026/11/03/avto-koreya-dtp-kuzov-2026.md)
- An expat guide says carhistory is run by the Korea Transportation Safety Authority, which contradicts KIDI's own page (KIDI runs it). Trust KIDI. — [Expat Focus](https://www.expatfocus.com/south-korea/guide/south-korea-buying-or-importing-a-car); [KIDI](https://www.kidi.or.kr/eng/biz_domain/information.jsp)

### Inferences
- Korea is the best origin to launch with: an official, structured, insurance-based dataset exists, and a reseller market at USD 7 to 15 a report already exists. An Armenian startup could resell through such an intermediary (korea-cars.com style) or buy directly from carhistory.or.kr and translate into Armenian. Margin room exists if Armenian consumers pay about USD 10 to 20.
- Encar's inspection report (성능점검기록부) is attached to listings on Encar, so for cars bought through Encar exporters the inspection sheet can be scraped or requested from the exporter. This is an inference; scraping ToS was not checked.

### Gaps
- Whether a foreigner can pay on carhistory.or.kr without a Korean phone or card (identity verification). Not confirmed.
- No official KIDI API or B2B price for third parties was found.
- Kcar, Autowini and Carz history or inspection products and prices: not researched (budget).

## 3. Europe: national sources and aggregators

### Takeaway
Europe has no single source. Poland's free government check (historiapojazdu.gov.pl, CEPiK) covers status, technical data and document validity but not damage. For accidents and mileage the practical sources are the aggregators (carVertical, autoDNA, Cebia) at about EUR 10 to 25 a report retail.

### Cited Findings
- historiapojazdu.gov.pl: free, run by Poland's Ministry of Digital Affairs on CEPiK data. Needs the registration number, VIN and first-registration date. It shows no damage or collisions and no data on imported cars; it shows status, technical data and document validity, plus some US data through a Carfax integration. Sources conflict on whether a profil zaufany login is needed. — [Interia](https://motoryzacja.interia.pl/porady/news-wpisz-na-tej-stronie-numery-auta-date-i-vin-teraz-kliknij-sp,nId,6599386); [jakiwniosek.pl](https://jakiwniosek.pl/wnioski/komunikacja/historia-pojazdu); [rankomat](https://rankomat.pl/darmowy-raport-vin)
- An open-source npm package (`historia-pojazdu`) scrapes or queries the Polish portal. — [npm historia-pojazdu](https://www.npmjs.com/package/historia-pojazdu)
- autoDNA covers 26+ European countries; prices are in section 1. — [CarCheckerVIN](https://www.carcheckervin.com/autodna-review)
- carVertical has localized sites across Europe (LT, LV, PL, BG, SI, RS, DK, BE and others), which shows a strong EU footprint. — [carVertical PL](https://www.carvertical.com/pl/raport-vin); [carVertical DK leasing](https://www.carvertical.com/dk/business/leasing)

### Inferences
- Germany, the main European source of Armenian imports, has no public history register. Coverage there depends on aggregator data (service networks, insurers, listing archives), so carVertical or autoDNA wholesale is the pragmatic route.

### Gaps (UNVERIFIED leads, not confirmed in this run)
- Netherlands RDW open data (opendata.rdw.nl, Socrata API, free; registration, APK inspection status and other fields). From prior knowledge; not fetched.
- UK DVLA Vehicle Enquiry API and DVSA MOT History API (free with an API key; MOT tests include odometer readings). From prior knowledge; not fetched.
- Belgium Car-Pass (odometer register), Lithuania Regitra, Germany (no central history; TÜV reports only through the seller).

## 4. China: VIN history providers (Che300, Chaboshi 查博士, 4S records)

### Takeaway
Chinese domestic history (4S maintenance plus insurance claims) exists through consumer apps such as 查博士 (Chaboshi) and che300, at "a few dozen yuan" a report. But they need Chinese-language apps and payment, may need owner authorization, and publish no API or prices for foreigners. In this run China is the weakest-documented origin.

### Cited Findings
- 查博士 (Chaboshi), run by 北京酷车易美网络科技有限公司: by VIN it gives a history report with maintenance and repair records and flags accident, fire and flood damage. The app is a free download, with "free updates if the report changes" as a selling point. No API price was found. — [App Store: 查博士](https://apps.apple.com/cn/app/%E4%BA%8C%E6%89%8B%E8%BD%A6-%E6%9F%A5%E5%8D%9A%E5%A3%AB%E4%BA%8C%E6%89%8B%E8%BD%A6%E6%A3%80%E6%B5%8B%E5%8E%86%E5%8F%B2%E7%BB%B4%E4%BF%9D%E8%BD%A6%E5%86%B5%E4%BC%B0%E4%BB%B7%E4%BC%B0%E5%80%BC/id1156049941)
- Forum anecdotes: che300 and similar apps cost "a few dozen yuan" a report and show maintenance, repair and insurance accident history. Some answers say checking someone else's car needs a power of attorney or the owner present. UNVERIFIED anecdotes. — [ok.com Q&A](https://us.ok.com/ask/how-to-check-vehicle-maintenance-and-accident-records/)
- Guazi (exporter) says its exported cars come from individual owners and pass a 200+ point inspection. Its blog lists incomplete service history and VIN inconsistency as red flags. This is the seller's own claim. — [Guazi blog](https://en.guazi.com/blog/car-inspection-report-explained-2026.html)

### Inferences
- A workable model for China-origin cars is a human-in-the-loop service: an operator with a Chinese account buys a 查博士 or che300 report and the startup translates and summarizes it. Many "new" Chinese export cars (zero-mileage, parallel-export) have little history, so for that segment the value is more in VIN/spec decoding and "zero-km" or registration checks than in accident history.

### Gaps
- Official open-platform or API pricing for 查博士, che300 or 车鉴定: not found.
- Whether foreigners can pay (WeChat Pay or Alipay with a foreign card) and whether owner consent is legally required (PIPL personal-information rules): not confirmed.

## 5. UAE/Gulf: history sources and prices

### Takeaway
The UAE has cheap or free official checks: Emirates Vehicle Gate (EVG) and the MOI accident history (free), Abu Dhabi TAMM (free), and the Dubai RTA Technical Vehicle Status report (AED 100 to 120). Sources disagree on whether the RTA report includes accidents. These are mostly UAE-portal and UAE-ID based, not built for foreign B2B access.

### Cited Findings
- RTA Technical Vehicle Status report: AED 120 per DubiCars; AED 100 per Dubizzle and PolicyBazaar (possibly older). — [DubiCars](https://www.dubicars.com/news/?p=93118); [Dubizzle](https://www.dubizzle.com/blog/cars/check-car-history-uae/); [PolicyBazaar AE](https://www.policybazaar.ae/car-insurance/articles/how-to-check-car-accident-history-in-uae.md)
- Conflict: DubiCars says RTA states the report excludes accident data. Yallamotor says it lists accident and impound history. CarSwitch (marketing) says the free tool shows accidents only for incidents reported in Dubai. — [DubiCars](https://www.dubicars.com/news/?p=93118); [Yallamotor 2026](https://www.yallamotor.com/news/read-uae-car-history-report-emirates-vehicle-gate-rta-records-chassis-codes-decoded-55510); [CarSwitch](https://carswitch.com/newsroom/dubai-rta-vehicle-history-check-before-you-buy/)
- The basic accident check on Emirates Vehicle Gate is free. MOI shows accidents across emirates even after a transfer to Dubai. Abu Dhabi cars can be checked free on TAMM. The VIN (chassis number) is needed; a plate is not enough. — [Gulf News](https://gulfnews.com/living-in-uae/transport/buying-a-second-hand-car-heres-how-you-can-check-its-accident-history-in-the-uae-1.1645616733569); [Shory](https://www.shory.com/car-insurance/blog/how-to-check-car-accident-history-in-uae-using-moi/); [Bayut](https://www.bayut.com/mybayut/how-to-check-car-accident-history-uae)
- vehiclereport.me sells a commercial UAE-oriented report (FAQ page). Prices were not captured. — [vehiclereport.me FAQ](https://vehiclereport.me/faqs)
- CarSwitch claims a -9% price gap between "minor" and "clean" accident-history cars (its own data). — [CarSwitch](https://carswitch.com/newsroom/dubai-rta-vehicle-history-check-before-you-buy/)

### Inferences
- Many "UAE" cars sent to Armenia are US-auction cars re-exported through Dubai, so a US-history lookup (covered by another researcher) often matters more than the UAE checks. For true GCC-spec cars, the startup would need a UAE-based partner to pull the EVG, MOI or RTA checks, which may need a UAE login.

### Gaps
- Whether EVG, MOI or RTA checks can be run from abroad without a UAE Pass: not confirmed. No UAE government API for third parties was found.

## 6. Japan: auction sheet verification

### Takeaway
For Japanese imports the key document is the auction sheet (grade, mileage, damage map, auction date, sold price), looked up by chassis number in USS/TAA/JAA/CAA/HAA archives. Verification services are cheap (the Pakistan market is about PKR 1,000, roughly USD 3.5). Note that JDM chassis numbers are often not 17-character VINs, so carVertical can't check them.

### Cited Findings
- SpotMV (Pakistan): PKR 1,000 per auction-sheet verification report. Contents include grade, original mileage, colour, auction date, sold price, and repair and paint marks. — [SpotMV](https://spotmv.com/auction-sheet-verification)
- PakWheels flow: enter the chassis number, pay a one-time fee, receive the report by SMS or email. Data claimed to come from USS, TAA, JAA, CAA and HAA auction databases (a vendor claim). — [PakWheels blog](https://www.pakwheels.com/blog/how-to-check-a-japanese-cars-history-by-chassis-number/); [PakWheels verification](https://bsa4.pakwheels.com/auction-sheet-verification/)
- myauctionsheet.com is an established international provider with 87 Trustpilot reviews (prices not captured). — [Trustpilot](https://www.trustpilot.com/review/myauctionsheet.com)
- carVertical accepts only 17-character VINs. — [carVertical help](https://www.carvertical.com/rs/help/nalog-i-resavanje-problema/dobijam-poruku-da-je-vin-netacan)

### Inferences
- Wholesale access to auction-sheet archives probably comes through Japanese exporter or auction-proxy APIs (aggregators of USS data). That would be a niche integration for Armenian buyers of right-hand-drive or JDM cars, which is likely a small segment in Armenia (a market-share inference, not verified).

### Gaps
- B2B or API pricing for auction-sheet archives (for example through Japanese export proxies): not found.

## 7. Russia/EAEU, Georgia, Armenia: Autoteka, Avtocod, GIBDD, Georgian and Armenian registries

### Takeaway
Russian-origin cars are well covered by Autoteka: accidents, pledges and restrictions, mileage, repairs, service, taxi use and Avito listing history. Its business tier starts at 1,000 reports, and it now has a "Зарубежка" (foreign cars) section. Armenia itself has **no public VIN-history lookup** found. roadpolice.am offers fines checks and plate availability only, and an official certificate of vehicle data needs a Traffic Police request. That gap is the opening for an Armenian product.

### Cited Findings
- Autoteka report contents: accidents with damaged parts, pledges, restrictions and wanted status, mileage history including rollbacks, repairs and repair-cost estimates, recalls, service and inspection history, salvage auctions, past Avito listings, and taxi or car-sharing use. Consumer packs of 1, 5, 10 or 50; the business tier starts at 1,000 reports with discounts, invoice payment and a team account. A new "Зарубежка" section checks foreign-market cars (countries not specified). No public API is mentioned. — [autoteka.ru](https://autoteka.ru/)
- Autoteka consumer prices from an App Store review: 169 RUB for 1 report and 990 RUB for 10. The review is undated, so treat these as old and indicative. — [App Store Автотека](https://apps.apple.com/ru/app/%D0%B0%D0%B2%D1%82%D0%BE%D1%82%D0%B5%D0%BA%D0%B0-%D0%BF%D1%80%D0%BE%D0%B2%D0%B5%D1%80%D0%BA%D0%B0-%D0%B0%D0%B2%D1%82%D0%BE-%D0%BF%D0%BE-vin/id1511897367?l=en-GB)
- Auto.ru (Yandex) has a dealer API, including vehicle evaluation and checks, with free VIN reports for dealers who share data. — [Yandex Auto.ru API](https://yandex.ru/dev/autoru/doc/ru/reference/evaluation-process); [auto.ru dataexch](https://auto.ru/mag/article/dataexch/)
- Armenia: buyers must register a car with the Traffic Police within 15 days. A "certificate of vehicle data" from the Traffic Police is the closest official record. roadpolice.am offers a driver fines check, plate.roadpolice.am covers plate availability and pricing, and a property-tax check works by plate plus registration certificate number. No public VIN history check was found. — [Hartak.am car register](https://english.hartak.am/guides/car-register/); [Hartak.am vehicle buying](https://english.hartak.am/life-events/vehicle-buying)
- Georgia: the EU 11th sanctions package banned re-export of cars from Georgia to Russia and Belarus (announced by the Georgian Revenue Service). This matters for any cross-border trade through Georgia. — [JAMnews](https://jam-news.net/ru/запрещен-реэкспорт-автомобилей-из-гр/)
- An article compares Armenia with Georgia, saying similar cars cost USD 3,000 to 4,000 more in Armenia (the author's opinion, 2022). — [autonews.ru](https://www.autonews.ru/news/62b59a969a794796106112b2)

### Inferences
- Since Armenia has no consumer VIN-history service, a local product would be the first to aggregate origin-country data (Korea, US, EU, Russia) into one Armenian-language report. Local data such as registrations or Armenian insurance claims would need partnerships (Road Police, the motor insurers' bureau), which a solo founder is unlikely to get early.
- Autoteka now restricts or complicates payment for non-Russian cards (an inference from the general sanctions context, not verified), so an intermediary model that buys reports for Armenian users is plausible.

### Gaps (UNVERIFIED leads)
- Avtocod (avtocod.ru) prices and API; the free GIBDD check (гибдд.рф/check/auto: registration history, accidents since 2015, wanted status and restrictions); NBKI/Autocode pledge registry (reestr-zalogov.ru, free). From prior knowledge; not fetched in this run.
- Georgia's Public Service Hall or MIA Service Agency (sa.gov.ge) vehicle lookup: not confirmed.
- Armenian Motor Insurers' Bureau (bureau.am, ABCI): whether it has a public lookup of OSAGO policy or claims history by plate or VIN was not confirmed; the search returned nothing relevant.

## 8. Free universal VIN decoders (NHTSA vPIC, WMI, open-source) and how reliable they are for non-US cars

### Takeaway
NHTSA vPIC is free and has an API, but NHTSA itself warns that non-US-market vehicles return "limited" data. It is fine for the WMI or make and the model year, and unreliable for EU, Korean or Chinese domestic-market trims. Plan on it only as a fallback decoder.

### Cited Findings
- vPIC covers vehicles intended for US sale or import; searching others "will result in a limited data result". Model years 1981 and later. NHTSA claims about 99% decode confidence from MY1995 for most major brands, for US data. It accepts partial VINs with "*" and needs no check digit. — [vPIC FAQ](https://vpic.nhtsa.dot.gov/api/home/index/faq); [vPIC API](https://vpic.nhtsa.dot.gov/api/); [About vPIC](https://vpic.nhtsa.dot.gov/about)
- The WMI identifies the certifying manufacturer and vehicle type, not necessarily the country where the plant is, so country-of-origin from the WMI is unreliable. — [NHTSA VIN/vPIC presentation](https://www.nhtsa.gov/sites/nhtsa.dot.gov/files/frenchik-vin-vpic.pdf)
- vPIC is available as a public data.gov dataset (downloadable), so it can be self-hosted. — [data.gov vPIC](https://catalog.data.gov/dataset/nhtsa-product-information-catalog-and-vehicle-listing-vpic-vin-decoder)

### Inferences
- For Korean, Chinese and EU-market VINs, a startup would need a commercial decoder (carVertical's ML decoder is part of its API) or brand-specific decoding tables. JDM chassis codes need separate handling entirely.

### Gaps
- No independent accuracy study for vPIC on non-US VINs was found.
- Open-source decoders (for example Python `vininfo` or the npm `vin-decoder` libraries) were not checked this run.
