# Landed cost of importing a used passenger car into Armenia (2025–2026), for a calculator spec

Research date: 17 December 2026. About 20 searches and fetches. The State Revenue Committee (SRC) calculator pages and the full EAEU tariff PDFs did not render through the fetch tool, so some EAEU tables below are cross-checked against secondary sources and marked as such.

## 1. Customs duty on passenger cars (HS 8703): who pays what

### Takeaway
Since 1 January 2020 Armenia applies full EAEU rates to cars from outside the EAEU, under two different regimes:
- **Individuals importing for personal use** pay the EAEU **unified customs payment** (միագումար մաքսային վճար, ЕТС). It replaces both duty and VAT. For cars up to 3 years old it depends on value and engine size; for older cars it depends on engine size only.
- **Legal entities** pay the **Common Customs Tariff (CCT) duty**, then **20% VAT** on (customs value + duty), then an **age-based environmental tax**.

Electric cars have their own regime (duty-free quota and VAT exemption, covered below).

### Cited findings

**The 2020 switch**
- The SRC announced that rates for non-EAEU cars change from 1 January 2020. For legal entities, duty is set by the EAEU commodity code, using customs value, age and engine displacement, with rates from EEC Council Decision No. 54 of 16 July 2012 — [Hetq, 23 Sep 2019](https://hetq.am/hy/article/107695)
- Hetq's worked examples (customs value €7,800, 2,500 cc):
  - Up to 3 years: duty 15% = €1,170; VAT 20% = €1,794; no environmental tax; total €2,964.
  - 6 years: duty is the higher of 20% (€1,560) and 2,500 cc × €0.44 (€1,100), so €1,560; VAT €1,872; environmental tax 2% = €156; total €3,588.
  - 8 years: duty 2,500 cc × €2.2 = €5,500; VAT €2,660; environmental tax €156; total €8,316 — [Hetq](https://hetq.am/hy/article/107695)
- **Timing rule:** the rates in force on the date the **goods declaration** is registered apply, not the date the car arrives. A car that arrived on 30 Dec 2019 but was declared on 1 Jan 2020 paid the new rates — [Hetq](https://hetq.am/hy/article/107695)
- Before 2020, Armenia used its accession-period rates. Arminfo/Finport cites "10%" and also "the current 32%" for the same period (conflicting). It said the new regime would make clearance of non-EAEU cars at least 4–5 times more expensive and would rely on age and engine size rather than invoice value — [Finport/Arminfo, 12 Mar 2019](https://finport.am/full_news.php?id=37632&lang=2)

**Individuals: unified customs payment**
- The SRC explainer says the unified payment for cars up to 3 years depends on value and engine volume, and for cars over 3 years only on engine volume. It is set in EUR and converted to AMD at the rate on the day of customs registration — [Radar.am, 10 Dec 2023](https://radar.am/hy/news/finance-2604317265/)
- **How age is counted:**
  - For the unified payment: from the production date (day/month/year) to the customs registration date.
  - For the environmental tax: from production year to registration year.
  - If only the year is known, the production date is taken as 1 July. If year and month are known, the 15th of that month — [Radar.am](https://radar.am/hy/news/finance-2604317265/)
- **Unified payment table** (EAEU Decision 107, Annex 5). The table below is from a Russian broker's 2026 page. It matches the Armenian figures cited by Finport (54% / €2.5, 48% / €3.5, €5 and €5.7 per cc) and a calculator using €4.8/cc for a 2,000 cc car — [Amgamma 2026](https://amgamma.ru/knowledge-base/blog/skolko-stoit-rastamozhka-avto-2026); [Finport](https://finport.am/full_news.php?id=37632&lang=2); [HandyTool](https://www.handytool.io/en/tool/us-to-armenia-car-import-calculator)

  | Age | Band | Rate |
  |---|---|---|
  | ≤3 yrs | customs value ≤ €8,500 | 54%, min €2.5/cc |
  | ≤3 yrs | €8,500–16,700 | 48%, min €3.5/cc |
  | ≤3 yrs | €16,700–42,300 | 48%, min €5.5/cc |
  | ≤3 yrs | €42,300–84,500 | 48%, min €7.5/cc |
  | ≤3 yrs | €84,500–169,000 | 48%, min €15/cc |
  | ≤3 yrs | > €169,000 | 48%, min €20/cc |
  | 3–5 yrs | ≤1000 / 1001–1500 / 1501–1800 / 1801–2300 / 2301–3000 / >3000 cc | €1.5 / 1.7 / 2.5 / 2.7 / 3.0 / 3.6 per cc |
  | >5 yrs | same engine bands | €3.0 / 3.2 / 3.5 / 4.8 / 5.0 / 5.7 per cc |

**Legal entities: CCT duty**
- Confirmed points:
  - Up to 3 years: 15% of customs value.
  - Over 3 years: 20% but not less than cc × €0.44 (shown for a 6-year car, 2,500 cc).
  - 8 years: cc × €2.2 (2,500 cc).
  - VAT = 20% × (customs value + duty) — [Hetq](https://hetq.am/hy/article/107695)
- Several 2026 aggregator sites also cite about 15% for company imports — [carawon](https://carawon.com/en/import-to-armenia); [LandedCar](https://landedcar.com/landed/en/am)
- **NOT VERIFIED from a primary source this session:** the full CCT per-cc minimums by engine band. From my background knowledge of the EAEU CCT (heading 8703):
  - 3–7 years: 20%, but not less than €0.36 / 0.40 / 0.36 / 0.44 / 0.44 / 0.80 per cc for ≤1000 / 1000–1500 / 1500–1800 / 1800–2300 / 2300–3000 / >3000 cc.
  - Over 7 years: €1.4 / 1.5 / 1.6 / 2.2 / 2.2 / 3.2 per cc.
  - Only the 0.44 and 2.2 figures are confirmed by Hetq. Load the rest from the EEC tariff (eec.eaeunion.org, ЕТТ ЕАЭС, group 87) before coding.

**Conflicting or unreliable figures**
- One 2025 guide cites a 32% duty for Armenia. It conflicts with every other source and looks outdated — [Jinyu Autos](https://jinyuautos.com/vehicle-import-policy/armenia-used-car-import-2025-tax-calculation-customs-compliance-guide/)
- One aggregator lists an "environmental payment $60" and a "road tax $150–250 by displacement" for Armenia. I found no Armenian legal basis for a displacement-based "road tax" at import. Treat it as unreliable — [carawon](https://carawon.com/en/import-to-armenia)

### Inferences
- **The calculator needs two engines:** "Individual (ЕТС)" and "Legal entity (CCT + VAT + environmental tax)". For cars over 5–7 years the gap between them is large.
  - Hetq's 8-year example: €8,316 for a legal entity.
  - The same car under the individual unified payment would be 2,500 × €5.0 = €12,500, plus environmental tax.
  - So for older cars the legal-entity route is much cheaper on paper. This probably explains why importers and dealers clear older cars through companies. Inferred, not sourced.
- **Age bands need exact dates, not model year.** A car can cross the 3- or 5-year boundary between purchase and declaration. The calculator should warn when the declaration date lands near a band edge.
- **Engine volume must be exact cc**, not "2.5L". The 2018 Camry 2.5 is about 2,487 cc (background knowledge). That stays in the 2301–3000 band, but band edges such as 1,798 vs 1,801 cc matter.

### Gaps
- The full CCT per-cc schedule for legal entities was not fetched from a primary source.
- Whether hybrids (HS 8703 40/60) carry different CCT lines in 2026 was not verified.
- Whether Armenia limits how often an individual may use the unified payment (to separate personal use from commercial imports) was not found.
- The SRC online calculator (mentioned as planned in a 2017–18 Armenpress item) could not be loaded.

## 2. Excise, VAT, environmental tax, fees, registration, insurance, annual taxes

### Takeaway
- **VAT:** 20% of (customs value + duty) for legal entities. For individuals it is already inside the unified payment.
- **Environmental tax at import** (Tax Code Art. 171), on customs value:
  - 5 years or less: 0%
  - Over 5 up to 10 years: 2%
  - Over 10 up to 15 years: 10%
  - Over 15 years: 20%
- **Excise:** I found no current excise on ordinary passenger cars. A 2014 source shows only a 20% excise on "luxury" cars being lifted.
- **Annual costs after import:** an environmental tax per horsepower (Art. 168), plus property tax (not verified this session).

### Cited findings
- **Art. 171 table** (HS 8702–8705, except 8702 90 90): over 5 up to 10 years 2.0%; over 10 up to 15 years 10.0%; over 15 years 20.0%. Base is customs value (Art. 165(5)(1)(a)). For non-EAEU imports it is payable before or at registration of the customs declaration (Art. 181(3)) — [taxinfo.am](https://taxinfo.am/?page_id=1358)
- The SRC explainer (Dec 2023) confirms the environmental tax applies only above 5 years and depends on age and value — [Radar.am](https://radar.am/hy/news/finance-2604317265/)
- A search snippet of a legislative draft gives the same 2% (6–10 years) and 10% (10–15 years) bands, with a worked example: a 12-year car worth AMD 2 million pays AMD 200,000 — [e-draft.am](https://www.e-draft.am/en/projects/6135/justification) (snippet only)
- **History:** in 2019 the rate was a flat 2% above 5 years — [Hetq](https://hetq.am/hy/article/107695)
- **Date of the change: unverified.** A 2023 initiative said the environmental tax rates on imported vehicles would change from 1 July 2024 — [search summary of armenpress/arka results](https://armenpress.am/en/article/1050742). The tiered 2/10/20% schedule most likely dates from that reform.
- **Excise:** the government exempted luxury cars (customs value above AMD 25 million, or up to 2 years old with engine over 4,500 cc) from a 20% excise — [armenian-lawyer.com, updated 2014](https://armenian-lawyer.com/pt/taxation/elimination-excise-tax-imported-cars/). No 2025–26 source mentions excise on cars.
- **Annual environmental tax on registered cars** (Art. 168(1)(2)), in AMD per hp:

  | hp | ≤50 | 51–80 | 81–100 | 101–150 | 151–200 | 201–250 | 251–300 | 301+ |
  |---|---|---|---|---|---|---|---|---|
  | AMD per hp | 5 | 10 | 15 | 20 | 25 | 30 | 35 | 50 |

  - For kW, multiply by 1.36.
  - Age reduction: 50% of the table rate in the release year and the two years after; then +10% of the table rate each year, up to 100% — [taxinfo.am](https://taxinfo.am/?page_id=1358)
  - The government decided to halve the environmental tax on registered vehicles after the new Tax Code raised the burden, and to link it to production year and engine power — [JAMnews](https://jam-news.net/ecological-tax-on-cars-to-be-reduced-in-armenia/)
- **Foreign-plated cars entering Armenia** pay environmental tax per entry: AMD 3,750 (passenger car, emissions within norms) or AMD 7,500 (above norms). Temporary admission is up to 1 year. Armenian residents bringing a foreign-plated car must secure duties in money (Government Decree 2060-N, 30 Nov 2023) — [SRC guide 2024](https://src.am/storage/menu_contents_266/tv_importation_of_vehicles_670fb8cfa42df.pdf)
- **Compulsory motor insurance (ԱՊՊԱ / CMTPL):** must be signed on entry by road. The fine for driving without it is AMD 100,000 — [SRC guide 2024](https://src.am/storage/menu_contents_266/tv_importation_of_vehicles_670fb8cfa42df.pdf)
- **State duty for registration:** reported to rise to AMD 7,000 for vehicles up to 3 t from 1 Sep 2026 — [CarMar calculator, search snippet](https://carmar.am/en/tools/vehicle-import-fee-calculator). The page did not render, so this is unverified.
- **Registration and plates** about $120 (one aggregator example). **Broker/clearance** about $450 (one aggregator example) — [carawon](https://carawon.com/en/import-to-armenia). Both are unverified.

### Inferences
- **Environmental tax is a cliff function of age.** A 2010 car (16 years) pays 20% of customs value, against 2% for a 2018 car. The calculator should show this jump clearly, because it heavily penalises very old, cheap cars.
- **The age basis differs by charge.** Environmental tax uses calendar years (registration year minus production year). The unified payment uses exact dates. A car can be ">5 years" for one and not the other.

### Gaps
- The exact effective date of the 2/10/20% environmental tax tiers was not confirmed from arlis.am.
- **Customs processing fee** (մաքսային վճար for declaration registration) in Armenia: not found.
- **Road Police (ՃՈ) registration fee, plate fee and technical inspection fees:** not verified.
- **ԱՊՊԱ premium:** not found. It is bonus-malus and hp-based; the calculator should take a quote via the insurers or the Armenian Motor Insurers' Bureau.
- **Annual property tax on vehicles** (hp-based, Tax Code property tax chapter) was not fetched. It is needed for the total-cost-of-ownership note.
- Whether a recycling fee (utilization fee) exists in Armenia: none found. I believe Armenia has none, but this is not confirmed.

## 3. Electric vehicles and hybrids

### Takeaway
- **Duty:** Armenia has an EAEU duty-free quota for EVs in 2026: 15,000 units, plus 5,000 added in August 2026. It covers EVs made after 31 Dec 2023.
- **VAT:** EVs are VAT-exempt until 31 Dec 2026. From 1 Feb 2026 this applies only to EVs made after 31 Dec 2023.
- **2027:** I found no 2027 extension of either as of this research. This is the single most important item for the calculator to track at year end.

### Cited findings
- The Eurasian Intergovernmental Council granted Armenia, Belarus and Kyrgyzstan a duty-free EV quota for 2026. Armenia's share is 15,000 units — [ARKA](https://www.arka.am/en/news/business/armenia-will-be-granted-duty-free-quota-for-import-of-15-000-electric-vehicles-in-2026-); [EEC](https://eec.eaeunion.org/hy/news/mezhpravsovet-predostavil-tarifnuyu-lgotu-na-vvoz-elektromobiley-v-armeniyu-belarus-i-kyrgyzstan-v-2/)
- The EEC added 5,000 units to Armenia's 2026 quota (report of 7 Aug 2026) — [TKS.ru](https://www.tks.ru/autonews/2026/08/07/0013/eek-uvelichila-kvotu-armenii-na-besposhlinnyij-vvoz-elektromobilej/). LandedCar's figure of 20,000 is consistent with 15,000 + 5,000 — [LandedCar](https://landedcar.com/landed/en/am)
- **How the quota works:** the quota procedure took effect on 22 Jan 2026. It applies to EVs manufactured after 31 Dec 2023, and unused allocations are redistributed — [Azat TV](https://azat.tv/electric-vehicles-import-regulation/)
- **VAT history:** in Dec 2025 parliament extended the EV VAT exemption by one year. It was originally due to expire on 1 Jan 2026.
  - 1–31 Jan 2026: any EV was exempt.
  - 1 Feb – 31 Dec 2026: only EVs manufactured after 31 Dec 2023 — [Armenpress](https://armenpress.am/en/article/1239152); [ARKA](https://arka.am/en/news/economy/electric-vehicles-imported-to-armenia-before-january-31-2026-will-be-exempt-from-vat-minister); [Armenpress Oct 2025](https://armenpress.am/en/article/1232286)
- **Unverified claim:** one aggregator says the duty exemption applies to permanent residents and EVs built 2024–2026 — [carawon](https://carawon.com/en/import-to-armenia)

### Inferences
- An EV's landed cost depends on three things: the production date (after 31 Dec 2023 or not), whether quota is still available, and the declaration date (before or after 31 Dec 2026). The calculator must model all three.
- An older or used EV (made 2023 or earlier) imported in Feb–Dec 2026 likely paid full VAT. Its duty would be the normal 8703 80 line. Its rate was not verified.

### Gaps
- No source found on whether the EV VAT exemption or a 2027 quota was extended beyond 31 Dec 2026.
- The duty rate for EVs outside the quota, and the hybrid treatment (8703 40/60 vs ICE lines) under the unified payment and the CCT, were not verified.

## 4. Customs value and exchange rate

### Takeaway
- **Customs value** is the transaction price plus transport and insurance to the EAEU border (the Armenian border for the Georgia route).
- The **EUR-denominated rates** convert to AMD at the rate on the declaration registration date.
- For individuals' cars over 3 years old, customs value hardly matters except for the environmental tax.

### Cited findings
- The unified payment is converted from EUR to AMD at the time of customs registration — [Radar.am](https://radar.am/hy/news/finance-2604317265/)
- Hetq's examples apply duty, VAT and environmental tax to customs value — [Hetq](https://hetq.am/hy/article/107695)
- An Armenpress item (around 2017–18) describes a customs-valuation approach for imported cars in use since 2017, and a planned online calculator — [Armenpress](https://armenpress.am/hy/article/924036) (date unclear)
- Aggregator worked example (company import, 2020 Camry 2.5L from the USA): FOB $13,000 + freight $1,300 + insurance $200 = CIF $14,500; duty 15% = $2,175; VAT $3,335 — [carawon](https://carawon.com/en/import-to-armenia)
  - This applies 15% to a 6-year-old car. Under the CCT a 6-year-old car should be 20% with a per-cc floor, so the example looks wrong.

### Inferences
- **Copart purchases:** the customs value should be bid + auction fees + US inland + ocean + Georgia transit to the Upper Lars or Bagratashen border. In practice SRC may apply its own value from price databases if the invoice looks low. That is especially likely for salvage cars, where the auction price reflects damage. This is unverified; see gaps.
- **Currency:** the calculator should use the Central Bank of Armenia (CBA) official AMD/EUR and AMD/USD rates for the expected declaration date.

### Gaps
- How SRC values salvage/damaged auction cars (accepting the Copart invoice vs a reference price), and whether a published minimum-value database exists: not found.
- Whether the CBA rate of the declaration date is legally prescribed for the conversion: inferred from the Radar.am wording, not confirmed from the EAEU Customs Code text.

## 5. Re-export to Russia / EAEU circulation

### Takeaway
Cars cleared in Armenia circulate freely in the EAEU. Russia, however, now charges individuals an extra recycling fee (утильсбор) on cars previously cleared in another EAEU state:
- **April 2024:** the extra fee started.
- **October 2024:** Russia raised its fee scale by 70–85%, with yearly rises of 10–20% through 2030.
- **2027:** further tightening is reported (no preferential rate if the car entered the EAEU at non-CCT rates; the fee computed from a ministry average-price list).

### Cited findings
- From 1 April 2024, people bringing into Russia cars already cleared in EAEU countries pay an additional utilization fee — [24.kg](https://24.kg/en/article/russia-to-tighten-rules-for-cars-imported-from-kyrgyzstan)
- On 1 Oct 2024 Russia's recycling fee for passenger cars rose 70–85% in one day, with annual increases of 10–20% planned to 2030 — [Meduza](https://meduza.io/en/feature/2024/10/07/the-kremlin-s-new-tax-policy-will-send-car-prices-skyrocketing-but-earn-the-government-billions)
- Russia's Industry and Trade Ministry warned that preferential recycling-fee rates for individuals importing from Armenia, Belarus, Kazakhstan and Kyrgyzstan would be abolished from 1 April 2026 — [Moscow Times, Mar 2026](https://www.themoscowtimes.com/2026/03/06/parallel-imports-overtake-official-foreign-car-deliveries-to-russia-data-a92139/pdf); [www1.ru, Feb 2026](https://www1.ru/en/news/2026/02/14/seryi-import-pod-udarom-minpromtorg-predlozil-skorrektirovat-formulu-utilsbora.html)
  - An aggregator says the April 2026 recalculation was postponed — [carawon](https://carawon.com/en/import-to-armenia)
- **November 2026 report on the 2027 rules:**
  - The preferential personal-use rate is refused if the car entered the EAEU at duties different from the CCT.
  - The extra fee is computed using the vehicle price from the ministry's average-price list.
  - [24.kg, 13 Nov 2026](https://24.kg/en/article/russia-to-tighten-rules-for-cars-imported-from-kyrgyzstan)
- Thousands of car carriers were backed up at Russia's borders in July 2026, as importers rushed to beat a fee rise — [Moscow Times, 10 Jul 2026](https://www.themoscowtimes.com/2026/07/10/thousands-of-car-carriers-backed-up-at-russias-borders-as-importers-rush-to-beat-fee-hike)

### Inferences
- Armenian individuals' imports pay the standard EAEU unified-payment rates, unlike Kyrgyzstan's former preferential duties. So the "different from CCT" test may hit Armenia less than Kyrgyzstan. This is unverified; the article is about Kyrgyzstan.
- The re-export margin to Russia, a big demand driver for Armenian imports in 2022–23, has been largely closed. A calculator aimed at Armenian buyers should treat the "resell to Russia" scenario as optional, with its own warning.

### Gaps
- Whether the April 2026 change took effect or was postponed (sources conflict).
- The exact 2027 effective date and how it applies to Armenia-cleared cars.

## 6. Shipping and logistics by route

### Takeaway
**US to Yerevan** (by sea to Poti or Batumi in Georgia, then by truck about 3–5 days):
- Typical all-in shipping: about $2,000–4,500 per car.
- Container consolidation: about $800–1,450 per car (4 cars per 40ft).
- RoRo: about $1,150–1,400.
- Transit: about 35–55 days door to door.

**Copart fees** on top of the bid: roughly $900–1,300 at a $5–8k bid.

**Other routes:** reliable cost data is sparse; transit times are below.

### Cited findings
- **US → Yerevan totals:** typical $2,000–4,500, or $2,200 / $4,500 quotes. US inland and Armenian duties are usually extra — [A1 Auto Transport](https://www.a1autotransport.com/ship-car-to-yerevan/); [A1 Poti](https://www.a1autotransport.com/ship-car-to-poti/)
- **Consolidated containers to Poti:**
  - New Jersey, 4 cars: $3,200, or $800 per car, 35–42 days.
  - Florida, 4 cars: $3,700 (2025).
  - March 2026: about $3,300–5,800 per 4-car container.
  - [WCS](https://www.wcshipping.com/international-car-shipping-to-georgia); [WCS 2025 guide](https://www.wcshipping.com/blog/2025-guide-to-shipping-cars-from-the-usa-to-georgia-via-port-of-poti); [WCS 2026](https://www.wcshipping.com/blog/ship-cars-to-georgia-complete-guide)
- **RoRo** to Armenian transit ports: $1,150–1,395 per car. 40ft container with 2–3 cars: $3,600–4,100 (one provider) — [carfast.express](https://carfast.express/en/worldwide-shipping-armenia)
- **Port choice:** one source says about 80% of car shipments to Armenia go through Batumi rather than Poti. This is unverified — [search summary of A1/WCS pages](https://www.a1autotransport.com/ship-car-to-armenia/)
- **Transit times** (one aggregator, no costs except one example):

  | Route | Sea leg | Total to Yerevan |
  |---|---|---|
  | USA East Coast → Poti | 22–32 days | 35–45 days |
  | Japan → Poti | 28–38 days | 40–55 days |
  | EU (Bremerhaven) → Poti | 14–20 days | not given |
  | UAE (Jebel Ali) → Poti | 12–18 days | 20–30 days |
  | Korea → Vladivostok | 3–5 days | 30–40 days total |

  Poti → Yerevan overland is 3–5 days. Example freight $1,300 for USA → Yerevan — [carawon](https://carawon.com/en/import-to-armenia)
- **Copart 2026 fees for non-clean titles** (third-party calculators, not Copart itself):
  - Buyer fee on a $5,000 bid: $775 with secured funds, $1,025 with non-secured.
  - Above $15,000 the buyer fee is 7.5% (secured) or 12.5% (non-secured).
  - Virtual bid fee on a $5,000 live bid: $125.
  - Gate fee: $95 (non-clean) vs $79 (clean).
  - Environmental fee: $10–15 (sources conflict).
  - All-in on a $5,000 bid: about $1,010 (20.2%).
  - [Copart blog](https://copart.com/content/us/en/blog/how-auction-fees-work-at-copart); [Copart member fees](https://help.copart.com/22724/kb/article/120718); [carwhere 2026](https://www.carwhere.com/guides/how-to-buy-from-copart)
- Georgia changed its 6-year car import rule into a tax in 2026. That matters for cars cleared in Georgia, not for transit — [WCS 2026 update](https://www.wcshipping.com/blog/topic/car-shipping-to-georgia)

### Inferences
- The calculator should split logistics into separately editable lines:
  - auction fees
  - US broker fee
  - US inland towing
  - ocean freight (container share vs RoRo)
  - Poti or Batumi port and terminal charges
  - Georgian transit declaration
  - truck to Yerevan
  - Armenian broker
  - Default values should come from regularly refreshed forwarder quotes.

### Gaps
- No primary data found on:
  - US inland towing per mile and state
  - Poti/Batumi terminal fees
  - Georgian transit declaration cost
  - Poti → Yerevan truck price per car
  - Armenian customs broker fees (one aggregator says about $450)
  - Korea, China and UAE route costs (including via Iran/Bandar Abbas or Kazakhstan)
  - truck freight from Europe
- The exact Copart buyer fee at an $8,000 bid was not found (only the $5,000 example). Calculator sites (above) can be used to fill this.

## 7. Worked example: 2018 Toyota Camry 2.5L (about 2,487 cc), Copart $8,000, declared December 2026

All exchange rates and commercial costs are assumptions, flagged as such. Statutory rates are as cited above.

### Commercial costs (USD, assumptions)

| Line | USD |
|---|---|
| Bid | 8,000 |
| Copart fees (buyer + virtual bid + gate + environmental; scaled from the $5k example) | ≈1,100 (unverified) |
| US inland | ≈300 (assumption) |
| Ocean, container share | ≈1,000 (from the $800–1,450 per car range) |
| Poti/Batumi + Georgia transit + truck to Armenian border | ≈700 (assumption; no source) |
| **Customs value at the Armenian border** | **≈ $11,100** |

At an assumed **1 EUR ≈ 1.16 USD** (replace with CBA rates), that is **≈ €9,570**.

### Government charges

**A. Individual (unified payment).** Age is over 5 years (exact production date to declaration date).
- Unified payment: 2,487 cc × €5.0 = **€12,435**
- Environmental tax: 2026 − 2018 = 8 years, so the 2% band: 2% × €9,570 = **€191**
- **Total ≈ €12,626 ≈ $14,650**

**B. Legal entity (CCT).** Age is over 7 years.
- Duty: 2,487 × €2.2 = **€5,471**
- VAT: 20% × (9,570 + 5,471) = **€3,008**
- Environmental tax: **€191**
- **Total ≈ €8,670 ≈ $10,060**

### Landed cost and annual tax
- **Landed, before the Armenian broker, registration and insurance:**
  - Individual: ≈ $11,100 + $14,650 = **≈ $25,750**
  - Legal entity: ≈ **$21,160**
- **Add:**
  - broker ≈ $300–450 (one aggregator)
  - registration and plates ≈ $120 (one aggregator)
  - state duty AMD 7,000 (unverified)
  - ԱՊՊԱ (not found)
  - repairs for salvage cars (outside the tax model)
- **Annual environmental tax** (2018 Camry, about 203 hp): falls in the 201–250 band at AMD 30/hp = about AMD 6,090 at the full rate. This assumes the age reduction has already reached 100% by 2026 (50% for 2018–2020, then +10% a year, reaching 100% by about 2025). Inferred from the Art. 168 text above, not verified.

### Check against Hetq's 2019 method
Hetq's method gives the same structure: 8-year car → cc × €2.2, then VAT on (value + duty), then 2% environmental tax — [Hetq](https://hetq.am/hy/article/107695).

## 8. Data the calculator must keep up to date, and the watch-list for 2026–2027

### Takeaway
The calculator needs a versioned rule table with effective dates, keyed on declaration date. It should hold:
- EAEU unified-payment table (individuals)
- CCT 8703 lines and per-cc minimums (legal entities)
- VAT rate and EV exemption window
- EV quota status
- Art. 171 environmental tax tiers and Art. 168 annual hp rates
- CBA exchange rates (daily)
- state duty and registration fees
- Russia's recycling-fee rules (for the resale scenario)
- commercial cost defaults by route (Copart and IAAI fee tables, freight quotes)

### Cited findings (dated items to track)
- **Declaration date decides which rates apply** — [Hetq](https://hetq.am/hy/article/107695)
- **EV VAT exemption ends 31 Dec 2026** (EVs made after 2023 only since 1 Feb 2026). No 2027 extension found — [Armenpress](https://armenpress.am/en/article/1239152)
- **EV duty-free quota** for 2026: 15,000 + 5,000. The 2027 quota is not yet known — [ARKA](https://www.arka.am/en/news/business/armenia-will-be-granted-duty-free-quota-for-import-of-15-000-electric-vehicles-in-2026-); [TKS](https://www.tks.ru/autonews/2026/08/07/0013/eek-uvelichila-kvotu-armenii-na-besposhlinnyij-vvoz-elektromobilej/)
- **State duty** about AMD 7,000 from 1 Sep 2026 (unverified) — [CarMar](https://carmar.am/en/tools/vehicle-import-fee-calculator)
- **Russia's recycling-fee changes:**
  - April 2024 and October 2024 (done).
  - April 2026 (disputed).
  - 2027 tightening (reported).
  - Annual increases through 2030.
  - [24.kg](https://24.kg/en/article/russia-to-tighten-rules-for-cars-imported-from-kyrgyzstan); [Meduza](https://meduza.io/en/feature/2024/10/07/the-kremlin-s-new-tax-policy-will-send-car-prices-skyrocketing-but-earn-the-government-billions)
- **Annual environmental tax reform** (halving, link to age and power) — [JAMnews](https://jam-news.net/ecological-tax-on-cars-to-be-reduced-in-armenia/)
- **Copart fee schedules change periodically.** The secured vs non-secured split is in the 2026 schedules — [Copart help](https://help.copart.com/22724/kb/article/120718)

### Inferences
- **Commercial pitch: accuracy on the rules.** Most competing calculators (aggregators) mix up the individual and legal-entity regimes, or apply 15% to used cars. A calculator that gets three things right would be clearly more accurate:
  - the two regimes
  - exact-date age bands
  - the 2/10/20% environmental tax tiers
- **Ship the rate tables as data** (JSON with effective_from/effective_to), not code, so a Tax Code amendment is a data update.

### Gaps
- Check for any 2027 Tax Code amendments adopted in Nov–Dec 2026 (environmental tax, EV VAT, vehicle property tax) on arlis.am and parliament.am. This session found none.
- Check for any EAEU decision on Armenia's 2027 EV quota.
