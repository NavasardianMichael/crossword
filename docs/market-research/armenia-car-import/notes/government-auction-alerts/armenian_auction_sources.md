# Supply side: Armenian government and quasi-government auction sources (as of 18 Dec 2026)

Method note: the two main platforms (e-auctions.am and ajurd.am) were read directly on 18 Dec 2026 (pages fetched with WebFetch and curl); figures marked "measured" come from those pages on that date. Government decree N 1667-Ն was read in full from the PDF. News sites armenpress.am and arka.am refused automated fetches (HTTP 403), so their content is known only from search snippets and is marked as such.

## 1. e-auctions.am, the State Property e-auction (priority source)

### Takeaway
e-auctions.am is the state's own e-auction system for **state property and, increasingly, community (municipal) property**: decommissioned state cars, buildings, land plots, leases, shares and odds and ends. It is run by the State Property Management Committee (SPMC). Lots are server-rendered HTML pages with a VIN, photos, the appraised value and the starting price. It has **no RSS, no API, no alerts and no subscriptions**, and it is **Armenian only**. Car volume is modest (about 50 open vehicle lots at a time, mostly old ex-government cars), and many lots fail and are re-listed at a lower price.

### Cited Findings
**Operator and legal basis**
- The site is titled "Պետական գույքի Էլեկտրոնային աճուրդ" and run by the State Property Management Committee (Պետական գույքի կառավարման կոմիտե). The organizer filter has two values: "Պետական գույք" (state property) and "ՀՀ համայնքներ" (communities). — [e-auctions.am](https://e-auctions.am/)
- Government decree N 1667-Ն of 28 Sep 2023 sets the procedure. The organizer is "the State Property Management Committee of the Ministry of Territorial Administration and Infrastructure" (p. 8). Any movable or immovable property, including property rights, can be a lot (p. 5). Individuals, legal entities and communities may take part (p. 4). — [Decree 1667-Ն, e-gov.am PDF](https://www.e-gov.am/u_files/file/decrees/kar/GV94-F26D-DC45-F964/1667.1.pdf)
- Municipalities also use it. Ararat community announced an auction on 20 Aug 2026 "through e-auctions.am" (snippet only). — [Armenpress](https://armenpress.am/hy/article/1256891)

**What is sold (categories, measured)**
- Real estate sale (`/lot?category=1`), real estate lease (`category=10`), vehicles (`category=2`), shares (`category=8`) and other movable property (`category=20`). Electrical equipment, valuables and rights are listed as categories but have no links. — [e-auctions.am](https://e-auctions.am/)
- Example lots on the home page (18 Dec 2026): a land plot in Masis for 3,243,000 AMD; a land plot in Sevan for 1,100,000 AMD; a land plot in Aparan for 12,155,000 AMD; a 1991 VAZ 2121 for 139,545 AMD; 12 personal-care items for 7,908 AMD. — [e-auctions.am](https://e-auctions.am/)
- Large real estate also appears: a 1.6 ha property at Acharyan 39/6, Avan, Yerevan, starting at about 1.56 billion AMD, auctioned 4 Sep 2026 (snippet); a Dilijan building at 24,800,000 AMD (snippet); "34 real estate items" offered in one batch (headline). — [Armenpress 1256559](https://armenpress.am/hy/article/1256559), [Armenpress 1248010](https://armenpress.am/hy/article/1248010)
- Lease lots, such as first-floor premises of Yerevan schools (Oct–Nov 2025, snippet). — [Armenpress 1233175](https://armenpress.am/hy/article/1233175)

**Car lots: what they look like (measured)**
- Vehicle category page 1 (18 Dec 2026): 2008 Samand 1.8i at 215,589 AMD; 2008 Fiat Linea at 477,196; 2008 Kia Sorento 3.3 at 807,452; 2015 BYD F3R at 852,917; 2008 Kia Sorento at 1,076,603; 2013 BYD F3R at 340,974. Each lot showed 0 bids and an "auction count" of 5–6, meaning repeated failed rounds. VINs are shown on the listing itself. — [e-auctions.am vehicles](https://e-auctions.am/lot?category=2)
- Lot page example: a 2008 Kia Sorento 3.3 (VIN KNAJC525095881328) with 431,562 km and the engine marked "անսարք" (faulty). Appraised at 1,314,800 AMD, starting price 807,452 AMD (61% of appraisal after re-listings), deposit 322,981 AMD, bid step 10,000 AMD, plus a separate 18,000 AMD valuation fee. Auction start 16 Dec 2026 10:40, calculated end 21 Dec 2026 10:40. Location: Haghtanak 2nd lane 79, Malatia-Sebastia, Yerevan. 5 photos; the public notice is attached as a .docx. No share, subscribe or notify buttons; no terms link. — [lot-inner/5925](https://e-auctions.am/lot-inner/5925)
- Finished vehicle lots from 15 Dec 2026: 2 Kia Sorento 2008 sold; 4 BYDs (2010–2013) marked "Չվաճառված" (not sold). Final prices are not shown on the listing. — [finished vehicles](https://e-auctions.am/finished-lot?category=2)
- Typical vehicle supply is ex-official cars. Arka reports that "Government begins auctioning of decommissioned cars" (title only, page returned 403). An Armenpress English headline: "Ex official vehicles dominate state auction sales". An older Armenpress item: "444 cars handed over to the state property management department as part of the optimisation" (headline only). News.am: police to dispose of 47 vehicles, and "55 police cars and 6 NSS cars" to be auctioned (from a search summary; dates unclear). — [Arka](https://arka.am/en/news/society/government_begins_auctioning_of_decommissioned_cars), [Armenpress 879837](https://armenpress.am/eng/news/879837/eng/), [Armenpress 872224](https://armenpress.am/hy/article/872224), [news.am](https://news.am/en/news/101501)

**Volume (measured from pagination; 6 lots per page)**
- The vehicle category shows 9 pages, so about 50–54 open vehicle lots. — [e-auctions.am vehicles](https://e-auctions.am/lot?category=2)
- All open lots (`/lot`): 70 pages, so about 420 open lots across all categories. Finished lots: 900 pages, so about 5,400 lots in total; finished vehicle lots: 431 pages, so about 2,600. Lot-inner IDs reach about 6,100. A failed lot is probably re-listed under a new lot number, which would make these counts overstate unique items (unverified). — [e-auctions.am/lot](https://e-auctions.am/lot), [finished-lot](https://e-auctions.am/finished-lot)
- Lots come in batches. The 15 Dec 2026 vehicle session had lots every 10 minutes (09:50–11:50); the 16 Dec session had 09:20–11:00. — [finished vehicles](https://e-auctions.am/finished-lot?category=2), [e-auctions.am vehicles](https://e-auctions.am/lot?category=2)

**Bidding rules (Decree 1667-Ն)**
- The notice goes on the organizer's site at least 2 days before the auction (p. 11), and also in mass media and on azdarar.am (p. 12). An auction cannot start after 12:00 or on a non-working day (p. 13.1). For vehicles, a video and an engine photo are mandatory in the notice (p. 13.13). — [Decree 1667-Ն](https://www.e-gov.am/u_files/file/decrees/kar/GV94-F26D-DC45-F964/1667.1.pdf)
- Minimum bid step: 500 AMD up to 100k; 1,000 AMD for 100,001–500k; 10,000 AMD for 500,001–1M; 50,000 AMD for 1M–10M; 1% above 10M (p. 15). — same
- Registration is online. It asks for name, ID number, date of birth, phone, address, citizenship, public services number (ՀԾՀ / social card number) and email; foreigners can win, with a translated passport (p. 16, 22). — same
- The deposit is frozen online by card at least 5 minutes before the calculated end. It is 50% of the start price below 100k AMD; 40% for 100,001–1M; 30% for 1M–10M; 20% for 10M–100M; 10% for 100M–500M; 5% above 500M (p. 18–19). — same
- The calculated end is the same hour on the next working day after the auction start (p. 20). A bid in the last minute extends the auction by 1 minute (p. 21). The highest bid wins automatically (p. 22). — same. (The lot page above shows start 16 Dec and calculated end 21 Dec, a longer window than p. 20 implies; the decree may have been amended, or the site may use a different rule. Unverified.)
- The winner pays in full within 3 working days of signing the protocol (p. 25). Losing bidders' deposits are released within 3 working days (p. 28). A winner who defaults loses the deposit to the budget (p. 30). — same
- A failed lot is re-noticed on the 3rd working day. If it failed for lack of buyers, the start price is cut "by the amount set by the relevant legal act" (the decree gives no fixed percentage). If the winner defaulted, the price is not cut and the deposit is multiplied by 1.1 (p. 36). — same
- The site's own guide page has only a video and two external guides (state property; methodological guide for community property). No fee schedule is given beyond the per-lot valuation fee. — [e-auctions.am/page/4](https://e-auctions.am/page/4)

**Publishing format and monitoring**
- Server-rendered HTML. Filters, sorting and pagination are query parameters (`?category=2&sort=price&direction=asc&page=2`). Lot pages are at `/lot-inner/{id}` with sequential IDs. No JSON endpoints were observed in the page source (only static JS bundles). No RSS, API, email/SMS/Telegram alerts, subscriptions or saved searches. — [e-auctions.am vehicles](https://e-auctions.am/lot?category=2), [lot-inner/5925](https://e-auctions.am/lot-inner/5925)
- Language: Armenian only. — [e-auctions.am](https://e-auctions.am/)
- No terms-of-use page. The footer reads "© Copyright, All Rights Reserved". A "Մատյան" (log) page lists clarifications about specific lots and logged technical failures (12.08, 14.08, 30.09, 28.10.2026). — [e-auctions.am/page/5](https://e-auctions.am/page/5)
- There is a "Tenders" (Մրցույթներ) section at `/page/3`. — [e-auctions.am](https://e-auctions.am/)

### Inferences
- A monitoring bot is technically easy: sequential lot IDs plus plain HTML. Polling `/lot?category=N&page=1` every few minutes, or walking new `/lot-inner/{id}`, would detect new lots. The VIN on every car lot lets the alert link straight to a VIN-history report (the user's other product idea).
- The car supply here is mostly old, high-mileage ex-government Kia Sorento, BYD and VAZ cars, often faulty, and many fail repeatedly. This is a bargain/parts/rural-buyer niche rather than a source of good cars. Real estate, land and leases are the higher-value categories for business subscribers.
- Value proposition for alerts: the site has no notifications at all. Lots go live at least 2 days before start, and the deposit window closes 5 minutes before the end, so a timely alert is useful. Repeated price drops on failed lots ("auction count" 5–6) are another trigger worth alerting on (an "X dropped to Y% of appraisal" alert).

### Gaps
- Per-lot final sale prices and bid counts were not visible on the finished-lot listing. They may be shown inside a finished lot page; not checked.
- The exact price cut per failed state-property round is not in Decree 1667-Ն; it is set per lot by the alienation decision. The observed Sorento was at 61% of appraisal after about 5 rounds.
- Whether re-listings get a new lot number was not confirmed, so unique-item volumes are approximate.
- No terms of use exist to confirm or forbid scraping or reposting (see section 9).

## 2. ajurd.am (harkadir.ajurd.am), Compulsory Enforcement Service forced e-auctions

### Takeaway
ajurd.am ("ՀԱՐԿԱԴԻՐ ԷԼԵԿՏՐՈՆԱՅԻՆ ԱՃՈՒՐԴՆԵՐԻ ՊԱՇՏՈՆԱԿԱՆ ԿԱՅՔ") is the Ministry of Justice Compulsory Enforcement Service (ՀԿԱԾ, formerly ԴԱՀԿ) platform for **seized debtors' property**. It has more and better cars than e-auctions.am (for example a 2019 Kia Optima and a BMW i3). Starting prices are **80% of appraisal, minus 10% per failed round**. Each lot shows its VIN, and there are about 20–30 new vehicle lots and about 40 vehicle sales a month. There are no lot alerts (a Joomla RSS feed exists but is empty), and it is Armenian only. **This is the strongest source for a car-auction alert product.**

### Cited Findings
**Operator and legal basis**
- The page header names the Compulsory Enforcement Service of the Ministry of Justice of the Republic of Armenia and calls the site the official site of forced electronic auctions. Phone +374 60 713438. It links to cesa.am (the service's site), facebook.com/harkadir, a YouTube channel and t.me/DAHKbot. — [ajurd.am](https://ajurd.am/hy/) (harkadir.ajurd.am redirects there; the TLS certificate covers only ajurd.am)
- Forced e-auctions are governed by the Law on Public Bargaining, arts. 34–35. Electronic auctions are the rule; non-electronic ones are allowed only under Government Decision 1495-Ն (12.10.2006), for example after a technical failure lasting more than a week. Seized goods that cannot be publicly offered (perishable and similar) go by direct sale under art. 53.1 of the Law on Compulsory Enforcement of Judicial Acts. — [AM Law Firm article (2014)](https://am.am/hy/%D5%AF%D5%A1%D5%BF%D5%A1%D6%80%D5%B8%D5%B2%D5%A1%D5%AF%D5%A1%D5%B6-%D5%BE%D5%A1%D6%80%D5%B8%D6%82%D5%B5%D5%A9%D5%B8%D6%82%D5%B4-%D5%A1%D6%80%D5%A3%D5%A5%D5%AC%D5%A1%D5%A4%D6%80%D5%BE%D5%A1%D5%AE/)
- The rules on public notice and participant registration for forced e-auctions are published on moj.am. — [moj.am legal 277](https://www.moj.am/legal/view/article/277/), [moj.am legal 279](https://www.moj.am/legal/view/article/279/)
- Per a 2020 interview with Deputy Chief Enforcement Officer Levon Balyan: the system launched in 2006; lots come from court writs and notarial enforcement inscriptions; individuals, legal entities and communities may take part. The interview gave the start price as 75% of appraisal (current lots show 80%, see below). The registration deposit was 5% of the start price. The auction ended about 10 days after the notice, and a bid in the last 10 minutes extended it by 10 minutes. The winner paid within 3 working days, and the contract followed within 5 working days. Each failed round cut the start price by 10% of the previous one, with no cuts after the 15th failure. — [Mediamax, 30 Jun 2020](https://mediamax.am/am/news/digitization/38265/)

**Volume (measured 18 Dec 2026)**
- Open "announcements" by section: real estate 505; vehicles 133; jewellery and valuables 26; machine tools and equipment 70; clothing 39; spare parts 11; furniture 4; computers 2; construction machinery 1; agricultural machinery 1; food 3; other 48. — [ajurd.am](https://ajurd.am/hy/)
- The monthly report (`/report`, POST `s_from=MM.YYYY`, data available from 2021):
  - Nov 2026: real estate 58 submitted / 60 sold; vehicles 19 / 40; gold items 18 / 16; other 0 / 3.
  - Oct 2026: real estate 66 / 58; vehicles 27 / 42; gold 15 / 17; other 17 / 4. — [ajurd.am/report](https://ajurd.am/report)

**Car lots: examples (measured, vehicle section `section?itm=29`)**
- **2019 Kia Optima LX 2.4** (VIN 5XXGT4L32LG390590, automatic, petrol, "satisfactory" condition): appraised 4,300,000 AMD, start 3,440,000 AMD (80%), auction 17 Dec 2026 15:02 to 28 Dec 2026 15:02, round 1. Stored at the service's guarded lot in Yeghvard; seized by the Avan / Nor Nork / Kanaker-Zeytun division. The page has about 30 images and Facebook/Twitter share buttons. — [lot 27949](https://ajurd.am/lot-item?i=27949)
- Other open vehicle lots, all at 80% of appraisal in round 1:
  - BMW i3 BEV: appraised 3,600,000, start 2,880,000
  - Chevrolet Malibu 2.4: 2,003,000 → 1,602,400
  - VW Golf 1.6: 800,000 → 640,000
  - Opel Astra 1.6: 1,100,000–1,500,000 → 880,000–1,200,000
  - GAZ minibus: 1,000,000 → 800,000
  - VAZ 21063 in round 2: 500,000 → 360,000 (72% = 0.8 × 0.9)
  - The first page alone lists 50 vehicle lots. — [ajurd.am vehicles](https://ajurd.am/hy/announcements/section?itm=29&l=1)
- Deep discounts after many rounds: a Mercedes-Benz E 320 in round 21 starts at 366,983 AMD; a VAZ 21041 in round 10 at 247,950 AMD. — [ajurd.am/announcements/expired](https://ajurd.am/announcements/expired)
- High-value real estate also appears, for example a house in Kentron, Yerevan, starting at 133,823,405 AMD (auction 04-01-2027). — [ajurd.am/announcements/expired](https://ajurd.am/announcements/expired)
- Most featured items are small rural land shares (for example a 1/6 share of arable land for 23,506 AMD). — [ajurd.am](https://ajurd.am/hy/)

**Format and monitoring**
- Joomla-based ("com_auction" component). Lot URLs are `ajurd.am/lot-item?i={id}` with sequential IDs (about 27,970 now). Sections are `announcements/section?itm={cat}&l=1`. Lists: `announcements/active`, `/pending`, `/expired`, `/suspended-lots`, plus `direct-sold` and `perishable-goods`. Search is a POST form (lot number, text, category). — [ajurd.am](https://ajurd.am/hy/)
- An RSS/Atom feed is advertised (`/hy/?format=feed&type=rss`), but it returned an empty channel with no items. A "Բաժանորդագրվեք հիմա" (subscribe now) newsletter box and a "favourites" page exist; whether the newsletter sends lot alerts is unknown. — [ajurd.am RSS](https://ajurd.am/hy/?format=feed&type=rss)
- Telegram bot @DAHKbot is linked from the site footer; its function could not be read (t.me shows only a contact page). — [t.me/DAHKbot](https://t.me/DAHKbot)
- Language: Armenian only (`/hy/`). — [ajurd.am](https://ajurd.am/hy/)
- Notices for specific lots, for example a residential house in Sevan, also appear on azdarar.am (search snippet). — [azdarar.am org 143](https://www.azdarar.am/announcments/org/143/) (now 404 after the azdarar redesign)

### Inferences
- The key competitive check is **@DAHKbot**. If it already pushes new-lot alerts, the official channel covers part of the alert value (Armenian only, probably no filters). It must be tested manually in Telegram before building.
- Car economics: start at 80% of the official appraisal, then 72%, 64.8% and so on. A 2019 Kia Optima at 3.44M AMD (about $8.8k at about 390 AMD/$) looks like a clear discount to retail for that car in Armenia. However, I have no cited market price, and the 80% is of an appraisal that may itself be low or high. Treat the discount as unverified.
- About 20–30 new vehicle lots a month and about 130 open: enough for a niche alert product but small. Combined with about 50 on e-auctions.am, the state car-auction universe is roughly 150–200 open car lots at any time. Real estate (505 open on ajurd, plus e-auctions) is the larger pool and argues for "all property" from the start.

### Gaps
- The current deposit rate and bid steps on ajurd.am were not verified (the 2020 figures may be outdated). The start price is observed at 80%, which differs from the 2020 statement of 75%.
- What @DAHKbot does is unknown.
- Whether the site's newsletter sends lot alerts is unknown.
- Final sale prices per lot were not extracted.

## 3. azdarar.am, Public Notifications website

### Takeaway
azdarar.am is the Ministry of Justice-run official notice board. Since 1 Mar 2025 it has a new structure: a public-notice search plus personal notices to an official email. Decree 1667-Ն requires e-auction notices to be mirrored there. It has no RSS or API, it is Armenian only, and it is a secondary, duplicate source rather than a primary feed of lots.

### Cited Findings
- Sections: public notices (from 1 Mar 2025); personal notices (sent to the user's official email after login); an archive of traffic-fine decisions, Yerevan parking fines, taxi decisions and pre-June-2025 public notices on personal-legal-old.azdarar.am. Contact moderator@moj.am, +374 10 201439. No RSS, API or subscription is mentioned. Paths are `/hy/` only. Search is at `azdarar.am/hy/public-announcement/search/`. — [azdarar.am](https://www.azdarar.am/)
- Decree 1667-Ն p. 12 requires e-auction notices to be published on azdarar.am as well as in mass media. — [Decree 1667-Ն](https://www.e-gov.am/u_files/file/decrees/kar/GV94-F26D-DC45-F964/1667.1.pdf)
- Old per-organization URLs (for example `/announcments/org/143/`) now return 404. — [azdarar.am org 143](https://www.azdarar.am/announcments/org/143/)

### Inferences
- azdarar.am is useful for bankruptcy manager sales and company liquidations, which are not on the two e-auction platforms, but the search form's filters and output format were not inspected. It is likely the only structured place to catch bankruptcy asset sales.

### Gaps
- The notice categories, filters and volumes of the new public-notice search were not visible without interacting with the form.
- Whether bankruptcy and liquidation notices include asset auctions with lot details is unconfirmed.

## 4. Bankruptcy administrators' sales

### Takeaway
No public platform for bankruptcy asset sales was found. Announcements are presumably made through azdarar.am and/or private auction houses. Unverified.

### Cited Findings
- Searches in Armenian for bankruptcy manager auction notices returned no relevant results. — [search: azdarar + bankruptcy (no results)](https://www.azdarar.am/)

### Inferences
- The LOT commodity exchange (section 7) or ajurd.am may host some bankruptcy sales. Unverified.

### Gaps
- Who conducts bankruptcy auctions, where they are published and how many there are: not found. Asking an Armenian bankruptcy manager, or reading the Law on Bankruptcy (arlis.am), would close this.

## 5. State Revenue Committee and customs: confiscated or abandoned goods

### Takeaway
No SRC (ՊԵԿ) auction channel was found. Confiscated property that becomes state property is probably sold through the SPMC on e-auctions.am (inference, unverified).

### Cited Findings
- Armenian-language searches for SRC/customs sales of confiscated cars returned only foreign results (Ukraine, Lithuania, the Philippines). — [jam-news (unrelated result)](https://jam-news.net/am/?p=6830)
- A December 2026 court act confiscated 128 million AMD and several vehicles for the state under the illicit-asset law. Whether the vehicles will be auctioned is not stated. — [Aravot 17 Dec 2026](https://www.aravot.am/2026/12/17/1600957/), [Armenpress 1268554](https://armenpress.am/hy/article/1268554)
- 5.454 billion AMD of property and money had been confiscated under the illicit-asset regime (as of the Feb 2026 report). — [Armenpress 1243352](https://armenpress.am/hy/article/1243352)

### Gaps
- Where SRC/customs disposals and confiscated illicit assets are sold. A direct check of src.am, or asking the SPMC, would answer this.

## 6. Municipalities (Yerevan and communities)

### Takeaway
Communities now sell through e-auctions.am (organizer "ՀՀ համայնքներ"; the Ararat example). Yerevan-specific land auctions were not confirmed.

### Cited Findings
- e-auctions.am has an organizer filter for communities, and a methodological guide for community property e-auctions is linked from the guide page. — [e-auctions.am/page/4](https://e-auctions.am/page/4)
- Ararat community auction via e-auctions.am on 20 Aug 2026 (snippet). — [Armenpress 1256891](https://armenpress.am/hy/article/1256891)
- Yerevan.am search results showed land lease agreements and administrative acts as PDFs, not auction lists. — [yerevan.am PDF example](https://www.yerevan.am/uploads/media/default/0002/65/4f21fe346133ed7b80534cfc4bade9febd281672.pdf)

### Gaps
- Whether Yerevan municipality runs its own land and property auctions outside e-auctions.am, and where it publishes them.

## 7. Private and quasi-private auction platforms (bank collateral, corporate disposals)

### Takeaway
Bank collateral appears to be sold through private exchanges such as the LOT commodity exchange (lot-borsa.am), which ran a VTB-Armenia gold jewellery sale and lists luxury cars. Corporate surplus is sold on Snappy (snappy.am). No bank repossession listing pages were found.

### Cited Findings
- **lot-borsa.am**, "LOT" Commodity-Raw Materials Exchange, Vazgen Sargsyan 26/3, Yerevan. Categories: real estate, vehicles, gold jewellery, technology, musical instruments, other. Featured lots include a Mercedes S560, BMW 650i, Porsche Macan, DAF XF truck, Toyota Camry, Lexus NX300, a Yerevan apartment and a house. News lists sessions on 13.11, 30.11, 08.12 and 10.12.2026 (notice codes "ԲԷլՑ 42–45") and a gold sale linked to VTB-Armenia. Armenian, Russian and English. No alerts. — [lot-borsa.am](https://lot-borsa.am/)
- **Snappy** (snappy.am): an online auction platform where only legal entities sell (vehicles, equipment, machinery, property). Individuals can buy, new auctions every Thursday, some lots start at 0 AMD. — [Spyur: Snappy](https://spyur.am/snappy)
- Searches for repossessed-car sales by Ameriabank or ACBA found only loan terms, no sale listings. — [Ameriabank car loan terms](https://ameriabank.am/userfiles/file/loan%20terms/Car_Loans_primary_scoring_ed55_arm.pdf)

### Gaps
- Which banks publish collateral sales and where (bank websites, lot-borsa, list.am). Not found.

## 8. Other government auction-type sources found

### Cited Findings
- **auction.mia.gov.am**, the Ministry of Internal Affairs auction of special (vanity) licence plates, not vehicles. Has an English version. — [auction.mia.gov.am](https://auction.mia.gov.am/en)
- **eauction.armeps.am**, the public procurement e-auction (the state buying, not selling). It is relevant only to the "global government notification" extension (tenders). — [eauction.armeps.am](https://eauction.armeps.am/en/public/tender/by_code/2/start/466)
- **US Embassy Yerevan online auction** of embassy surplus (vehicles, furniture), in Armenian and English. — [online-auction.state.gov](https://online-auction.state.gov/hy-AM)
- Equivalent of Georgia's eauction.ge: Armenia has no single unified portal. State and municipal property is on **e-auctions.am** (SPMC); enforcement property is on **ajurd.am** (MoJ CES). Azerbaijan, by contrast, has a single justice e-auction portal. — [justice.gov.az](https://justice.gov.az/en/digital-justice/electronic-auction-portal)

## 9. Legality of scraping and redistributing, and languages

### Takeaway
Neither main platform publishes terms of use or a robots policy that forbids monitoring. The notices are public by law (they must be published). Facts such as price, date and VIN are not copyrightable. Reposting summaries with a link back looks low risk; copying photos wholesale is riskier. All sources are Armenian only, which leaves room for value in Russian and English.

### Cited Findings
- e-auctions.am: no terms-of-use page; footer "© Copyright, All Rights Reserved"; no share buttons. — [e-auctions.am lot page](https://e-auctions.am/lot-inner/5925)
- ajurd.am: no terms found on the pages fetched; lot pages carry Facebook and Twitter share buttons (the service invites resharing). — [ajurd.am lot 27949](https://ajurd.am/lot-item?i=27949)
- Notices are mandated to be public (on the organizer's site, in mass media and on azdarar.am). — [Decree 1667-Ն](https://www.e-gov.am/u_files/file/decrees/kar/GV94-F26D-DC45-F964/1667.1.pdf)
- Languages: e-auctions.am, ajurd.am and azdarar.am are Armenian only; lot-borsa.am offers Armenian, Russian and English. — [e-auctions.am](https://e-auctions.am/), [ajurd.am](https://ajurd.am/hy/), [lot-borsa.am](https://lot-borsa.am/)

### Inferences
- Armenian copyright law is believed to exclude official documents and acts from protection, and the lot data is factual. Neither point was verified here; a short legal check of the Law on Copyright (arlis.am) is advisable. Photos taken by state bodies may also be official works; unverified.
- Polite polling (a few requests per minute, cached) is very unlikely to be noticed or objected to. Both sites are small, so avoid aggressive crawling.

- robots.txt on both sites allows all crawling (checked 18 Dec 2026): e-auctions.am has `User-agent: * / Disallow:` (empty); ajurd.am has `User-agent: *` with no rules. — [e-auctions.am/robots.txt](https://e-auctions.am/robots.txt), [ajurd.am/robots.txt](https://ajurd.am/robots.txt)

### Gaps
- No legal opinion on reusing photos was found.
