import type { Guide } from '../../types'

export const kruiswoordpuzzelWoordenschat: Guide = {
  key: 'vocabulary',
  slug: 'kruiswoordpuzzel-woordenschat',
  title: 'Kruiswoordpuzzel voor woordenschat: maak er een van je eigen woordenlijst voor de klas',
  shortTitle: 'Woordenschatpuzzel voor de klas',
  metaTitle: 'Kruiswoordpuzzel woordenschat: van je eigen woordenlijst',
  description:
    'Maak van de woorden van een thema een kruiswoordpuzzel: hints die woorden laten ophalen, een werkblad met antwoorden of een link om online op te lossen.',
  searchTerms: [
    'kruiswoordpuzzel woordenschat',
    'woordenschat kruiswoordpuzzel maken',
    'kruiswoordpuzzel met eigen woorden voor de klas',
    'woordjes leren kruiswoordpuzzel',
    'kruiswoordpuzzel werkblad maken',
    'kruiswoordpuzzel engelse woordjes',
    'kruiswoordpuzzel nt2 maken',
    'vocabulary crossword nederlands',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Een woordenlijst op zich vraagt leerlingen om woorden te herkennen. Een kruiswoordpuzzel vraagt ze om elk woord op te halen uit de betekenis en het letter voor letter te spellen, terwijl de kruisende woorden meteen meekijken. Daarom is een puzzel met precies de woorden die je hebt behandeld een van de nuttigste werkbladen die je kunt uitdelen: voor de woordenschatlessen in groep 5, de Engelse woordjes in de brugklas of de begrippen bij aardrijkskunde.',
    'Deze gids laat zien hoe je de woordenlijst van een thema omzet in een puzzel met de [puzzelmaker voor leerkrachten](/custom/teachers): welke woorden je kiest, hoe je hints schrijft die iets leren en hoe je het resultaat gebruikt in de klas, op papier of online. Ouders die woordjes overhoren en wie zelf voor een toets leert, hebben er net zo goed iets aan.',
  ],
  sections: [
    {
      id: 'woorden-kiezen',
      heading: 'Kies de woorden',
      blocks: [
        {
          kind: 'p',
          text: 'Neem de woorden van één thema, één tekst of één week lessen, zodat de puzzel één onderwerp herhaalt. **Tien tot twintig woorden** passen prima in één les; de maker neemt 5 tot 50. Elk antwoord moet één woord zijn met alleen letters, dus een Engels phrasal verb als give up of een begrip van twee woorden heeft een andere vorm nodig: één woord, of de twee woorden aan elkaar met een opmerking in de hint. Let ook op apostrofs: niet foto’s maar foto.',
        },
        {
          kind: 'list',
          items: [
            '**Houd de kernwoorden lang.** Lange woorden kruisen veel andere en houden het raster bij elkaar.',
            '**Voeg een paar korte, makkelijke woorden toe** zodat zwakkere lezers er ook in komen.',
            '**Spellingwoorden werken ook:** de hint is een zin met een gat, het antwoord is het woord dat gespeld moet worden. Een mooie oefening voor ei- en ij-woorden: in een Nederlandse puzzel staat de IJ in één vakje, de EI in twee.',
          ],
        },
      ],
    },
    {
      id: 'hints-die-leren',
      heading: 'Schrijf hints die iets leren',
      blocks: [
        {
          kind: 'p',
          text: 'Je hint bepaalt wat de puzzel oefent. Een omschrijving oefent de betekenis; een zin met een gat oefent het gebruik; een vertaling oefent een vreemde taal; een synoniem of tegenstelling breidt de woordenschat rond het woord uit. Wissel de soorten af, dan blijft de puzzel boeiend.',
        },
        {
          kind: 'compare',
          weak: 'Weer (8 letters)',
          strong: 'Regen, sneeuw of hagel die uit de wolken valt (8 letters)',
        },
        {
          kind: 'p',
          text: 'Zo kunnen hints eruitzien bij een les over de waterkringloop:',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'Water wordt gas als de zon het verwarmt', answer: 'verdamping' },
            { clue: 'Hier zit het meeste water van de aarde', answer: 'oceaan' },
            { clue: 'Water dat diep in de bodem zit', answer: 'grondwater' },
            { clue: 'Het tegenovergestelde van bevriezen (ijs in de zon)', answer: 'smelten' },
            { clue: 'Waterdamp die je aan de hemel ziet drijven', answer: 'wolk' },
          ],
        },
        {
          kind: 'tip',
          text: 'Schrijf de hint zoals je het woord in de les hebt uitgelegd. Dan halen leerlingen jouw uitleg op, niet die van het woordenboek, en is de puzzel meteen een check van wat ze begrepen hebben.',
        },
      ],
    },
    {
      id: 'puzzel-maken',
      heading: 'Maak de puzzel in een paar minuten',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Open de [maker voor leerkrachten](/custom/teachers): die begint met een klassiek kruiswoord, met oplossingen en woordenlijst aan en controleren en tonen uit voor puzzelaars. Alles kun je aanpassen.',
            'Plak je lijst, één woord met zijn hint per regel, rechtstreeks uit een spreadsheet of document, of upload een CSV- of Excel-bestand.',
            'Druk op **Raster bouwen** en daarna op **Husselen** tot je de indeling mooi vindt.',
            'Voeg een titel toe (‘Thema 4: de waterkringloop’) en een regel uitleg.',
            'Print de pdf, of publiceer de puzzel en deel de link.',
          ],
        },
        {
          kind: 'p',
          text: 'Zet de **Woordenlijst** uit voor een moeilijkere versie: leerlingen moeten elk woord dan zelf uit hun geheugen halen. Laat hem aan voor jongere groepen en leerlingen die steun nodig hebben, zodat de taak wordt om betekenis en woord te koppelen in plaats van alles uit het niets te bedenken.',
        },
      ],
    },
    {
      id: 'papier-of-online',
      heading: 'Op papier of online',
      blocks: [
        {
          kind: 'p',
          text: 'De **pdf** heeft het lege raster en de hints op de eerste pagina en, met oplossingen aan, het ingevulde raster op een laatste pagina om na te kijken. Hij komt in zwart-wit goed uit het kopieerapparaat van school. Elke kopie is hetzelfde, dus je kunt de antwoorden klassikaal bespreken.',
        },
        {
          kind: 'p',
          text: 'Een **gepubliceerde pagina** werkt voor huiswerk en lessen op afstand: leerlingen openen de link op telefoon, tablet of Chromebook, zonder account, en typen direct in het raster. Jij ziet wie de puzzel heeft opgelost en hoe lang dat duurde. Pas je de lijst aan en publiceer je opnieuw, dan blijft de link hetzelfde en beginnen leerlingen aan de nieuwe versie.',
        },
      ],
    },
    {
      id: 'ideeen-voor-de-les',
      heading: 'Ideeën voor woordenschatpuzzels',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Voorbereiden:** deel de puzzel met de woordenlijst aan uit voordat je aan een nieuwe tekst begint, zodat leerlingen de kernwoorden alvast tegenkomen.',
            '**Herhalen voor de toets:** dezelfde woorden, woordenlijst uit.',
            '**Leerlingen als puzzelmakers:** geef tweetallen tien woorden en laat ze zelf de hints schrijven en de puzzel maken voor een ander tweetal.',
            '**Talenlessen en NT2:** antwoorden in de taal die geleerd wordt, hints in het Nederlands, of andersom voor een moeilijkere versie. Zie de [maker voor taalleerders](/custom/learners).',
          ],
        },
        {
          kind: 'p',
          text: 'Maken en aanpassen is gratis; een afdruk of een gepubliceerde pagina kost elke keer 5 credits, en de 11 gratis credits van elke maand zijn genoeg voor twee. Liever een kant-en-klare puzzel over een onderwerp? Lees dan [kruiswoordpuzzels voor kinderen en de klas](/guides/kruiswoordpuzzel-voor-kinderen).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Kan ik een kruiswoordpuzzel maken van mijn eigen woordenlijst?',
      answer:
        'Ja. Plak of upload de lijst met een hint bij elk woord, en de maker past alle woorden in het raster. Je kunt de puzzel printen met oplossingen of delen als link.',
    },
    {
      question: 'Zit er bij de printbare puzzel een antwoordblad?',
      answer: 'Ja, als Oplossingen aan staat: de pdf eindigt dan met een pagina met het ingevulde raster. Op de pagina voor leerkrachten staat het meteen aan.',
    },
    {
      question: 'Kunnen leerlingen de puzzel zonder account oplossen?',
      answer: 'Ja. Iedereen met de link lost hem gratis in de browser op. Jij bepaalt of ze letters mogen controleren en tonen.',
    },
    {
      question: 'Kan ik een puzzel maken voor Engels, Frans of Duits?',
      answer: 'Ja, in elke taal en elk alfabet. De antwoorden staan in de taal van de puzzel, en de hints mogen in elke taal zijn, bijvoorbeeld in het Nederlands.',
    },
  ],
  related: ['teachers', 'own-words', 'any-language'],
}
