# Data access for an Armenian company-monitoring service (watch-list + alerts)

Researched 18 December 2026. "Tested" means the site was fetched directly from this machine on 18.12.2026
(plain HTTP GET, no login); "unverified" means it rests on secondary sources or could not be opened.

## 1. State Register of Legal Entities (Ministry of Justice Agency): what is free, what is paid, how to query

### Takeaway
The register moved to a new portal, **e-register.moj.am** (e-register.am now redirects there; the old portal survives
as old.e-register.am and is frozen at 25.12.2025). A free company card with no login can be opened by URL for any
company. It shows status, registration number and date, tax ID (ՀՎՀՀ), the register's own ID, address, a "restriction
applied" warning and the **beneficial-owner declarations in full, with dates**. Directors and participants are **not**
free: they come only in a paid extract (AMD 3,000 per company, ordered through a YesEm login). So a monitor can cheaply
watch status, address, name and owners, but not director or participant changes.

### Cited Findings
- `https://www.e-register.am/` fails with an expired certificate; `https://e-register.am/` redirects to
  `https://e-register.moj.am/hy/`, titled "ԻԱ պետական ռեգիստրի թվային ծառայությունների հարթակ". The new site links to
  `https://old.e-register.am`. — tested 18.12.2026, [e-register.moj.am](https://e-register.moj.am/hy/)
- **Search without login:** `https://e-register.moj.am/hy/search/companies?query=<text>` returns server-rendered HTML.
  A name search ("ՌԱՆՈՅ") returned 2 results; a **tax ID search** (`query=01302816`) returned exactly the one matching
  company. Results link to `/hy/companies/<ID>`, where the ID is the register's "unique identifier" (ՁԿԴ), e.g. 52188797.
  The interface is in hy/en/ru. — tested, [search](https://e-register.moj.am/hy/search/companies)
- **Free company card** (`/hy/companies/53186949`, «ՌԱՆՈՅ» ՍՊԸ) shows: name; Status (here "no records in the unified
  state register of liquidation or cessation"); "ՈՒՇԱԴՐՈՒԹՅՈՒՆ. Կիրառված է սահմանափակում" ("Attention: a restriction
  is applied"); a heading "Information provided free of charge"; registration number 83.110.1231272; registration date
  15-04-2022; registering body; ՀՎՀՀ 04441952; unique ID (ՁԿԴ) 53186949; address; and a list of beneficial-ownership
  declarations by date (2023-02-22, 2024-01-27, 2025-02-20, 2026-02-24). — tested,
  [company card](https://e-register.moj.am/hy/companies/53186949)
- **Beneficial-owner declarations are public without login** (`/hy/companies/<ID>/declarations/<uuid>`). They show
  the approval date, the company name in Latin script, the owner's first and last name, citizenship, the date they
  became an owner, the grounds (≥20% stake, actual control, senior manager: yes/no), the percentage held (100%) and
  whether the stake is direct or indirect. — tested,
  [declaration](https://e-register.moj.am/hy/companies/53186949/declarations/f09169d9-2d4b-4075-93ef-08ede6c2375b)
- Since 2023 every company must disclose its beneficial owners, and that information is publicly and freely available on
  the register's website. — [Chambers Doing Business 2026 (via search summary)](https://gpg-pdf.chambers.com/Doing-Business-In-2026/31/)
- **A lag was observed:** the Bankruptcy Court decided on 16.12.2026 to start liquidation of «ՌԱՆՈՅ» ՍՊԸ (case
  ՍնԴ/5246/04/26), and the notice was on azdarar.am on 17.12.2026 at 10:30. On 18.12.2026 the register card still said
  no liquidation was recorded. The "restriction applied" warning also appears on an unrelated company («ՊԱՌԱՆՈՅԱ» ՍՊԸ,
  /hy/companies/52188797), so it is not a reliable bankruptcy signal by itself. — tested,
  [azdarar result list](https://azdarar.am/hy/public-announcement/search/) and the two cards above
- **Paid extract:** the full information costs AMD 3,000 in state duty (about USD 8). It covers founders and participants,
  the head of the executive body and legal succession, with personal identifiers removed. A copy of the charter is a
  separate AMD 3,000 request, and so is pledge information. Online ordering goes through YesEm. Extracts carry a QR code
  and control number that can be checked at verify.e-gov.am. The free search does **not** list directors. —
  [armenian-lawyer.com (updated 11.12.2026 per header; footer says 27.10.2026)](https://armenian-lawyer.com/business-immigration/check-armenian-company-register-extract-signatory/)
- The portal's service list includes "Քաղվածքի ստացում" (getting an extract) and "information on whether a legal entity
  has been registered and/or liquidated". The FAQ says services need a login through "Ես Եմ" (YesEm). — tested,
  [services](https://e-register.moj.am/hy/services), [FAQ](https://e-register.moj.am/hy/faq)
- The FAQ says the agency records participants only for LLCs (ՍՊԸ) and keeps no register of shareholders of joint-stock
  companies (that is the central depository). The agency does not check the accuracy of what applicants submit. — tested, [FAQ](https://e-register.moj.am/hy/faq)
- Register information is open to the public. Complete information and charter copies require the state duty. Since
  2020 the Ministry has given people working in media free online access. —
  [search summary of moj.am / hartak.am pages](https://moj.am/en/page/525); [Access Info 2013 on fees overriding FOI](https://access-info.org/?p=10529)
- `robots.txt` on e-register.moj.am reads `User-agent: * Allow: /`. — tested,
  [robots.txt](https://e-register.moj.am/robots.txt)

### Inferences
- **Feasible free monitoring:** store each watched company's ՁԿԴ (found once by name or ՀՎՀՀ search) and fetch
  `/hy/companies/<ID>` daily. For 1,000 companies that is 1,000 light HTML GETs a day: technically trivial, and robots.txt
  allows it. Detectable changes: status (liquidation or cessation), name, address, the restriction flag and a **new
  beneficial-ownership declaration** (a new date appears, and the owner can be diffed).
- **Not feasible for free:** director or participant changes and charter-capital changes. Monitoring those means paid
  extracts (AMD 3,000 × companies × checks); a daily check of 1,000 companies would cost AMD 3M (about USD 8,000) a day.
  Extracts also need a YesEm login, which the guide says is for Armenian citizens, so the service would need a legal
  person to order them. Weekly or on-demand paid checks for a few key companies are the realistic option.
- The register's status lags court and azdarar events by at least a day or two, so azdarar.am should be the main source
  for liquidation and bankruptcy alerts, with the register as confirmation.
- No public API, bulk download or open-data dump was found. Monitoring means parsing HTML; markup changes will break
  scrapers (the March 2025 azdarar and the 2025–26 e-register redesigns show such changes happen).

### Gaps
- No change history on the free card: no dated log of past changes was seen. Whether the paid extract includes a
  history was not confirmed.
- Whether the free search shows founders: a 2013 source said yes, but the 2026 card did not show them. Treat as no.
- What the "restriction applied" flag means (pledge, arrest, court ban?) was not established.
- Any rate limiting or WAF was not tested beyond a few requests.
- Terms of use of e-register.moj.am were not found beyond robots.txt. Its "personal-data-processing" page was not read.

## 2. azdarar.am: official public notices

### Takeaway
azdarar.am was redesigned. Notices published since 1 March 2025 are on the new site, and older ones are on
personal-legal-old.azdarar.am. It has a **public, no-login full-text search** with a date range and a filter by who
published the notice (a tree of state bodies, including the Compulsory Enforcement Service and the Legal Entities
Register). Notices are dated, have stable view URLs, and usually carry the company name in «» and often its registration
number. It is the best free source for liquidation, bankruptcy and enforcement events. No RSS or public API was found.

### Cited Findings
- The home page reads "Հրապարակային ծանուցումներ – 2025 թվականի մարտի 1-ից հետո հրապարակված ծանուցումներ" (public
  notices published after 1 March 2025). The archive links to `personal-legal-old.azdarar.am` (police, parking, taxi
  decisions). — tested, [azdarar.am](https://azdarar.am/hy/)
- The search form (`GET /hy/public-announcement/search-result/`) takes `query` (a word from the title or text),
  `date_start` and `date_end` (dd.mm.yyyy), and `applicant_type[]` (209 checkbox categories of publishing bodies). The
  tree includes the President, Parliament, ministries, the Ministry of Justice, the **Compulsory Enforcement Service**,
  the Probation Service and the **Legal Entities State Register Agency**. — tested,
  [search page](https://azdarar.am/hy/public-announcement/search/)
- Matching is on whole words: "լուծար" gave nothing, while "լուծարման" with 01–17.12.2026 gave 9+ pages at about 5
  results a page. Results show the publisher, title, a snippet and a timestamp. Examples from 15–17.12.2026: the dismissal
  of «Հրազդան Ցեմենտ Քորփորեյշն» ՍՊԸ staff under the Bankruptcy Law; the start of liquidation of «ՌԱՆՈՅ» ՍՊԸ by a
  Bankruptcy Court decision; the suspension and liquidation of «ՄԻՐԶՈՅԱՆ ՇԻՆ» ՍՊԸ; voluntary liquidations of NGOs. —
  tested, [results](https://azdarar.am/hy/public-announcement/search-result/?query=%D5%AC%D5%B8%D6%82%D5%AE%D5%A1%D6%80%D5%B4%D5%A1%D5%B6&date_start=01.12.2026&date_end=17.12.2026)
- A notice page (`/hy/public-announcement/view/<uuid>`) shows the title, timestamp, UUID, publisher, **notice type**
  (e.g. "notices on the liquidation of legal entities and the procedure and deadline for creditors' claims"), the legal
  basis (Civil Code art. 69), the full text including the **registration number** (211.171.1399312) and contacts. —
  tested, [notice](https://azdarar.am/hy/public-announcement/view/230c4c8f-4326-44cc-9035-f949f50423a0)
- The page script names an internal `$apiUrl = 'https://azdarar.am/hy/api/'`, but it is not documented as public. —
  tested (page source)
- `robots.txt`: `User-agent: * Allow: /`. — tested, [robots.txt](https://azdarar.am/robots.txt)
- The Ombudsman says Compulsory Enforcement Service decisions are published on azdarar.am, but many were not. —
  [ombuds.am (search summary)](https://ombuds.am/am/site/ViewNews/1899)

### Inferences
- Monitoring plan: once or twice a day, pull all notices of the past day (date filter, no query, paging) and match their
  text against the watch-list by registration number, ՀՎՀՀ and normalized name. That is a few dozen to a few hundred
  page loads a day, independent of the watch-list size, so it scales to any number of companies.
- Event types we can expect to catch: voluntary liquidation and creditor-claim deadlines, bankruptcy-court liquidation
  starts, mass dismissals in bankruptcy, enforcement-service notices, and reorganization or capital-reduction notices
  where the law requires publication (expected, not confirmed in this sample).
- The notice type is a field on the view page, so alerts can be classified without guessing from text.

### Gaps
- No list of notice types was extracted (only the publisher tree). Whether capital reductions, reorganizations and lost
  seals or documents appear as types was not confirmed.
- Results show about 5 a page; daily volume was not measured.
- No ToS page for automated use was found. Whether matching by tax ID works (notices may omit the ՀՎՀՀ) was not tested.

## 3. Courts: datalex.am

### Takeaway
datalex.am is now a landing page pointing to **new.datalex.am** ("site in testing phase") and old.datalex.am. The new
search has tabs for civil, criminal, administrative, **payment orders**, **bankruptcy** and anti-corruption cases, with
separate plaintiff and respondent fields, each split into "individual" and "organization / state institution", plus a
court and judge filter and a **hearing timetable**. Party-name search without login is reported by secondary sources;
the result fields could not be checked because results load by JavaScript.

### Cited Findings
- `https://datalex.am/` links to `https://new.datalex.am` and `https://old.datalex.am`. — tested, [datalex.am](https://datalex.am/)
- new.datalex.am's case search (`/ub/hy/app-case-search?tab=bankruptcy`) offers: Applicant (individual /
  organization-state institution), Respondent (same split), judgement text search (all words, any word, exact,
  excluding), court (including the **Bankruptcy Court**) and judge. Other pages: `/ub/hy/app-hearings-timetable`, smart
  search and Court of Cassation decisions. The banner says "Կայքը գտնվում է փորձարկման փուլում" (site in testing). —
  tested, [new.datalex.am](https://new.datalex.am/ub/hy/app-case-search?tab=bankruptcy)
- Searching under the name of any individual or company shows ongoing and concluded cases, including bankruptcy and
  recovery claims, except closed hearings. Searchable fields reportedly include case type and number, court, judge,
  plaintiff, defendant, filing date, subject matter and verdict date. —
  [Chambers Enforcement of Judgments 2026 (search summary)](https://practiceguides.chambers.com/practice-guides/enforcement-of-judgments-2026/armenia);
  [CoE: new version of datalex](https://www.coe.int/web/implementation/-/the-new-version-of-datalex-is-avalaible)
- `new.datalex.am/robots.txt` returns the app's HTML (no robots file), and old.datalex.am returns 404 for it. — tested

### Inferences
- Daily per-company polling by name (1,000 searches a day) is plausible but fragile: name matching is fuzzy (no tax ID
  in court data was seen) and the site is in testing. A safer design is to watch the **Bankruptcy Court's** new cases
  and the hearing timetable, and match parties to the watch-list.
- With no robots.txt and no terms found, scraping is neither allowed nor forbidden in writing. Courts may object to load;
  keep it polite and cache.

### Gaps
- The result fields, JSON endpoint and paging were not verified. Login requirements for documents were not checked.
- Whether parties are identified by tax ID: no evidence.

## 4. Compulsory Enforcement Service (enforcement proceedings, debtors)

### Takeaway
harkadir.am redirects to **cesa.am**, a Cloudflare-protected, JavaScript-rendered site that returned an empty page to
plain fetches. No public debtor search by company or tax ID could be confirmed. Enforcement events do reach the public
through **azdarar.am** (the Service is a publisher category there) and through Ministry of Justice lottery documents
that list debtor names.

### Cited Findings
- `http://harkadir.am/` → `https://cesa.am/` (HTTP 200, `server: cloudflare`, body empty to curl and WebFetch). —
  tested 18.12.2026
- ceo.am is an unrelated site (redirects to testing.com); ajurd.am is a separate site titled "Գլխավոր", whose purpose was
  not established. — tested
- A directory describes "DataHarkadir" (harkadir.armlex.am) as the Service's e-justice portal for enforcement-case
  information, Armenian only. That host did not connect. — [newsjunkie.net](https://newsjunkie.net/entity/harkadir-e-justice-platform) (secondary, unverified)
- Ministry of Justice documents list enforcement case numbers and debtor names from 2026 case-assignment lotteries. —
  [moj.gov.am asset (search summary)](https://moj.gov.am/api/assets/455e2742-c108-469c-90e4-27f26c9416ef)
- The Compulsory Enforcement Service is one of the publisher categories on azdarar.am. — tested,
  [azdarar search](https://azdarar.am/hy/public-announcement/search/)

### Inferences
- For now, "enforcement started against company X" alerts can come only from azdarar notices (incomplete, per the
  Ombudsman) and court payment-order cases on datalex. A real debtor lookup would need a browser-rendered check of cesa.am
  or a data agreement.

### Gaps
- Whether cesa.am has a public debtor search, and on what terms. Seized-property auction listings (ajurd.am?) and whether
  they name the debtor are not verified.

## 5. State Revenue Committee (taxes): public lists and taxpayer checks

### Takeaway
Not verified directly. **petekamutner.am did not respond** from this network (connection timed out; DNS gave a private
address, 10.201.18.39, so it may be a local DNS quirk). src.am has a "taxpayerSearchSystemPage" whose content is loaded
by JavaScript. The SRC publishes quarterly top-1,000 taxpayer lists. A published list of tax debtors was not found.

### Cited Findings
- `https://petekamutner.am/` and `https://www.petekamutner.am/Content.aspx?itn=tsTILists` timed out; nslookup returned
  10.201.18.39. — tested 18.12.2026
- `https://src.am/am/taxpayerSearchSystemPage` exists (HTTP 200), but the static HTML has no search form or data. — tested
- The "Taxpayer information lists" section (petekamutner.am `Content.aspx?itn=tsTILists`) hosts the top-1,000 taxpayer
  lists, published each quarter; Q1 2026's top 1,000 paid more than AMD 459.27 billion. —
  [arka.am](https://arka.am/en/news/business/state_revenue_committee_unveils_updated_list_of_top_1000_corporate_taxpayers/);
  [armenpress](https://armenpress.am/en/article/1109673)
- No source confirmed a public tax-arrears list or a VAT-status check by tax ID. Compulsory collection is not applied
  below AMD 1.5 million of liabilities (a policy notice, not a list). —
  [src.am news (search summary)](https://src.am/en/getNews/1036)

### Inferences
- Top-1,000 lists give a quarterly "tax paid" figure per large company. That makes a good enrichment and alert ("left the
  top 1,000", "tax paid fell by X%"), but only for big companies.
- Verify from an Armenian network before relying on SRC data.

### Gaps
- Arrears list, VAT payer status, suspended taxpayers, e-invoice validity and any SRC API: all unverified.

## 6. Public procurement: blacklist and complaints

### Takeaway
The best machine-readable source found. The Ministry of Finance publishes the **list of participants barred from
procurement ("black list") as an XLSX file, updated almost daily**, at gnumner.minfin.am. The 18.12.2026 file has about
4,950 rows; recent rows carry the **ՀՎՀՀ inside the name cell**. Related lists: a 3-year ban list, persons affiliated
with barred participants, and an EAEU list.

### Cited Findings
- `https://gnumner.minfin.am/hy/page/sev_cucak/` lists "Գնումների գործընթացին մասնակցելու իրավունք չունեցող
  մասնակիցների ցուցակ (սև ցուցակ)" ("published 2026-12-18 12:57:34, indefinitely") with dated files `18.12.2026 arm.xlsx`,
  `17.12.2026 arm.xlsx`, `16.12.2026 arm.xlsx`, `14.12…`, `11.12…`, `10.12…`, `08.12…`, `07.12…`. The menu also shows the
  3-year list, the affiliated-persons list and the EAEU list. — tested,
  [black list page](https://gnumner.minfin.am/hy/page/sev_cucak/)
- In `18.12.2026 arm.xlsx` (445 KB, about 4,959 rows), the columns are: N, participant name, address, legal basis, the
  circumstance (customer, procurement code, date, lot, item, amount) and the period. Example row 4949: «Մաքս Շին» ՍՊԸ
  (ՀՎՀՀ 04436799), customer «Հայկական ատոմային էլեկտրակայան» ՓԲԸ, procurement ՀԱԷԿ-ԷԱՃԱՊՁԲ-136/25, ban 19.12.2026–19.12.2028.
  Early rows (2013) have no ՀՎՀՀ. — tested, [file](https://gnumner.minfin.am/website/images/original/18.12.2026%20arm.xlsx)
- gnumner.am and procurement.am serve the same page over plain HTTP (HTTPS fails with a self-signed certificate); the
  e-procurement system is armeps.am, with public reports at `armeps.am/ppcm/public/reports`. — tested
- The ban list (formerly a "black list", 6 months to several years) is set by the Law on Procurement. —
  [arlis.am Law on Procurement](https://arlis.am/en/acts/224967); [SIGMA 2013 presentation](https://de.slideshare.net/SIGMA2013/8-presentation-armeniaeng)

### Inferences
- Download the daily XLSX, extract ՀՎՀՀ with a regex (falling back to the name), diff against yesterday's file, and
  alert "your counterparty was banned from public procurement until …". Cheap, reliable and legally low-risk (published
  official data).

### Gaps
- Procurement complaint decisions (the review body's site) were not checked. Whether the affiliated-persons list
  includes tax IDs was not checked.

## 7. Other sources: Central Bank, Cadastre, ACRA, Spyur, IP agency

### Takeaway
Mostly unverified in this pass. ACRA business credit reports require the subject's consent, which rules out
third-party monitoring. The Central Bank and Cadastre sites are up; Spyur is a commercial directory; the IP agency site
(aipa.am) has a broken certificate.

### Cited Findings
- ACRA may disclose data about a subject only with consent, except where the law provides otherwise; member
  organisations need written consent. Consumer reports cost AMD 360–1,800; the business-report price was not found. —
  [ACRA customer rights](https://acra.am/կապ-և-աջակցություն/հաճախորդի-իրավունքներ/?lang=en);
  [ACRA consumer report](https://acra.am/սպառողական-վարկային-զեկույց/?lang=en)
- Reachability on 18.12.2026: cba.am 200, e-cadastre.am 200 ("Կադաստրի կոմիտե"), spyur.am 200, acra.am 200, arlis.am 200,
  e-request.am 200 (the government's e-request and complaints platform, not data); www.aipa.am fails with a self-signed
  certificate chain. — tested

### Inferences
- ACRA cannot be the basis of a monitoring product without each watched company's consent. The Central Bank's register
  of licensed financial institutions is useful only for watching financial firms.
- The Cadastre sells property information per property or extract, and searching by owner is unlikely to be public
  (unverified). Expect it to be an on-demand paid add-on, not a monitored feed.

### Gaps
- Central Bank list formats, Cadastre owner-search rules and prices, Spyur's API or licensing, and IP trademark search
  were not researched.

## 8. Feasibility of daily monitoring of 1,000 companies, and the legal position

### Takeaway
Technically feasible on free sources: e-register cards (1,000 requests a day), azdarar's daily feed (a few hundred
requests, independent of watch-list size), the daily procurement-ban XLSX (one download) and datalex (fragile). Legally,
the register data is declared public and robots.txt allows crawling. No ToS forbidding automation was found. The open
questions are personal data (beneficial owners' names, directors in notices) and paid-extract resale.

### Cited Findings
- e-register.moj.am and azdarar.am both send `Allow: /` in robots.txt; cesa.am's robots.txt carries Cloudflare
  "content signals" terms. — tested
- The register's information is open for public access; full data costs a state duty. —
  [moj.am register services (search summary)](https://moj.am/en/page/525)
- Beneficial-owner information is publicly and freely available. —
  [Chambers 2026](https://gpg-pdf.chambers.com/Doing-Business-In-2026/31/)

### Inferences
- Collecting **company** data (status, address, notices) carries little legal risk. Storing and redistributing
  **natural persons'** data (beneficial owners, directors, sole proprietors) is processing under the Law on Protection of
  Personal Data. The service should keep it minimal (alert on "the owner changed" and link to the official page instead
  of building a people database), publish a privacy notice, and get legal advice before offering search by person.
- Reselling paid extracts may conflict with state-duty rules; link users to order their own extract instead.

### Gaps
- The text of the Law on Protection of Personal Data (and whether "publicly available data" is exempt from consent) was
  not retrieved. Look it up on arlis.am.
- No OGP or open-data commitment for bulk register data was found in this pass.
- Rate limits and WAF behaviour under 1,000+ daily requests were not tested.
