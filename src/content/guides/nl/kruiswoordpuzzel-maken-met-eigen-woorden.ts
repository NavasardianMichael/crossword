import type { Guide } from '../../types'

export const kruiswoordpuzzelMakenMetEigenWoorden: Guide = {
  key: 'own-words',
  slug: 'kruiswoordpuzzel-maken-met-eigen-woorden',
  title: 'Kruiswoordpuzzel maken met eigen woorden en hints: zo doe je dat stap voor stap',
  shortTitle: 'Puzzel met eigen woorden',
  metaTitle: 'Kruiswoordpuzzel maken met eigen woorden: stappenplan',
  description:
    'Maak een kruiswoordpuzzel van je eigen woorden en hints: typ of plak ze, bouw het raster, geef hem een titel en print een pdf of deel een link. Gratis te maken.',
  searchTerms: [
    'kruiswoordpuzzel maken met eigen woorden',
    'zelf kruiswoordpuzzel maken',
    'kruiswoordraadsel maken met eigen vragen',
    'eigen kruiswoordpuzzel maken',
    'kruiswoordpuzzel generator eigen woorden',
    'gepersonaliseerde kruiswoordpuzzel',
    'kruiswoordpuzzel maken gratis',
    'crossword maker own words',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Soms moeten de woorden echt van jou zijn: de woordjes van deze week, de namen van iedereen op het verjaardagsfeest, de plekken van de fietsvakantie of de grapjes die alleen je collega’s snappen. Een kruiswoordpuzzel met je eigen woorden zegt iets wat geen kant-en-klare puzzel kan, en wie hem oplost, merkt meteen dat hij speciaal gemaakt is.',
    'Deze gids neemt je mee door de [puzzelmaker](/custom), van een lege pagina tot een kant-en-klare puzzel: je kiest de taal en de vorm, vult woorden en hints in, bouwt het raster, voegt een titel en een bericht toe en print de puzzel daarna of deelt hem als pagina die anderen online oplossen.',
  ],
  sections: [
    {
      id: 'voor-je-begint',
      heading: 'Voor je begint: een goede woordenlijst',
      blocks: [
        {
          kind: 'p',
          text: 'Een puzzel is zo goed als zijn woorden, dus neem even de tijd voor je lijst voordat je hem invoert. De maker neemt **5 tot 50 woorden**, en elk antwoord is **één woord van 2 tot 20 letters**: geen spaties, streepjes, apostrofs of cijfers, want in elk vakje past één letter. Een meervoud als oma’s gaat dus niet, en een naam als Den Haag schrijf je aan elkaar (DENHAAG), met een woordje uitleg in de hint. Samenstellingen zijn in het Nederlands gelukkig al één woord: fietsenstalling en hagelslag passen gewoon.',
        },
        {
          kind: 'list',
          items: [
            '**Wissel lengtes af.** Lange woorden vormen de ruggengraat van het raster en kruisen veel andere, korte woorden vullen de gaten.',
            '**Let op de letters.** Woorden kruisen op een gedeelde letter, dus een woord met alleen zeldzame letters, zoals JAZZ, is lastig te plaatsen. Veelvoorkomende letters als E, N, A, R en T helpen.',
            '**10 tot 20 woorden** is voor de meeste puzzels een prettige omvang: genoeg om compleet te voelen, kort genoeg om in één keer af te maken.',
          ],
        },
      ],
    },
    {
      id: 'taal-en-vorm',
      heading: 'Stap 1: Kies de taal en de vorm',
      blocks: [
        {
          kind: 'p',
          text: 'De **taal van de puzzel** staat los van de taal van de site, dus je kunt vanaf een Nederlandse pagina een Engelse puzzel maken. Elke taal is mogelijk, niet alleen de drieëndertig van de site. In het Nederlands gelden de bekende puzzelregels: de IJ krijgt één vakje en accenten vallen weg, dus café komt als CAFE in het raster. Hoe dat in andere talen werkt, lees je in [een kruiswoordpuzzel in een andere taal](/guides/kruiswoordpuzzel-andere-talen).',
        },
        {
          kind: 'p',
          text: 'Daarna kies je de vorm. Een **klassiek kruiswoord** heeft genummerde vakjes met de hints in twee lijsten naast het raster, horizontaal en verticaal; een hint mag daar tot 120 tekens lang zijn. Een **Zweedse puzzel** zet elke hint in het raster zelf, met een pijltje naar het antwoord. Dat ziet er vrolijk uit, maar vraagt korte hints van hooguit 24 tekens en een hintvakje vóór elk woord. Twijfel je, begin dan met het klassieke kruiswoord.',
        },
      ],
    },
    {
      id: 'woorden-en-hints',
      heading: 'Stap 2: Vul je woorden en hints in',
      blocks: [
        {
          kind: 'p',
          text: 'Typ elk antwoord met zijn hint op een eigen regel, of neem een lijst mee die je al hebt. **Lijst plakken** neemt één paar per regel, gescheiden door een tab (zoals wanneer je kopieert uit Excel of Google Spreadsheets), een streepje of een dubbele punt, en laat zien wat hij ervan begrepen heeft voordat er iets wordt toegevoegd. **Bestand uploaden** leest de eerste twee kolommen van een CSV- of Excel-bestand en slaat een kopregel over.',
        },
        {
          kind: 'p',
          text: 'Elke regel wordt gecontroleerd terwijl je typt: een woord met een spatie, een dubbel woord, een ontbrekende hint of een hint die te lang is, zie je meteen. Staat het antwoord zelf in de hint, dan krijg je een vriendelijke waarschuwing, want zo verklap je alles.',
        },
        {
          kind: 'compare',
          weak: 'Een vrucht (5 letters)',
          strong: 'Daar bakte oma elke zondag haar taart van (5 letters)',
        },
        {
          kind: 'p',
          text: 'Een goede hint wijst naar één antwoord. Passen er meerdere woorden, voeg dan een detail toe: een plek, een gebruik, een herinnering die je met de puzzelaar deelt.',
        },
      ],
    },
    {
      id: 'raster-bouwen',
      heading: 'Stap 3: Bouw het raster',
      blocks: [
        {
          kind: 'p',
          text: 'Druk op **Raster bouwen** en elk woord krijgt een plek; het raster groeit tot alle woorden erin passen. Met **Husselen** krijg je zo vaak als je wilt een andere indeling, gratis. Het voorbeeld laat de antwoorden ingevuld zien, zoals alleen jij als maker ze ziet.',
        },
        {
          kind: 'p',
          text: 'Deelt een woord geen enkele letter met de andere, dan noemt de maker het voordat het raster gebouwd wordt: voeg een woord toe dat de verbinding legt, of kies een ander woord. Heel soms past een woord dan nog steeds niet. Een extra woord, nog eens husselen of overstappen van de Zweedse puzzel naar het klassieke kruiswoord lost dat meestal op.',
        },
      ],
    },
    {
      id: 'afwerking',
      heading: 'Stap 4: Een titel en de afwerking',
      blocks: [
        {
          kind: 'p',
          text: 'Onder **Titel en extra’s** maak je de puzzel af. Alles is optioneel, maar een paar regels maken veel verschil voor wie hem oplost.',
        },
        {
          kind: 'list',
          items: [
            '**Titel en uitleg:** waar de puzzel over gaat en hoe je hem oplost, boven het raster.',
            '**Woordenlijst:** zet alle antwoorden onder de puzzel, waardoor hij een stuk makkelijker wordt. Fijn voor kinderen en beginners.',
            '**Oplossingen:** voegt een laatste pagina met het ingevulde raster toe aan de pdf.',
            '**Controleren en tonen:** of puzzelaars online letters mogen controleren en woorden mogen tonen. Voor hen is dat altijd gratis; jij beslist of het aan staat.',
            '**Bericht na het oplossen:** verschijnt zodra de laatste letter staat, ideaal voor een [persoonlijke kruiswoordpuzzel als cadeau](/guides/persoonlijke-kruiswoordpuzzel).',
          ],
        },
        {
          kind: 'tip',
          text: 'Alles wat je typt, wordt meteen bewaard: in deze browser en, als je bent ingelogd, ook in je account. Je kunt de pagina dus sluiten en later verdergaan, zelfs op een ander apparaat. Puzzels die je maakte voordat je inlogde, gaan mee naar je account.',
        },
      ],
    },
    {
      id: 'printen-of-delen',
      heading: 'Stap 5: Printen of delen',
      blocks: [
        {
          kind: 'p',
          text: '**Afdrukken** maakt een pdf met het lege raster, de hints en, als je ze hebt aangezet, de woordenlijst en de oplossingen. **Publiceren** maakt een pagina die iedereen in de browser oplost, op telefoon of computer, zonder account. Je krijgt een link om te versturen en ziet wie de puzzel heeft opgelost en hoe snel. Pas je de puzzel later aan en publiceer je opnieuw, dan blijft de link hetzelfde.',
        },
        {
          kind: 'p',
          text: 'Maken, aanpassen en rasters bouwen is gratis. Elke afdruk en elke publicatie kost 5 credits, en iedereen krijgt elke maand 11 gratis credits, genoeg voor twee (zie [credits](/credits)). Ben je ingelogd met een bevestigd e-mailadres, dan kun je een gepubliceerde puzzel ook openbaar maken. Met minstens 10 woorden en 3 puzzelaars kan hij dan in de [galerij](/custom/gallery) komen, met puzzels die anderen hebben gemaakt.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is een kruiswoordpuzzel maken met eigen woorden gratis?',
      answer:
        'Maken, aanpassen en het raster bouwen is gratis, zo vaak als je wilt. Een pdf afdrukken of een pagina publiceren kost elke keer 5 credits, en de 11 gratis credits die je elke maand krijgt, zijn genoeg voor twee.',
    },
    {
      question: 'Hoeveel woorden kan mijn puzzel hebben?',
      answer: 'Van 5 tot 50, elk één woord van 2 tot 20 letters. Tussen 10 en 20 woorden past bij de meeste puzzels.',
    },
    {
      question: 'Kan ik namen of uitdrukkingen met een spatie gebruiken?',
      answer:
        'Niet zoals ze zijn: in elk vakje past één letter, dus een antwoord is één woord. Schrijf de uitdrukking aan elkaar (DENHAAG) en zeg dat in de hint, of kies een ander woord.',
    },
    {
      question: 'Schrijft een AI een deel van de puzzel?',
      answer:
        'Nee. De woorden en hints zijn van jou; de code past ze alleen in het raster. AI schrijft alleen de kant-en-klare puzzels op de rest van de site, waarover je meer leest in [kruiswoordpuzzel maken](/guides/kruiswoordpuzzel-maken).',
    },
  ],
  related: ['make', 'gift', 'vocabulary', 'any-language'],
}
