import type { Guide } from '../../types'

export const kruiswoordpuzzelVoorKinderen: Guide = {
  key: 'teachers',
  slug: 'kruiswoordpuzzel-voor-kinderen',
  title: 'Kruiswoordpuzzel voor kinderen en de klas: woordenschat oefenen en een werkblad printen',
  shortTitle: 'Kruiswoordpuzzels voor kinderen',
  metaTitle: 'Kruiswoordpuzzel voor kinderen en de klas, met antwoorden',
  description:
    'Een kruiswoordpuzzel voor kinderen of de klas: de juiste maat en het juiste niveau per leeftijd, woordenschat oefenen en een werkblad als pdf met antwoorden.',
  searchTerms: [
    'kruiswoordpuzzel voor kinderen',
    'kruiswoordpuzzel voor de klas',
    'kruiswoordpuzzel basisschool',
    'woordenschat oefenen',
    'kruiswoordpuzzel werkblad',
    'kruiswoordpuzzel printen met antwoorden',
    'kruiswoordraadsel voor kinderen',
    'kruiswoordpuzzel nt2',
    'kinderpuzzel kruiswoord',
    'kruiswoordpuzzel maken voor de klas',
  ],
  published: '2026-11-23',
  updated: '2026-12-08',
  intro: [
    'Een kruiswoordpuzzel voor kinderen is een van de dankbaarste werkvormen die er zijn. Hij herhaalt woordenschat zonder dat het als overhoring voelt, houdt een klas een duidelijk afgebakende tijd bezig en is voor de meeste kinderen gewoon leuk. Wie ooit heeft meegemaakt hoe stil groep 6 kan worden boven een puzzel, weet waar we het over hebben.',
    'Deze gids is voor leerkrachten, ouders en iedereen die met kinderen of taalleerders werkt. Je leest welke maat en welk niveau bij welke leeftijd passen, hoe je van een online puzzel een werkblad met antwoordblad maakt en hoe je kruiswoordpuzzels inzet bij het leren van een andere taal.',
  ],
  sections: [
    {
      id: 'waarom-kruiswoordpuzzels',
      heading: 'Waarom kruiswoordpuzzels zo goed werken in de klas',
      blocks: [
        {
          kind: 'p',
          text: 'Bij het oplossen moet je een woord afleiden uit zijn betekenis en het daarna letter voor letter goed spellen. Precies die twee stappen zorgen ervoor dat nieuwe woorden blijven hangen. De kruisingen geven er automatisch feedback bij: wie een woord verkeerd spelt, merkt dat uiterlijk bij het woord dat het kruist.',
        },
        {
          kind: 'list',
          items: [
            '**Woordenschat en spelling**: elk woord moet compleet en foutloos in het raster.',
            '**Begrijpend lezen**: elke hint is een korte tekst die je nauwkeurig moet lezen.',
            '**Wereldoriëntatie**: onderwerpen als aardrijkskunde en geschiedenis brengen vakbegrippen in het spel.',
            '**Samenwerken**: in tweetallen wordt over elk antwoord overlegd, en dat is vaak het leerzaamste deel.',
          ],
        },
      ],
    },
    {
      id: 'maat-per-leeftijd',
      heading: 'Welke maat en welk niveau bij welke leeftijd?',
      blocks: [
        {
          kind: 'p',
          text: 'Maat en niveau stel je los van elkaar in. Als vuistregel voor een kruiswoordpuzzel voor kinderen en jongeren:',
        },
        {
          kind: 'list',
          items: [
            '**Groep 4 tot en met 6**: maat Klein (9×9 vakjes, zo’n 8 tot 14 woorden) en niveau Makkelijk. De hints zijn rechtstreekse omschrijvingen van bekende woorden.',
            '**Groep 7 en 8**: Klein of Middel (13×13, 16 tot 24 woorden), niveau Makkelijk of Gemiddeld.',
            '**Middelbare school**: Middel of Groot (15×15, tot 34 woorden), niveau Gemiddeld of Moeilijk, graag met een vakonderwerp.',
          ],
        },
        {
          kind: 'tip',
          text: 'Los de puzzel voor de les zelf een keer op, of kijk in elk geval het antwoordblad door. Dan weet je welke woorden je vooraf even wilt bespreken en hoe lang de klas ongeveer nodig heeft.',
        },
        {
          kind: 'p',
          text: 'Voor jongere kinderen is het klassieke [kruiswoord](/crossword) meestal de beste keuze, omdat de hints rustig in een lijst staan. Oudere leerlingen vinden de snellere [Zweedse puzzel](/scanword) vaak leuker, zeker op een tablet.',
        },
      ],
    },
    {
      id: 'onderwerpen-voor-school',
      heading: 'Onderwerpen die aansluiten bij de les',
      blocks: [
        {
          kind: 'p',
          text: 'Er zijn twaalf [onderwerpen](/topics). Voor school zijn vooral [dieren](/topics/animals) en natuur handig bij natuuronderwijs, [aardrijkskunde](/topics/geography) en [geschiedenis](/topics/history) bij wereldoriëntatie, wetenschap bij biologie en natuurkunde, en beroepen bij loopbaanoriëntatie.',
        },
        {
          kind: 'p',
          text: 'Goed om te weten: bij een onderwerp worden de woorden en hints voor jou geschreven bij het gekozen onderwerp en niveau. Dat maakt deze puzzels ideaal voor herhaling en algemene woordenschat. Wil je juist een eigen woordenlijst overhoren, bijvoorbeeld de woorden van een bepaald hoofdstuk, dan past de [puzzelmaker voor leerkrachten](/custom/teachers) jouw woorden en hints in een raster, met een woordenlijst en oplossingen: zie [kruiswoordpuzzel voor woordenschat](/guides/kruiswoordpuzzel-woordenschat). Bij de onderwerppuzzels geldt bovendien dat elke nieuwe puzzel nieuwe woorden bevat, omdat je apparaat onthoudt welke het al heeft laten zien. Voor herhaling over meerdere weken is dat een echt voordeel.',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'Dier dat zijn huisje op zijn rug draagt', answer: 'slak' },
            { clue: 'Hoofdstad van België', answer: 'Brussel' },
            { clue: 'Hij schijnt ’s nachts aan de hemel', answer: 'maan' },
            { clue: 'Hij bakt brood en broodjes', answer: 'bakker' },
            { clue: 'Wit en koud, valt in de winter', answer: 'sneeuw' },
          ],
        },
      ],
    },
    {
      id: 'werkblad-pdf',
      heading: 'Van puzzel naar werkblad: pdf met antwoorden',
      blocks: [
        {
          kind: 'p',
          text: 'Elke puzzel kun je opslaan als pdf en kopiëren zoals elk ander werkblad. Zo werkt het:',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            'Maak de puzzel met het juiste onderwerp, de juiste maat en het juiste niveau.',
            'Kies in het puzzelmenu “Opslaan als pdf”.',
            'Kies het uiterlijk: Standaard, Kleurrijk of Zwart-wit. Zwart-wit is ideaal voor het kopieerapparaat.',
            'Laat “Mijn letters meenemen” uit, zodat het raster leeg blijft.',
            'Zet “Antwoorden toevoegen” aan. Het opgeloste raster komt dan op een eigen pagina, die je voor het kopiëren apart houdt.',
          ],
        },
        {
          kind: 'p',
          text: 'Het antwoordblad is ook handig om zelf te laten nakijken: leg het aan het eind van de les klaar of hang het op het bord, en de leerlingen controleren hun eigen werk.',
        },
      ],
    },
    {
      id: 'digitaal-in-de-klas',
      heading: 'Digitaal puzzelen: op de tablet, het digibord of thuis',
      blocks: [
        {
          kind: 'p',
          text: 'Werkt je klas met tablets of Chromebooks, deel de puzzel dan gewoon als link, bijvoorbeeld via de leeromgeving of de klassenapp. Iedereen krijgt precies hetzelfde raster met dezelfde hints, gratis en zonder account. Op een touchscreen verschijnt een toetsenbord met een eigen IJ-toets.',
        },
        {
          kind: 'list',
          items: [
            'Op het digibord lost de hele klas samen op, en elk kind mag een woord invullen.',
            'Als huiswerk openen de leerlingen de link thuis. Hun voortgang blijft op hun eigen apparaat bewaard.',
            'Twijfelt een leerling aan een woord, laat hem dan eerst de kruisende woorden nalopen en pas daarna “Controleer woord” gebruiken. Bij een wedstrijdje spreek je af dat niemand controleert.',
          ],
        },
      ],
    },
    {
      id: 'talen-leren-en-nt2',
      heading: 'Woordenschat oefenen in een andere taal, en NT2',
      blocks: [
        {
          kind: 'p',
          text: 'De puzzeltaal is altijd de taal van de site. Zet je de site via het taalmenu op Engels, Frans of Duits, dan krijg je een puzzel in die taal, met hints die rechtstreeks in die taal zijn geschreven en niet uit het Nederlands vertaald. Zo wordt een kruiswoordpuzzel een levendige woordenschatoefening bij de les Engels of Frans.',
        },
        {
          kind: 'p',
          text: 'Andersom werkt het net zo: wie Nederlands als tweede taal geeft, laat de cursisten een Nederlandse puzzel op niveau Makkelijk maken. Wat er bijzonder is aan Nederlandse puzzels, van de IJ tot de accenten, lees je in de gids over de [Nederlandse kruiswoordpuzzel](/guides/nederlandse-kruiswoordpuzzel).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Vanaf welke leeftijd zijn kruiswoordpuzzels geschikt voor kinderen?',
      answer:
        'Zodra een kind vlot leest en eenvoudige woorden kan spellen, meestal vanaf groep 4 of 5. Begin met maat Klein en niveau Makkelijk, en los de eerste puzzel het liefst samen op.',
    },
    {
      question: 'Kan ik een kruiswoordpuzzel printen met de antwoorden erbij?',
      answer:
        'Ja. Zet bij “Opslaan als pdf” de optie “Antwoorden toevoegen” aan. Het opgeloste raster komt op een eigen pagina en het puzzelblad zelf blijft leeg.',
    },
    {
      question: 'Kan ik mijn eigen woordenlijst invoeren?',
      answer:
        'Ja, met de [puzzelmaker voor leerkrachten](/custom/teachers): typ of plak je woorden met bij elk een hint, en elk woord krijgt een plek in het raster, met oplossingen en een woordenlijst als je dat wilt. De onderwerppuzzels in deze gids worden voor je geschreven en zijn geschikt voor herhaling en algemene woordenschat.',
    },
    {
      question: 'Hebben mijn leerlingen een account nodig?',
      answer:
        'Nee. Een gedeelde puzzel open je met een link, gratis en zonder account. Je eerste eigen puzzel van elke maand is ook gratis; daarna zijn er eenmalige creditpakketten zonder abonnement, zie [credits](/credits).',
    },
    {
      question: 'Wat als een hint niet geschikt is voor mijn klas?',
      answer:
        'Meld hem via “Meld een hint” in het puzzelmenu. Gemelde hints worden bekeken en uit de roulatie gehaald. Voor de les zelf maak je gewoon een nieuwe puzzel.',
    },
  ],
  related: ['make', 'vocabulary', 'solve', 'language-nl'],
}
