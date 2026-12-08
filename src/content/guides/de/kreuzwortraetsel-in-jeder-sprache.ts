import type { Guide } from '../../types'

export const kreuzwortraetselInJederSprache: Guide = {
  key: 'any-language',
  slug: 'kreuzwortraetsel-in-jeder-sprache',
  title: 'Kreuzworträtsel in jeder Sprache erstellen, von Türkisch und Polnisch bis Japanisch',
  shortTitle: 'Kreuzworträtsel in jeder Sprache',
  metaTitle: 'Kreuzworträtsel in jeder Sprache und Schrift erstellen',
  description:
    'Kreuzworträtsel in jeder Sprache und Schrift: mit Akzenten, auf Kyrillisch, Arabisch oder Georgisch, Buchstabe für Buchstabe. Zum Drucken oder online teilen.',
  searchTerms: [
    'kreuzworträtsel in anderen sprachen',
    'kreuzworträtsel auf türkisch erstellen',
    'kreuzworträtsel auf englisch erstellen',
    'mehrsprachiges kreuzworträtsel',
    'kreuzworträtsel fremdsprache',
    'kreuzworträtsel mit sonderzeichen',
    'crossword maker any language',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Die meisten Kreuzworträtsel-Generatoren rechnen mit dem englischen Alphabet: sechsundzwanzig Buchstaben, keine Umlaute, von links nach rechts. Wer in einer anderen Sprache schreibt, stößt schnell an Grenzen, vom fehlenden Ü über das polnische Ł bis zu einer Schrift, die gar nicht vorgesehen ist.',
    'Der [Kreuzworträtsel-Generator für eigene Wörter](/custom) geht den umgekehrten Weg. Du wählst die Sprache des Rätsels, jede beliebige, und die Wörter werden so in Kästchen zerlegt, wie diese Sprache sie schreibt. Dieser Ratgeber erklärt, was das für Akzente, Alphabete, Schriften von rechts nach links und das Tippen bedeutet und wie du in deiner Sprache ein sauberes Ergebnis bekommst.',
  ],
  sections: [
    {
      id: 'sprache-waehlen',
      heading: 'Die Sprache des Rätsels wählen',
      blocks: [
        {
          kind: 'p',
          text: 'Im Generator steht **Sprache des Rätsels** ganz oben, unabhängig von der Sprache der Website. Die dreiunddreißig Sprachen der Website stehen oben in der Liste, darunter folgen rund hundert weitere mit Namen, von Türkisch und Georgisch bis Amharisch und Khmer, und für jede andere Sprache, die dein Browser kennt, kannst du ihren Code eintippen.',
        },
        {
          kind: 'p',
          text: 'Die Sprache entscheidet drei Dinge: wie ein Wort in Kästchen zerlegt wird, wie die Buchstaben angezeigt werden (als Großbuchstaben, wo die Sprache welche hat) und in welche Richtung das Rätsel läuft. Wähl sie, bevor du die Wörter eintippst, damit die Prüfungen dieselbe Sprache sprechen wie deine Liste.',
        },
      ],
    },
    {
      id: 'buchstaben-und-kaestchen',
      heading: 'Ein Buchstabe, ein Kästchen: Umlaute, Akzente und Schriften',
      blocks: [
        {
          kind: 'p',
          text: 'Für die Sprachen der Website folgt der Generator den Rätselregeln der jeweiligen Sprache. Im Deutschen bekommen Ä, Ö und Ü je ein eigenes Kästchen, und ß wird wie im Rätselheft zu SS. Im Spanischen ist ñ ein eigener Buchstabe, im Russischen wird ё als е geschrieben, wie es Rätselautoren tun, und im Armenischen belegt ու ein einziges Kästchen.',
        },
        {
          kind: 'p',
          text: 'Für jede andere Sprache ist jedes geschriebene Zeichen ein Kästchen, Zeichen und Akzente eingeschlossen. Eine Silbe in Gujarati oder Telugu mit ihrem Vokalzeichen ist ein Kästchen, so wie Lesende sie sehen. Türkisch hält das i mit und ohne Punkt auseinander, und Großbuchstaben folgen den türkischen Regeln (aus i wird İ). Georgisch, das keine Großbuchstaben kennt, erscheint so, wie es geschrieben wird.',
        },
        {
          kind: 'list',
          items: [
            '**Längen zählen Kästchen, nicht Tastendrücke.** Ein Wort aus fünf Buchstaben mit Akzenten hat fünf Kästchen.',
            '**Ein Wort, nur Buchstaben.** Leerzeichen, Bindestriche, Apostrophe und Ziffern werden abgelehnt, prüf also zusammengesetzte Wörter.',
            '**Wörter müssen Buchstaben teilen, um sich zu kreuzen.** In einer Sprache mit vielen Buchstabenformen helfen Wörter mit häufigen Buchstaben dem Gitter.',
          ],
        },
      ],
    },
    {
      id: 'rechts-nach-links',
      heading: 'Sprachen, die von rechts nach links laufen',
      blocks: [
        {
          kind: 'p',
          text: 'Arabisch, Hebräisch, Persisch, Urdu und andere Sprachen mit Schreibrichtung von rechts nach links werden auch so angeordnet: Waagerechte Wörter beginnen rechts, die Fragenlisten laufen in der Richtung der Sprache, und das gedruckte Blatt ist passend gespiegelt. Buchstaben werden in ihrer Grundform gespeichert, die Formen, die arabische Buchstaben innerhalb eines Wortes annehmen, spielen für das Gitter also keine Rolle.',
        },
      ],
    },
    {
      id: 'tippen-und-loesen',
      heading: 'Wörter eintippen und lösen',
      blocks: [
        {
          kind: 'p',
          text: 'Für die Liste nimmst du deine eigene Tastatur für die Sprache oder fügst die Wörter aus einem Dokument oder einer Tabelle ein. Wird ein veröffentlichtes Rätsel in einer der Sprachen der Website gelöst, erscheint auf dem Touchscreen eine Bildschirmtastatur mit den Buchstaben dieser Sprache. Für jede andere Sprache öffnet ein Eingabefeld die Tastatur des Handys oder Computers, Eingabemethoden eingeschlossen, und jedes Zeichen wandert ins nächste Kästchen.',
        },
        {
          kind: 'tip',
          text: 'Füg auf dem Handy vor dem Lösen die Tastatur der Sprache in den Systemeinstellungen hinzu. Auch japanische und chinesische Eingabemethoden funktionieren: Bestätige die Zeichen, und sie landen eins nach dem anderen im Gitter.',
        },
      ],
    },
    {
      id: 'drucken',
      heading: 'Drucken in deiner Schrift',
      blocks: [
        {
          kind: 'p',
          text: 'Das PDF bringt die Schriftarten für die verwendeten Schriften mit, geladen nur dann, wenn ein Blatt sie braucht: Latein mit allen Akzenten, Kyrillisch, Griechisch, Armenisch, Georgisch, Arabisch, Hebräisch, die Schriften Indiens, Thai, Laotisch, Khmer, Äthiopisch, Chinesisch, Japanisch, Koreanisch und mehr. Enthält ein Rätsel Zeichen einer Schrift, die der Druck noch nicht darstellen kann, sagt der Druckdialog es dir, bevor etwas abgebucht wird. Ein solches Rätsel lässt sich trotzdem veröffentlichen und online lösen.',
        },
        {
          kind: 'p',
          text: 'Erstellen und Bearbeiten sind in jeder Sprache kostenlos; jeder Druck und jede Veröffentlichung kostet 5 Guthabenpunkte, und die Gratispunkte jeden Monat reichen für zwei. Die Schritt-für-Schritt-Anleitung zum Generator steht im Ratgeber [Kreuzworträtsel mit eigenen Wörtern](/guides/kreuzwortraetsel-mit-eigenen-woertern).',
        },
      ],
    },
    {
      id: 'ideen',
      heading: 'Ideen für Kreuzworträtsel in anderen Sprachen',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Zum Sprachenlernen**: Antworten in der Sprache, die du lernst, Fragen in deiner. Der [Generator für Sprachlernende](/custom/learners) ist genau darauf eingestellt.',
            '**Für die Familie**: ein Geburtstagsrätsel auf Türkisch, Polnisch oder Russisch für die Großeltern, mit Fragen über die Familie. Siehe [Kreuzworträtsel als Geschenk](/guides/kreuzwortraetsel-als-geschenk).',
            '**Für Herkunftssprachenunterricht und Volkshochschule**: Vokabeln aus dem Kurs in Arabisch, Griechisch oder Ukrainisch, gedruckt für die nächste Stunde.',
            '**Für eine Sprache mit wenigen Rätseln**: Viele Sprachen haben gar keine gedruckte Rätseltradition. Dein Rätsel könnte eines der ersten sein.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'In welchen Sprachen kann ich ein Kreuzworträtsel erstellen?',
      answer:
        'In jeder. Die dreiunddreißig Sprachen der Website folgen ihren eigenen Rätselregeln, jede andere Sprache wird Zeichen für Zeichen in Kästchen zerlegt, so wie sie geschrieben wird.',
    },
    {
      question: 'Zählen Akzente und Sonderzeichen als eigene Kästchen?',
      answer:
        'Ein Buchstabe mit Akzent belegt ein Kästchen, wie jeder andere. In den Sprachen der Website entscheiden deren Rätselregeln: Im Deutschen hat Ü ein eigenes Kästchen, ß wird zu SS.',
    },
    {
      question: 'Kann ich ein Kreuzworträtsel auf Arabisch oder Hebräisch machen?',
      answer: 'Ja. Sprachen, die von rechts nach links laufen, werden auch so angeordnet und gedruckt, die Fragenlisten folgen der Richtung der Sprache.',
    },
    {
      question: 'Dürfen die Fragen in einer anderen Sprache sein als die Antworten?',
      answer:
        'Ja. Nur die Antworten müssen in der Sprache des Rätsels stehen, die Fragen können in jeder Sprache sein. Das ist der übliche Aufbau eines [Vokabel-Kreuzworträtsels](/guides/vokabel-kreuzwortraetsel).',
    },
  ],
  related: ['own-words', 'vocabulary', 'gift'],
}
