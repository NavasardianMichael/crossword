# Practice manager for Armenian accountants: competitors and analogues (research as of 18 Dec 2026)

Scope: an Armenian SaaS for accountants and accounting firms who serve many client companies. It would hold the client list with each client's tax regime, build a calendar of every filing and payment due, track each task on a status board, run a Telegram/WhatsApp/email bot that collects documents, send reminders and bill clients. It is not a ledger. Work done in 17 tool calls (web search and fetch). Every price carries the date it was seen. Items marked UNVERIFIED come from one source or from vendor marketing.

## Does anything in Armenia already do this, fully or in part?

### Takeaway
Nothing in Armenia is a full practice manager for accounting firms. The closest is **EasyTaxes (easytaxes.am)**. It is mainly an automated accounting service for sole proprietors and LLCs, but it has a Corporate tier for accountants with 5 or more companies, a Telegram bot, a monthly request for documents, deadline reminders and a daily check of each company's status. It is the nearest local competitor and must be studied first. ArmSoft (whose free bookkeeping program is AS-BookKeeper, "Hashvapah" in Armenian) is the ledger accountants use. It is free for accountants and handles an unlimited number of companies, but none of the sources found show client management, a deadline calendar or tasks in it. Generic CRMs (Bitrix24, USU, Russian Bitrix24 add-ons) cover parts of the job, with nothing built for Armenian rules.

### Cited Findings
**EasyTaxes, the nearest competitor**
- EasyTaxes is an online accounting service for Armenian sole proprietors and LLCs. Its site says it was "originally designed as a system for accounting firms" and "is now open to everyone." It is software plus a service: it "calculates taxes, prepares reports and reminds about payments," and a live accountant is brought in "for control and complex consultations." — [EasyTaxes](https://easytaxes.am/en) (fetched 18 Dec 2026)
- Features: reminders of payment deadlines; a daily check of each company's status ("Real-time metrics monitoring"); an "EasyTaxes Telegram bot"; WhatsApp support during business hours; once a month the app asks for turnover documents, checks them and submits the reports. — [EasyTaxes](https://easytaxes.am/en)
- Prices (AMD per month, fixed, not tied to turnover): Basic ֏15,000 for 1 company; Premium ֏20,000 for up to 3 companies ("manage 3 companies in one account"); Corporate is priced on request and is "for accountants when connecting from 5+ companies," with "any number of companies" in a "personal account for managing multiple companies"; ֏2,500 a month for each extra employee. — [EasyTaxes](https://easytaxes.am/en) (18 Dec 2026)
- EasyTaxes also publishes guides on the SRC taxpayer portal, for example how owners give accountants access. — [EasyTaxes article](https://easytaxes.am/en/article/file-online-taxservice-access)

**ArmSoft / Hashvapah (the ledger)**
- ArmSoft "gives AS-Bookkeeper new generation accounting system to all accountants for free" under its support programme for small businesses, and "accounting of unlimited number of companies can be carried out in AS-Bookkeeper." — [ArmSoft price list](https://www.armsoft.am/?p=hc_hashvapah_gnacucak_nor&c=hamakarger_hc_hashvapah&lang=en)
- AS-Accountant (paid, for larger companies): 220,000 AMD for a local version, 420,000 AMD for 4 users, 560,000 AMD for 9 users, VAT included. These come from an upgrade page and are only indicative (UNVERIFIED as current). ArmSoft says AS-Accountant is used by more than 10,000 organisations. — [ArmSoft upgrade page](https://armsoft.am/?lang=en&p=hc_hashvapah_upgrade)
- ArmSoft sends invoices from AS-Bookkeeper to the SRC e-invoicing system and brings suppliers' invoices in from it. Its systems also link to banks through AS-Internet-bank and to government systems for electronic reports. — [ArmSoft accounting systems](https://www.armsoft.am/?p=hamakarger_hc_hashvetar&lang=en)
- None of the ArmSoft pages found mention client lists, deadline calendars, task status or collecting documents from clients. (Gap, not proof that these are missing.)

**Other partial tools in Armenia**
- USU (usu-am.com) sells general CRMs in Armenian ("CRM for client accounting", "customer base"). They track payments and client debts and can link to 1C. Nothing in them is built for accounting firms or filing deadlines. — [USU CRM](https://usu-am.com/crm/crm_customer_accounting_system.php)
- Armenia Center sells accounting and tax filing "from $129/month" and runs a free Telegram AI bot (@ArmeniaSupportAIBot) that answers tax questions, including deadlines. It is a service, not software for accountants. — [Armenia Center](https://armeniacenter.com/accounting-services-armenia/)
- No dedicated Telegram tax-calendar app or bot for Armenian accountants was found. Tax calendars exist only as articles from law and accounting firms. — [armenian-lawyer.com deadlines guide](https://armenian-lawyer.com/business-immigration/monthly-quarterly-and-annual-tax-filing-obligations-for-armenian-businesses/); [EY Armenia tax alert](https://www.ey.com/en_am/technical/tax-and-law-alerts/ey-armenia-tax-alerts-april-2025)
- Main deadlines in 2026 (from these articles): elect turnover tax, the 1% high-tech rate or micro-business status by 1–20 February; VAT, excise, payroll income tax and social payments on the 20th of each month; profit tax advances on the 20th of the last month of each quarter; property tax for companies on 1 December; personal income tax for 2025 due 1 November 2026, returning to 2 March – 1 July from the 2026 year. — [EY Armenia](https://www.ey.com/en_am/technical/tax-and-law-alerts/ey-armenia-tax-alerts-april-2025); [Alpha Accounting](https://alphaaccounting.am/blog/armenia-tax-changes/)
- Tax rules change often: Armenian tax law was amended four times between March and May 2026, and a fifth change (debt collection) took effect in July. — [Alpha Accounting](https://alphaaccounting.am/blog/can-ai-replace-your-accountant/)
- Tracxn counts 16 active "Finance & Accounting Services" companies in Armenia (Sep 2026). Most are consultancies, not software. — [Tracxn](https://tracxn.com/d/explore/finance-accounting-services-startups-in-armenia/__mr_FQIAQtt2JTovgixyLyjCeIOJzVfXTmngxGzLP1SY)
- A Belarusian firm, autsors.by, works in Minsk and Yerevan and offers setup of 1C and CRM integrations. Confido (confido.am) sells outsourced accounting in Armenia with a dedicated specialist for each client. Both are service firms, so they are potential customers, not competitors. — [autsors.by](https://autsors.by/uslugi/buhgalterskie-uslugi/); [Confido](https://www.confido.am/ru/accounting-services)

### Inferences
- The tools that occupy the space are the ledger (ArmSoft, free to accountants, so a ledger cannot be the paid product) and one service-plus-software player (EasyTaxes). That leaves room for a practice manager that sits on top of ArmSoft, but EasyTaxes could add the same features. Its Corporate tier shows it already targets accountants with many companies.
- EasyTaxes' prices (֏15–20k a month per business) set the anchor for what an Armenian small business pays for "the app does my taxes." A tool for accountants has to price per client well below that, since the accountant resells their own work.
- Frequent tax changes are both the value (accountants struggle to keep up) and the cost (every change has to be put into the calendar rules quickly).

### Gaps
- Not checked: Ameria Business or Inecobank business tools, 1C in its Armenian versions (local 1C partners), or the SRC portal's own reminders. No source on these turned up in the searches. Ask accountants directly whether file.taxservice.am sends deadline reminders.
- Armenian accountants' Facebook and Telegram groups (e.g. "Հաշվապահներ") could not be read through web search. Their size and the tools they talk about are unknown.
- EasyTaxes' Corporate price, number of customers and languages are not public.
- No PwC or Grant Thornton Armenia tax-calendar product was found. Only articles came up.

## What do Armenian accounting outsourcing firms use today?

### Takeaway
No source found describes the tools of an Armenian firm. The evidence is indirect: ArmSoft is the ledger (more than 10,000 organisations, free to accountants), and CIS-wide material shows outsourcers running clients in Excel, Trello or Bitrix24 with no document collection. Treat "Excel + ArmSoft + Telegram/WhatsApp" as the likely status quo, still to be confirmed in interviews (UNVERIFIED for Armenia).

### Cited Findings
- Bitrix24 sells itself to accounting firms with templates, recurring checklists and reminders, client messages and files in one place. A reviewer notes it "isn't an accounting-specific tool." — [B24 Biz blog](https://b24.biz/blog-bitrix24-accountants-bookkeepers.html); [Bitrix24 CRM for accountants](https://www.bitrix24.com/tools/crm/industries/accountants-bookkeepers.php)
- Bitrix24 material describes firms whose task lists sit in a spreadsheet and whose follow-ups live in someone's head. — [Bitrix24 CRM for accountants](https://www.bitrix24.com/tools/crm/industries/accountants-bookkeepers.php)
- Trello is used with a board per service or client and a card per job, but it has no way to send a client a list of documents owed and follow up until they are uploaded. — [Financial Cents on Trello](https://financial-cents.com/resources/articles/trello-for-accounting-firms/) (vendor-written)
- Russian-language market: Bitrix24 has an industry solution for accounting firms (deadlines, accountants' workload, overdue tasks, 1C link), and add-ons such as "Бухгалтер24" (client base, tasks, deadline control, client payments), OkoCRM and NextDoc (client portals and document exchange). All are built around Russian rules (ИНН/КПП, ФНС). — [Bitrix24 accounting](https://www.bitrix24.ru/solutions/accounting/); [Бухгалтер24](https://www.bitrix24.ru/apps/app/Digital_WINGS.buh24/); [OkoCRM](https://okocrm.com/for/crm-for-accounting-company/); [NextDoc](https://nextdoc.ru/help/crm-%D0%B4%D0%BB%D1%8F-%D0%B1%D1%83%D1%85%D0%B3%D0%B0%D0%BB%D1%82%D0%B5%D1%80%D1%81%D0%BA%D0%BE%D0%B9-%D0%BA%D0%BE%D0%BC%D0%BF%D0%B0%D0%BD%D0%B8%D0%B8-%D0%B8-%D0%B0%D1%83%D1%82%D1%81%D0%BE%D1%80%D1%81/)

### Inferences
- Bitrix24 is widely used in the CIS, and Russian-speaking Armenian firms may already run on it. The pitch has to be "Armenian deadlines built in, nothing to set up," because Bitrix24 can be made to do tasks and reminders by hand.
- The Trello gap (no list of documents sent to the client, no follow-up) is the same pain the Telegram document bot would solve.

### Gaps
- No Armenian case study, survey or forum thread on the tools firms use. Next step: 10–15 interviews with Yerevan accounting firms and freelance accountants, asking what they use today, how many clients each accountant handles, and how they chase documents.
- Number of accounting firms and freelance accountants in Armenia: not found in this pass.

## Foreign analogues: features, prices, what customers value

### Takeaway
The category is proven abroad. US/global tools charge about **$19–$149 per user per month**, and TaxDome has just moved to **per-client pricing** ($1,500 a year for 150 active clients, i.e. about $10 per client per year). The common core is what this product plans: recurring work on a calendar, task status, client requests with automatic follow-ups, a portal for uploads, and invoicing. In Russia, "Моё дело Бюро" (software for outsourcers serving many companies) costs about 5,000–9,000 ₽ a month. Nothing equivalent was found for Kazakhstan or Georgia.

### Cited Findings
**Prices (USD unless stated)**
- **Financial Cents** (pricing page, fetched 18 Dec 2026), per user per month: Solo $19 (annual, one user only); Team $49 annual / $69 monthly; Scale $69 / $89; Enterprise custom. All plans include client tasks and requests, workflow automations (reminders), a client portal and invoicing (fixed, recurring, hourly, online payment). Only Scale and Enterprise get automatic follow-ups on client tasks, task dependencies and a branded portal. Month-End Close add-on $5 per client per month (the page's data says $4, so the figures conflict). — [Financial Cents pricing](https://financial-cents.com/pricing/)
- **Karbon**: Team $59 and Business $89 per user per month billed annually ($79 / $99 monthly, teams of 4 or more); Enterprise custom. Several 2026 comparisons agree (not checked on Karbon's own page). — [Tidyflow Karbon vs TaxDome 2026](https://tidyflow.com/blog/karbon-vs-taxdome/); [datastudios comparison](https://www.datastudios.org/post/karbon-vs-taxdome-vs-canopy-practice-management-ai-pricing)
- **Canopy**: Standard $74, Plus $109, Premium $149 per user per month, billed annually (one source, UNVERIFIED). — [datastudios comparison](https://www.datastudios.org/post/karbon-vs-taxdome-vs-canopy-practice-management-ai-pricing)
- **TaxDome**: on 2 Nov 2026 new customers moved to per-client pricing. Base $1,500 a year covers 150 active client accounts and up to 20 team members; extra accounts $12 down to $6 each in prepaid packs ($10.50 each for a 200–499 pack) or $15 each on demand. Firms with more than 20 people or more than 3,000 accounts get a custom plan. Annual billing only. Add-ons: AI $200 a month, Client Care $100 a month, Premium support $249 a month. The old Pro plan was $1,000 per seat per year. Existing customers move at their first renewal on or after 1 Jan 2027. "Active" is defined by portal activity, and customers disagree on whether the change is fair (some see higher prices). — [CPA Practice Advisor, 12 Nov 2026](https://www.cpapracticeadvisor.com/2026/11/12/taxdomes-switch-to-per-client-pricing-what-to-work-out-before-your-2027-renewal/193753/)
- **Моё дело Бюро** (Russia; software for accountants serving many companies): "Стандарт" 4,952 ₽ a month when 89,136 ₽ is paid for 18 months; about 5,775 ₽ a month when paid yearly; about 7,142 ₽ a month when paid for 6 months; "Проф" 8,075 ₽ and "Проф+" 9,089 ₽ a month when paid for 18 months. Prices checked 15 Oct 2026 by the reviewers. The vendor's page could not be read (it loads by script). — [pawetta.com review](https://pawetta.com/servisy/moedelo-buro/); [pro1biz.ru](https://pro1biz.ru/articles/moe-delo-buhgalteriya/); [Моё дело Бюро prices](https://www.moedelo.org/buro/prices)
- **1С:БухОбслуживание** is a franchise network of outsourced accounting firms (a service sold to businesses), not software for accountants. Partner price list of 13 Jan 2026: 6,500 ₽ a month (VAT excluded) for the "Комплексный сервис" plan. — [1cbo price list](https://1cbo.itcons99.ru/assets/files/price-1cbo.pdf); [1cbo.ru](https://1cbo.ru/klientam/vybor_kompanii_partnera/1954245)

**Reviews and what customers value**
- Karbon: 4.8/5 from 825 reviews on G2; 4.7 (206) on Capterra. Jetpack Workflow: 4.2/5 from 13 reviews on G2 (thin, "fewer recent reviews"). Financial Cents: 4.8 (264) on Capterra, ease of use 4.9. — [G2 Jetpack vs Karbon](https://www.g2.com/compare/jetpack-workflow-vs-karbon-2025-03-03); [Capterra Karbon](https://capterra.com/p/156181/Karbon/reviews/); [Capterra Financial Cents](https://www.capterra.com/p/186837/Financial-Cents/reviews/)
- Financial Cents markets recurring-work logic that handles weekends and moving tax deadlines, automations that change status or send alerts when a step is done, and a portal without passwords where clients upload files and sign (vendor claims). — [Financial Cents: Jetpack vs Karbon](https://financial-cents.com/resources/articles/jetpack-workflow-vs-karbon/)
- One Capterra reviewer moved from Financial Cents to Karbon for deeper workflow and task management. — [Capterra Karbon reviews](https://capterra.com/p/156181/Karbon/reviews/)

**Kazakhstan and Georgia**
- No practice-management product for accounting firms was found in either country. In Kazakhstan, outsourcing is growing (Deloitte), firms do the accounting in 1C, and integrators set up Bitrix24 with deadline tracking and a 1C link. — [Deloitte KZ](https://www2.deloitte.com/kz/en/pages/tax/solutions/outsourcing-tax-accounting.html); [RSM KZ](https://rsm.global/kazakhstan/en/service/accounting-accordance-legislation-kazakhstan); [Konsu Bitrix24 KZ](https://konsugroup.com/en/it-services/bitrix24-crm-kz/)

### Inferences
- Pricing for Armenia: US per-seat prices ($49–$149) do not fit Armenian salaries. The two models that do are TaxDome's per client (~$6–$15 per client per year at US prices) and Моё дело Бюро's ~5–9k ₽ (~$55–$100) a month for a whole office. A test range of ֏1,000–3,000 per client per month, or ֏15–40k a month per firm, sits below EasyTaxes' ֏15–20k per business (to be tested in interviews, not proven).
- The features shared by every successful tool, and so the core to build first: recurring deadlines generated per client, a status board, requests to clients with automatic follow-ups, and uploads attached to tasks. Billing is in every tool but is rarely the reason firms switch.
- A product's Armenian advantage would be the tax-regime rules (turnover tax, 1% IT, micro-business, VAT payer) turned into deadlines automatically, plus Telegram/WhatsApp as the client channel instead of a web portal. Foreign tools use email and portals, which Armenian clients use less (UNVERIFIED that Armenian clients prefer messengers; EasyTaxes betting on Telegram supports it).

### Gaps
- Karbon, Canopy, Jetpack Workflow and Uku prices were not read from the vendors' own pages. Ignition (proposals and billing) was not researched.
- No ranked data on which features reviewers value most. The claims above come from vendors.
- No equivalent found in Georgia or Kazakhstan, which may be a gap in the searches rather than proof that nothing exists.

## Armenian integrations: SRC APIs and bank statements (open banking)

### Takeaway
The SRC **does offer an e-invoicing API**: since June 2023 sellers can send invoices from their own software, and new specs with an XSD schema took effect on 1 March 2025, with an update in late 2025. ArmSoft already imports and exports through it. No public API was found for declarations or e-HDM receipts. **Open banking is not in force in Armenia**: the Central Bank talks about it (May 2026) but no rule or API standard is published, so bank statements would come in as files (exports from internet banking).

### Cited Findings
- The SRC e-invoicing system has run since 1 June 2023. Invoices can be entered by hand on the SRC portal or sent from the seller's own software to the SRC API, which checks them; once accepted, an invoice counts as issued. Updated specs (new XSD and API details) took effect on 01.03.2025 and are published on the SRC site. — [VATupdate, 17 Mar 2026](https://www.vatupdate.com/2026/03/17/briefing-document-podcast-e-invoicing-and-e-reporting-in-armenia/)
- The SRC updated its API again in late 2025, so check which version a vendor supports (secondary source; the same article contradicts itself on ArmSoft's integration). — [pashx.com](https://www.pashx.com/blog/top-5-retail-technology-providers-in-armenia-2026)
- Since 1 September 2026, goods documents must come before the supply (vendor claim, UNVERIFIED). — [DDD Invoices](https://dddinvoices.com/learn/e-invoicing-armenia)
- Taxpayer portal access: the owner has administrator access and grants an accountant "authorized person" access. Only the authorized person files reports. The accountant can sign if allowed, and when several authorized people have signing rights, all of them may have to sign. — [EasyTaxes article](https://easytaxes.am/en/article/file-online-taxservice-access) (third party, not SRC)
- Open banking: aggregators say an open banking API framework is "not yet in force," with no date and no mandate for third-party access. The CBA joined the Global Financial Innovation Network in July 2025. — [Open Banking Tracker](https://openbankingtracker.com/regulation/armenia-open-banking); [banq.ai](https://banq.ai/regulation/armenia-open-banking)
- In May 2026, CBA Chairman Martin Galstyan said the key idea of open banking is that "the client owns their financial data" (a stated aim, not a rule). — [ArmBanks, 12 May 2026](https://armbanks.am/en/2026/05/12/272907/)
- ArmSoft connects to banks through its own AS-Internet-bank product, not an open standard. — [ArmSoft](https://www.armsoft.am/?p=hamakarger_hc_hashvetar&lang=en)

### Inferences
- Bringing in SRC e-invoices is possible through the public API, but it likely needs the taxpayer's own credentials or signature. A first version could import files the accountant downloads instead.
- Without open banking, bank statement import means parsing each bank's export file (Ameria, Ineco, ACBA, Ardshin and others), which is work done bank by bank.
- Because only the "authorized person" files, the product cannot file reports for the accountant. It tracks tasks and reminds, and the filing stays on file.taxservice.am. This keeps it on the "not a ledger, not a filing tool" side.

### Gaps
- No official SRC page on the API for declarations, e-HDM (cash register) data or taxpayer status was read. Check src.am / petekamutner.am directly.
- Whether Armenian banks offer statement APIs to companies (outside open banking), e.g. Ameria Business API, was not found.
- No source found on whether file.taxservice.am sends its own deadline reminders to accountants.
