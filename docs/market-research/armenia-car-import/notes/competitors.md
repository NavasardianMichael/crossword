# Competitors: Imported-Car Total-Cost Calculator + Per-VIN History Reports (Armenia and nearby markets)

Research date: 2026-12-17. Web search and page fetches. Several key sites (copart.com lounge page, bidfax.info, autoastat, carVertical's Armenia page, kp.ru) did not render for the fetch tool or blocked bots, so some items are from secondary sources and marked **[unverified]**. Many vendor pages, especially carwhere.com and carcheckervin.com, are written by competing VIN-report sellers, so their claims about rivals are biased.

---

## 1. Armenia: customs and total-cost calculators (official and private)

### Takeaway
The State Revenue Committee (SRC) runs a **free, official vehicle customs calculator** (exim.src.am, HS 8703). It returns customs duty, VAT, excise, environmental tax, anti-dumping duty and state duty in AMD, but **only for the customs part**. It does not cover the auction price build-up, US inland transport, ocean freight, Poti/Georgia transit, or broker fees. The private "final price in Armenia" calculators are run by brokers (USA Motors, America Motors) to capture leads. They cover US auctions only and are tied to the broker's own fees. I found no neutral, broker-independent landed-cost calculator in Armenian.

### Cited Findings
- **SRC ExIm vehicle calculator (official, free):** inputs are import purpose, origin (e.g. "Third country"), vehicle designation, engine type, engine volume (cc), manufacturing year and month, acquisition cost, "other expenses" (excluding insurance and carriage), and exemption checkboxes for duty/VAT/eco tax/state duty. Outputs in AMD at the Central Bank rate: customs duty, VAT, excise, environmental tax, anti-dumping duty, state duty and total — [exim.src.am/en/transport](https://exim.src.am/en/transport)
- The SRC calculator's disclaimers say the SRC may review the customs value, so the final amount can differ. If only the year is known, age is counted from July 1 of that year. Pickups may fall under HS 8704, not 8703. Individuals importing from EAEU states are VAT-exempt for one vehicle per calendar year — [exim.src.am/en/transport](https://exim.src.am/en/transport)
- The SRC ExIm platform also has a general business import-duty calculator — [exim.src.am/en/business](https://exim.src.am/en/business)
- The government portal hartak.am points individuals and legal entities to separate online car customs-duty calculators. It says duty, eco tax and VAT depend on price, year, engine power and other characteristics. There is no duty on cars from EAEU states (individuals from RU/BY/KZ/KG usually pay only eco tax and VAT). There is "no environmental tax for cars manufactured after 2020". Clearance happens at the Northern Customs Office in Gyumri. Customs parking costs 1,000 AMD/day for vehicles up to 1 t, plus 300 AMD per additional ton, for up to 4 months, with a 50,000 AMD fine beyond that. A temporary plate lasts 15 days, with a 20,000 AMD fine for late registration. The page shows "© 2026" but no update date — [hartak.am car customs clearance guide](https://english.hartak.am/guides/car-customs-clearance)
- SRC uses a formula-based customs valuation for used cars by year of manufacture (since 2017), not the invoice price. An online customs-value calculator was announced; it is unclear from that source whether it launched — [src.am vehicle importation PDF](https://src.am/storage/menu_contents_266/tv_importation_of_vehicles_670fb8cfa42df.pdf) (via search snippet, **[not fully read]**)
- **USA Motors (usamotors.am):** "online calculator for the final price in Armenia". Inputs are auction, location, shipping, fuel type, age, engine size and vehicle type. It covers Copart, IAA and Manheim only. It is in English, Armenian and Russian, and runs Telegram and Viber channels for hot lots — [usamotors.am](https://usamotors.am/en)
- **America Motors (americamotors.am):** has a "Calculate costs" page (scope not described), a VIN search box (output not described), and container tracking. For auction search it sends users to auction-history.com. It is in EN, HY and RU — [americamotors.am](https://americamotors.am/)
- **ArmTax** (App Store) is a third-party app for the online-purchase duty threshold (200,000 AMD / 30 kg rule, dated March 2022). It is not for cars, but shows that small Armenian customs utility apps exist — [App Store: ArmTax](https://apps.apple.com/ye/app/armtax/id1629215389?l=ar)
- Russian calculators (drom.ru, ucsol.ru) explicitly **do not** handle imports from Armenia or other EAEU states, which work under a different regime — [ucsol.ru](https://ucsol.ru/rastamozhka/avto/iz-armenii); [drom.ru calculator](https://www.drom.ru/world/calculator/)

### Inferences
- The SRC calculator is a free baseline for customs. A paid product cannot charge for "customs math" alone. Value must come from the **full landed cost** (bid, auction buyer fee by tier, US towing by yard, ocean freight to Poti, Poti port, Georgia transit to the Armenian border, broker fee, customs, registration, expected repair), combined with history and fair price.
- Broker calculators are lead magnets with a conflict of interest: they include the broker's own fees and may not compare against rivals. A neutral comparison of brokers ("what each broker would charge for this lot") is a possible differentiator.
- I could not reach a separate SRC "individual" calculator UI beyond the ExIm page; hartak.am links to calculators but the URLs were not visible.

### Gaps
- I did not verify current 2026 duty rates. Rates for third-country imports and the EAEU unified rate for individuals (since 2020, per [news.am](https://news.am/hy/news/580035)) need to be checked from SRC primary sources.
- Whether auto.am or list.am (the main Armenian classifieds) offer any calculator or VIN-history integration: no search result covered their features.
- Whether any Armenian Telegram bot offers a landed-cost calculator: none found. Telegram directories (tgstat) were not searchable through these tools.

---

## 2. Armenian import brokers and dealers: online tools, VIN offerings, fees

### Takeaway
The Armenian import market is served by many small brokers. Copart has an official reseller and a Yerevan lounge (Caucasus Auto Import), and several self-described "licensed" US-auction brokers have sites in EN/HY/RU. Fees are a small fixed broker/service fee plus pass-through costs. VIN history checking is bundled as a free pre-bid service, not sold separately. None that I found sells standalone history reports or a neutral fair-price comparison.

### Cited Findings
- **Caucasus Auto Import (CAI):** Copart's Certified Reseller in Armenia. It operates the Copart lounge in Yerevan (help with choosing a vehicle, bidding, paying, shipping, customs) — [Copart Armenia lounge](https://www.copart.com/content/us/en/lounges/armenia-yerevan) (page did not render in fetch; content from search snippet). CAI's buyer terms PDF (dated 2018) puts customs procedures and import fees on the buyer — [CaucasusTAC.pdf](https://www.copart.com/content/website/data/graphics/copart/reseller/CaucasusTAC.pdf)
- **USA Motors** (Yerevan, Armenakyan 36): claims to be a licensed broker for Copart, IAA and Manheim with more than 10 years of experience. Its about page lists a **broker fee of 75 and a service fee of 300** (currency not stated, likely USD **[unverified]**). It takes a deposit of 15% of the auction price (minimum 500,000 AMD, refundable until purchase). It checks CARFAX/AutoCheck before bidding at no listed price, ships in containers, handles customs clearance, and offers "export to Russia at the current EEU tariff" — [usamotors.am](https://usamotors.am/en); [usamotors.am/about](https://usamotors.am/en/about-us)
- **America Motors** (Artem Mikoyan St, Yerevan): claims to be a licensed buyer for Copart, IAAI and Manheim with "low buyer fees" (no figures). It also sources from Europe, UAE and China. It offers parts, repair, export, and a **"VIN history cleaning"** service. It takes card, PayPal and crypto payments. Its quoted transit times are US/Canada 3–6 months, China/UAE under 30 days, Europe 10–14 days — [americamotors.am](https://americamotors.am/)
- Other Yerevan players found in directories: **CM Shipping** (Copart/IAAI/Manheim; offices in Yerevan and Vanadzor) — [Spyur](https://www.spyur.am/en/companies/cm-shipping-automobile-import-company/45312/); **GoodAuto** (Copart and IAAI search help) — [turn.am](https://turn.am/en/business/goodauto-1/detail); **Full Holding** (lists "COPART MOTORS" representation, founded 2022, up to 15 staff) — [Spyur](https://www.spyur.am/en/companies/full-holding/50844/); **Armdealer Online Car Auction** — [Spyur](https://www.spyur.am/en/companies/armdealer-online-car-auction/7377/); a list.am ad for buying cars from the US and Dubai — [list.am item](https://www.list.am/en/item/19545621)
- Japan-focused Yerevan importers sell through Japanesecartrade storefronts: **Auto Import AM**, **Ars Dream Cars** — [japanesecartrade.com/autoimportam](https://www.japanesecartrade.com/autoimportam/); [arsdreamcars](https://www.japanesecartrade.com/arsdreamcars/about-us.html)
- Copart says that when you buy through a broker you are buying from the broker, not Copart. Unlicensed international buyers need a broker for many vehicle categories — [Copart international buyers](https://www.copart.com/content/us/en/landing-page/international-buyers)
- Foreign forwarders target Armenia with calculators: **CarFast Express** has an Armenia page with a shipping calculator (lot/VIN, auction, destination, insurance) and a page of auction history for cars bid from Armenia — [carfast.express Armenia](https://carfast.express/en/worldwide-shipping-armenia); [carfast bid_country-am](https://carfast.express/ua/history/auction/bid_country-am). **Stat.vin** has an "auto from USA" landed-cost calculator that works before the first bid — [stat.vin/ru/auto-from-usa](https://stat.vin/ru/auto-from-usa)

### Inferences
- The "VIN history cleaning" offer (America Motors) and the market in paid removal of auction photos point to a **trust problem**: sellers in Armenia actively hide salvage and auction history. That supports demand from local second-hand buyers for a "was this car a US auction wreck?" check.
- Brokers give history checks away to win the deal. A standalone paid report therefore sells best to (a) buyers of already-imported cars on auto.am, list.am and Facebook, and (b) DIY buyers comparing brokers, not to people already working with a broker.
- Brokers are also potential **B2B customers or partners** (white-label calculator, affiliate per lead).

### Gaps
- CAI's actual fee schedule, and whether it has an online calculator: not found.
- I have not verified the "licensed" claims of USA Motors or America Motors. Copart lists brokers at copart.com/viewbroker, but I did not see the Armenian list.
- Korea (Encar) to Armenia importers: none found by name. Korean car exports to Armenia were $63.2M in 2023 (the top Korean export to Armenia) — [OEC](https://oec.world/profile/bilateral-country/kor/partner/arm) (via snippet). UAE and China channels are mentioned only by America Motors.

---

## 3. VIN check services used in Armenia, with prices

### Takeaway
No Armenia-specific, Armenian-language VIN history product was found. Buyers rely on (a) free salvage-auction archives (Bidfax, Stat.vin, AutoBidCar, Poctra, and the pay-per-report bid.cars), (b) US reports (Carfax at about $45–50, AutoCheck at about $25–30), often resold cheaply through gray resellers or Telegram bots, and (c) carVertical / bidcar.eu, international services with an "Armenia" landing page but no local data. Nothing combines auction photos, title brand, mileage and **Armenian/EAEU-side history** (registrations, customs clearance, local accidents).

### Cited Findings
- **Carfax:** $49.99 for a single report (checked Nov 26, 2026). Packs are 2 for $69.99 and 4 for $119.99. The earlier price was $44.99 — [CarWhere: Carfax cost](https://www.carwhere.com/guides/carfax-report-cost); [carmechan](https://carmechan.com/buying-guide/how-much-is-a-carfax-report/) (CarWhere is a competitor). Many "$5.99 Carfax" reseller promotions exist (gray market, unreliable) — [indiehackers posts](https://www.indiehackers.com/post/cheap-carfax-report-for-5-99-the-smartest-vin-lookup-in-2026-uBRSJ1Km7kHwS3LMuG7a)
- **AutoCheck:** about $29.99 per report (Nov 2026); another source says $24.99 — [CarWhere: cheaper than Carfax](https://www.carwhere.com/guides/cheaper-than-carfax)
- **Copart Market Guide Report:** $10 per report (VIN decode, NADA values, comparables) — via [carcheckervin bid.cars review](https://www.carcheckervin.com/bid-cars-review) **[secondary]**
- **Bidfax (bidfax.info):** a free archive of Copart/IAAI lots (sale date, final bid, damage, odometer, title type, photos). It blocked bots in Nov 2026 and has no published removal process — [CarWhere: what is Bidfax](https://www.carwhere.com/guides/what-is-bidfax)
- **Stat.vin:** free VIN search of Copart/IAAI history; registration needed to see final prices. It sells a "1 Vin Report" pack product and is also a bidding service. Its FAQ shows conflicting service fees ($450 vs $500) — [CarWhere: stat.vin alternative](https://www.carwhere.com/stat-vin-alternative); [carcheckervin stat.vin review](https://www.carcheckervin.com/stat-vin-review)
- **bid.cars:** free preview, then $14.99 per report or $9 each in a 10-pack — [carcheckervin](https://www.carcheckervin.com/bid-cars-review) **[competitor source, unverified]**
- **AutoAstat:** Copart/IAAI auction statistics, price trends, photo archive, and weekly scam warnings. Price unknown — [carcheckervin autoastat review](https://www.carcheckervin.com/autoastat-review) **[unverified]**
- **AutoBidCar:** free; offers a Telegram "Remove Bot" for history removal — [CarWhere](https://www.carwhere.com/guides/what-is-bidfax)
- **Poctra:** a US and EU salvage archive that keeps photos after the sale. Some firms sell removal of Poctra history for a fee — [carcheckervin poctra](https://www.carcheckervin.com/poctra-auction-history)
- **CarWhere:** free preview, then $12.99 per report — [CarWhere](https://www.carwhere.com/guides/what-is-bidfax)
- **carVertical:** more than 1 billion records, reports in about 40 seconds, covering damage, theft, odometer and specs. In some regions you can prepay a plan and use it within 6 months. Trusted by "6M+ people in 37 countries". **No Armenian page:** carvertical.com/am returned 404 — [carVertical value blog](https://www.carvertical.com/en/blog/how-to-check-a-used-vehicles-value-by-vin); 404 observed directly.
- **bidcar.eu** has an "Armenia VIN check" landing page with QR-code authenticity, but no AMD price shown — [bidcar.eu Armenia](https://bidcar.eu/en/vin/report/armenia)
- Reference points for regional informal pricing: an Azerbaijani seller advertises Carfax reports for **3.99 AZN (about $2.35)**, and Russian Telegram VIN bots charge about **60 RUB** — search snippets for [LinkedIn AZ post](https://az.linkedin.com/in/ismayil-suleymanov) **[unverified]**

### Inferences
- Willingness to pay is anchored by gray-market Carfax resale (about $2–6) and free auction archives. A new product cannot charge Carfax-level prices ($50) for US data alone. The paid value must be the **combination**: auction photos with damage interpretation, title brand, odometer, landed cost, local market fair price, and Armenian-language explanation. That plausibly supports about $5–15 per report, an inference that needs testing.
- Free archives are fragile: Bidfax is behind bot walls and history can be paid away. A product that caches and keeps auction history (where legally permissible) gains a moat, but this carries **licensing/legal risk**: the Copart/IAAI data licensing of these archives is undocumented ([CarWhere](https://www.carwhere.com/guides/what-is-bidfax) explicitly did not address it).

### Gaps
- No Armenian-specific Telegram VIN bot was found, though they likely exist. Telegram directories should be checked manually (e.g., tgstat search "VIN Armenia", "Carfax Հայաստան").
- I could not reach bidfax's or autoastat's own pricing pages.
- carVertical's actual coverage of Armenian-registered cars: none apparent.

---

## 4. Georgia (Poti / Rustavi): calculators, VIN services, auction access

### Takeaway
Georgia is the regional hub. US cars land at Poti and are sold at the Rustavi "Autopapa" market, and myauto.ge (the main classifieds) has **built-in VIN history and per-listing customs estimates**. That is the closest local analogue to the proposed product, embedded in a marketplace. Shipping calculators from US forwarders are abundant.

### Cited Findings
- **myauto.ge** app: its VIN check gives "odometer readings, accidents, photos, manufacturer recalls, vehicle defects, technical data, theft records". Price not stated — [App Store myauto.ge](https://apps.apple.com/app/id1527978614)
- Listings that originate from MyAuto.ge show a **customs breakdown** (excise, import duty, processing fee) as a "preliminary estimate", with prices quoted "up to Poti incl. container and insurance" — [autobridge.ge listing example](https://autobridge.ge/en/listings/volkswagen-jetta-2014-3dc435ce)
- **Autopapa (Rustavi)** resells thousands of Copart/IAAI vehicles, most with US salvage titles. Listings include VINs and loading photos — [CarWhere: import from USA to Georgia](https://www.carwhere.com/import-car-from-usa/georgia) (vendor source)
- Shipping USA to Poti costs about $1,000–2,500 per car. West Coast Shipping's container-share examples are $737.50 from Florida and $800 from New Jersey. Port handling, storage, broker fees, duty and VAT are excluded from shipping quotes. There are 7 days of free storage at Poti — [wcshipping Georgia](https://www.wcshipping.com/georgia); [auto4export shipping calculator](https://www.auto4export.com/car-shipping/to-georgia)
- Georgia duty: sources conflict (5% of CIF vs an engine-size/age-based excise). The official authority is the Revenue Service (rs.ge) calculator — [Guazi Georgia import guide](https://en.guazi.com/blog/insight/georgia-used-car-import-guide.html); [wcshipping taxes](https://www.wcshipping.com/blog/georgia-car-import-taxes-duties)
- **AuctionGate** (Georgian-linked logistics CRM; it has a Georgian-language site) sells a CRM with a "Delivery Calculator" site page to car-import companies, a **B2B SaaS for brokers** — [AuctionGate helpdesk](https://helpdesk.auctiongate.io/post/site-page-delivery-calculator); [auctiongate.io/ka](https://auctiongate.io/ka/news/post/how-to-calculate-the-auction-fee-when-buying-cars-on-copart)
- automoby.ge offers an "import from USA" service — [automoby.ge](https://www.automoby.ge/en/services/import-from-usa)

### Inferences
- The myauto.ge model (history plus customs estimate on every listing) proves the feature set works in a Caucasus market. Armenia's classifieds (auto.am, list.am) appear **not** to have it (unconfirmed), which is the gap.
- AuctionGate shows a B2B white-label route: broker sites in Armenia could license the calculator.
- Most Armenian imports transit Poti. An Armenian landed-cost tool must model Poti port fees, Georgian transit (Upper Lars is not relevant; Bagratashen/Gogavan border), and Gyumri clearance.

### Gaps
- myauto.ge VIN report price, and its data provider: unknown.
- Fee schedules of Georgian broker platforms: not found.
- A Georgian rule on car age (the "6-year rule" update, 2026) was referenced in a wcshipping headline — [wcshipping](https://www.wcshipping.com/blog/georgias-6-year-car-import-rule-what-changed-in-poti-2026-update?hs_amp=true) — **not read**.

---

## 5. Russia / Kazakhstan / Belarus: calculators and history services (feature and monetization standards)

### Takeaway
In Russia and Kazakhstan, VIN history is a **mature, paid, marketplace-embedded** product (Avtoteka from Avito, Autocode, auto.ru reports, Kolesa.kz "История авто"). Since **Jan 1, 2026**, Russian state registry data is no longer free, and aggregators resell it. Russia's customs calculators (drom.ru, calcus-type sites, tochka.com) are free lead magnets, and drom.ru has dedicated "from China" calculators. On the policy side, Russia's **April 1, 2026 utilization-fee change** reduces the Armenia-to-Russia re-export arbitrage for cars over 160 hp. This matters for Armenian demand.

### Cited Findings
- From Jan 1, 2026, free access to Russian state vehicle-registry data ended. Auto.ru, Drom and Avtoteka buy data from the state and resell it. Gosuslugi's EGRTS extract covers only ownership, restrictions and theft (no accidents or mileage) — [harant.ru blog, Jun 2026](https://harant.ru/blog/grazhdanskoe-pravo/kak-probit-avtomobil-pered-pokupkoj-servisy-proverki-epts-v-2026-godu/)
- **Avtoteka**: AI added to reports in Feb 2025 — [e1.ru](https://www.e1.ru/text/auto/2025/02/26/75157154/). There was a 30% promo on the first report (Aug 2026) — [kp.ru promo](https://www.kp.ru/promokod/autoteka/). Exact 2026 price not found.
- From Aug 2026, Russian buyers can see **body-repair history from Kazakhstan and Belarus**, a cross-EAEU data exchange — [tks.ru, Aug 27 2026](https://www.tks.ru/autonews/2026/08/27/0003/pokupatelyam-avto-v-rossii-pokazhut-istoriyu-kuzovnogo-remonta-v-kazahstane-i-belarusi/)
- **Autocode** (Avtokod) has an app, and auto.ru dealers get Autocode-backed checks capped by contract — [auto.ru Оценка support](https://auto.ru/support/autoru-business/ru/car-check/assessment.html); [App Store Автокод](https://apps.apple.com/us/app/%D0%B0%D0%B2%D1%82%D0%BE%D0%BA%D0%BE%D0%B4-%D0%BF%D1%80%D0%BE%D0%B2%D0%B5%D1%80%D0%BA%D0%B0-%D0%B0%D0%B2%D1%82%D0%BE/id1200434407?uo=4)
- **Kolesa.kz "История авто"**: a paid report in the app and on the web. It includes accident history with a damage diagram and the car's past listings on Kolesa. Sources are the MVD, the State Credit Bureau, the Prosecutor General and the Ministry of Transport. One article cites a price of "500" (currency unclear, likely KZT) **[unverified]** — [kolesa.kz promo](https://kolesa.kz/promo/car-history/); [informburo.kz](https://informburo.kz/novosti/proverka-istorii-avtomobilei-teper-dostupna-kazaxstancam-onlain)
- **KMLZ** (Kazakhstan): a new car-history check service launched in 2025 ("check in 2 minutes") — [kursiv.media Mar 2025](https://kz.kursiv.media/2025-03-05/kmlz-istoriya-avto/); [kursiv Jul 2025](https://kz.kursiv.media/2025-07-28/kmlz-v-kazahstane-poyavilsya-novyj-servis-po-proverka-avto-za-2-minuty/amp/)
- Customs calculators: drom.ru (world and China), tochka.com, ucsol.ru, and bank.kz (Kazakhstan) — [drom.ru/world/calculator/china](https://www.drom.ru/world/calculator/china/); [tochka.com](https://tochka.com/foreignpayments/customs-calculator/); [bank.kz](https://bank.kz/kalkulyator-rastamozhki-avtomobilya/)
- **Russian rule change (Apr 1, 2026):** a unified utilization-fee formula for cars brought in through the EAEU that accounts for taxes paid in the first EAEU import country. It applies to individuals too. The 3,400 RUB preferential fee remains for cars up to 160 hp. auto.ru estimates price increases of up to 40% for cars routed through Kyrgyzstan or Armenia with minimal payments. The Russian customs service (FTS) is issuing back-assessments on earlier EAEU imports — [zr.ru](https://www.zr.ru/content/news/978622-vvoz-avto-cherez-eaehs-v-2026-go/); [auto.ru mag](https://auto.ru/mag/article/novye-izmeneniya-utilsbora-v-aprele-edinye-tarify-dlya-inomarok-iz-eaes/); [tks.ru column, Jun 2026](https://www.tks.ru/columns/bernev/2026/06/29/0001/); [rg.ru](https://rg.ru/2026/03/25/vziatsia-za-rubl.html)
- Parallel imports of new cars into Russia overtook official deliveries (Mar 2026) — [Moscow Times](https://www.themoscowtimes.com/2026/03/06/parallel-imports-overtake-official-foreign-car-deliveries-to-russia-data-a92139/pdf) (snippet)
- The EEC increased Armenia's **duty-free EV import quota** (5,000 additional EVs in 2026) — [tks.ru, Aug 2026](https://www.tks.ru/autonews/2026/08/07/0013/eek-uvelichila-kvotu-armenii-na-besposhlinnyij-vvoz-elektromobilej/)

### Inferences
- The regional standard is: free calculator plus a paid per-VIN report (single reports roughly in the hundreds of RUB, with packs and subscriptions for dealers), with reports embedded in the dominant classifieds. Armenia lacks a local equivalent.
- The Apr 2026 Russian change likely shrinks Armenia's re-export broker business for powerful cars. Re-export buyers are a less reliable segment. **Armenian domestic buyers** and EVs (quota-driven) are more stable. An EV-specific landed-cost and battery-history angle could matter.
- The EAEU cross-border history exchange (KZ/BY data visible in RU) suggests regional data APIs may eventually include Armenia. That could be a future data source or a threat.

### Gaps
- Exact Avtoteka and Autocode 2026 prices: not found.
- Belarus and Kyrgyzstan specific services: not researched (low budget).
- Whether any Russian service covers Armenian-registered vehicles: not found.

---

## 6. Ukraine: the state of the art for US-auction import tools

### Takeaway
Ukraine is the most developed market for "auto from USA turnkey" (авто з США під ключ). Broker platforms (PLC Group, CarFast Express, Stat.vin and many others) offer lot/VIN-based landed-cost calculators, auction archives and full-service buying. The bidfax/stat.vin archive ecosystem also originates here. These are the feature benchmarks for an Armenian product.

### Cited Findings
- Ukrainian calculators compute cost by port, car type and engine volume. CarFast's calculator takes lot number or VIN, auction, destination and insurance. PLC offers a separate customs calculator — [factor.ua](https://i.factor.ua/ukr/promo/rozrakhunok-vartosti-avto-z-usa.html)
- Standard budget blocks are: (1) bid plus Copart/IAAI fee, (2) logistics (US inland, ocean freight container vs Ro-Ro, port fees), (3) customs, (4) domestic delivery — [karpaty.net.ua](https://karpaty.net.ua/yak-pravylno-splanuvaty-byudzhet-na-pokupku-avto-z-ameryky-rozrahunok-vartosti-avto-z-ssha-pryhovani-vytraty-ta-kalkulyacziya/)
- Ukraine's 2026 customs rules: 10% duty for combustion cars, plus excise by volume and age, plus 20% VAT. EVs pay 0 duty, €1 per kWh excise, and 20% VAT from Jan 1, 2026 — [engage.org.ua](https://engage.org.ua/kakoe-avto-vygodno-prignat-iz-ssha-razbor-s-raschetom-na-2026-god/)
- A worked PLC Group example (BMW X5 2015, damaged): $4,500 bid, 7% auction fee, $2,000 freight to Hamburg — [factor.academy](https://factor.academy/blog/?p=51341)
- Stat.vin has a landed-cost calculator before bidding and quotes 45–60 days delivery to Ukraine — [stat.vin](https://stat.vin/ru/auto-from-usa)
- Copart's own fees are a percentage of the final price and differ for licensed dealers and unlicensed consumers. Many third-party Copart fee calculators exist and warn that they exclude storage, late fees and broker fees — [Copart fees blog](https://copart.com/content/us/en/blog/how-auction-fees-work-at-copart); [help.copart.com member fees](https://help.copart.com/22724/kb/article/120718)
- A public document leaking shared Copart/IAAI/Manheim logins circulates (seen in search results; not reproduced), evidence of a gray market in auction access.

### Inferences
- Feature benchmark: enter a lot number or VIN, and the tool fetches lot data (photos, damage, current bid, yard location) and computes the full landed cost with yard-specific towing and port routing. Armenian brokers already approximate this, but only for their own service.
- Ukraine's experience shows monetization comes mostly from **brokerage** (buying service fees) rather than from calculator subscriptions. A solo engineer without broker licensing would monetize through reports and affiliate/lead fees to brokers.

### Gaps
- Specific bidfax origin and ownership, and the legal status of archives in Ukraine: not verified.
- Subscription pricing of Ukrainian broker tools: not found.

---

## 7. Azerbaijan

### Takeaway
Thin evidence. Only an informal Carfax resale price was found.

### Cited Findings
- A Carfax report is advertised for 3.99 AZN by an individual project announced on LinkedIn — [LinkedIn snippet](https://az.linkedin.com/in/ismayil-suleymanov) **[unverified]**

### Gaps
- Azerbaijani marketplaces (turbo.az) VIN/history features: not researched.

---

## 8. Market context and gaps a new entrant could exploit

### Takeaway
Armenia imports tens of thousands of cars a year, and US auction salvage is a significant share. Trust is low: history removal is sold openly and salvage titles are common. The existing tools are fragmented: official customs-only, broker-biased calculators, foreign free archives, expensive or gray Carfax resale. **None combines landed cost, auction history and photos, and an Armenian market fair price in Armenian.**

### Cited Findings
- About 46,000 passenger cars were imported into Armenia in 2022 and about 84,000 in 2023, partly for re-export to other EAEU states — [news.am](https://news.am/en/news/801767) (via search snippet)
- Armenian US-car imports grew from $2.8M (Jan 2022) to $29.5M (Jan 2023), and $34M in Apr 2023. Most were salvage-auction cars shipped through Poti and cleared in Armenia — [Courthouse News / AFP](https://www.courthousenews.com/armenia-funnels-us-cars-to-russia-in-sanctions-evasion/); [panorama.am (FT)](https://www.panorama.am/en/news/2023/07/19/FT-Armenia-Russia-car-exports/2868406)
- US and EU sanctions scrutiny: Armenia named as a route for prohibited goods into Russia, and EU sanctions list Armenian entities — [Courthouse News](https://www.courthousenews.com/armenia-funnels-us-cars-to-russia-in-sanctions-evasion/). Armenian dealers complained about a ban on re-exporting European cars to Russia — [caliber.az](https://caliber.az/en/post/armenian-car-dealers-complain-about-ban-on-re-export-of-european-cars-to-russia)
- Since Jan 1, 2020, EAEU unified duty rates for individuals made US-sourced imports to Armenia drop sharply at that time — [news.am (hy)](https://news.am/hy/news/580035)
- CARFAX Europe warns that salvaged US imports are repaired and resold, and that concealing a salvage title is fraud — [carfax.eu](https://www.carfax.eu/blog/salvaged-us-imports)
- "VIN history cleaning" is sold by an Armenian broker, and auction-photo removal is sold regionally — [americamotors.am](https://americamotors.am/); [carcheckervin poctra](https://www.carcheckervin.com/poctra-auction-history)

### Inferences (gaps to exploit)
1. **Armenian-language UX:** every competitor is in English, Russian or Ukrainian. Only the brokers' sites have HY. No neutral HY report product exists.
2. **Up-to-date Armenian and EAEU rules in the full chain:** SRC covers customs only. Brokers cover their own route. Nobody models Poti, Georgian transit, Gyumri parking, registration, and the 1-car-per-year EAEU VAT exemption together. Re-export to Russia also changed (Apr 2026 utilization fee), so stale broker calculators are likely.
3. **Combined report:** auction photos and damage, title brand, odometer, landed cost, repair estimate and an Armenian fair price (from auto.am/list.am listings) in one paid report. The Kolesa.kz and myauto.ge model, minus the marketplace.
4. **Buyer of an already-imported car:** the largest underserved B2C use is "I'm buying this car on list.am, was it a US wreck?" History removal services make this more valuable, and they also threaten data availability.
5. **Neutral broker comparison** and broker fee transparency (USA Motors $75 + $300, others unpublished), plus a lead-gen/affiliate revenue path.
6. **Price anchors to beat:** free archives (Bidfax, Stat.vin), $9–15 archive reports (bid.cars), $25–50 US reports, and gray resale at about $2–6. A $5–15 combined report in AMD with local payment (Idram, Telcell, ArCa cards) is plausible but untested.

### Gaps
- No direct evidence of Armenian consumers' willingness to pay or of search volume for "VIN check" in Armenian.
- 2024–2026 Armenian import volumes and the share of US salvage: not found in this pass.
- Legal and licensing risk of reselling Copart/IAAI photos and data: undocumented in the sources. It needs separate research (Copart/IAAI data licensing, NMVTIS-approved provider APIs).
