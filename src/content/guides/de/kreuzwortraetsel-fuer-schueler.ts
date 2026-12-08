import type { Guide } from '../../types'

export const kreuzwortraetselFuerSchueler: Guide = {
  key: 'teachers',
  slug: 'kreuzwortraetsel-fuer-schueler',
  title: 'Kreuzworträtsel für Schüler und Kinder: im Unterricht einsetzen und als Arbeitsblatt drucken',
  shortTitle: 'Kreuzworträtsel für Schüler',
  metaTitle: 'Kreuzworträtsel für Schüler: Unterricht und Arbeitsblatt',
  description:
    'Kreuzworträtsel für Schüler und Kinder: passende Größe und Schwierigkeit je Alter, Ideen für den Unterricht und das Arbeitsblatt als PDF mit Lösung.',
  searchTerms: [
    'kreuzworträtsel für schüler',
    'kreuzworträtsel für kinder',
    'kreuzworträtsel für den unterricht',
    'kreuzworträtsel arbeitsblatt',
    'kreuzworträtsel pdf mit lösung',
    'kreuzworträtsel grundschule',
    'kreuzworträtsel zum ausdrucken für kinder',
    'kreuzworträtsel daf',
    'kreuzwortraetsel fuer schueler',
    'kreuzworträtsel lehrer',
  ],
  published: '2026-11-23',
  updated: '2026-12-08',
  intro: [
    'Ein Kreuzworträtsel für Schüler ist eines der dankbarsten Werkzeuge im Unterricht. Es wiederholt Wortschatz, ohne nach Abfrage auszusehen, es beschäftigt eine Klasse für eine klar begrenzte Zeit, und es macht den meisten Kindern schlicht Spaß. Wer schon einmal erlebt hat, wie still eine fünfte Klasse über einem Rätsel werden kann, weiß, wovon die Rede ist.',
    'Dieser Ratgeber richtet sich an Lehrkräfte, Eltern und alle, die mit Kindern oder Sprachlernenden arbeiten. Er zeigt, welche Größe und Schwierigkeit für welches Alter passen, wie aus einem Online-Rätsel ein Arbeitsblatt mit Lösungsblatt wird und wie du Kreuzworträtsel im Fremdsprachenunterricht einsetzt.',
  ],
  sections: [
    {
      id: 'warum-kreuzwortraetsel',
      heading: 'Warum Kreuzworträtsel im Unterricht funktionieren',
      blocks: [
        {
          kind: 'p',
          text: 'Beim Lösen muss man ein Wort aus seiner Bedeutung erschließen und es dann Buchstabe für Buchstabe richtig schreiben. Genau diese beiden Schritte sind es, die Wortschatz festigen. Die Kreuzungen geben dabei eine eingebaute Rückmeldung: Wer ein Wort falsch schreibt, merkt es spätestens beim Querwort.',
        },
        {
          kind: 'list',
          items: [
            '**Wortschatz und Rechtschreibung**: Jedes Wort muss vollständig und korrekt ins Gitter.',
            '**Leseverstehen**: Die Frage ist ein kurzer Text, den man genau lesen muss.',
            '**Allgemeinwissen**: Themen wie Geografie oder Geschichte bringen Fachbegriffe ins Spiel.',
            '**Zusammenarbeit**: Zu zweit gelöst, wird über jede Antwort verhandelt, und das ist oft der lehrreichste Teil.',
          ],
        },
      ],
    },
    {
      id: 'groesse-nach-alter',
      heading: 'Welche Größe und Schwierigkeit für welches Alter?',
      blocks: [
        {
          kind: 'p',
          text: 'Größe und Schwierigkeit stellst du getrennt ein. Als Faustregel für ein Kreuzworträtsel für Kinder und Jugendliche:',
        },
        {
          kind: 'list',
          items: [
            '**Grundschule**: Größe Klein (9×9 Felder, etwa 8 bis 14 Wörter) und Schwierigkeit Leicht. Die Fragen sind direkte Umschreibungen geläufiger Wörter.',
            '**Unterstufe**: Klein oder Mittel (13×13 Felder, 16 bis 24 Wörter), Schwierigkeit Leicht oder Mittel.',
            '**Mittel- und Oberstufe**: Mittel oder Groß (15×15 Felder, bis 34 Wörter), Schwierigkeit Mittel oder Schwer, gern mit einem Fachthema.',
          ],
        },
        {
          kind: 'tip',
          text: 'Löse das Rätsel vor der Stunde einmal selbst oder wirf zumindest einen Blick auf das Lösungsblatt. So weißt du, welche Wörter du vorher kurz besprechen solltest, und kannst einschätzen, wie lange die Klasse braucht.',
        },
        {
          kind: 'p',
          text: 'Für jüngere Kinder ist das klassische [Kreuzworträtsel](/crossword) meist die bessere Wahl, weil die Fragen in Ruhe in einer Liste stehen. Ältere Schüler mögen oft das schnellere [Schwedenrätsel](/scanword), vor allem auf dem Tablet.',
        },
      ],
    },
    {
      id: 'themen-fuer-die-schule',
      heading: 'Themen, die zum Lehrplan passen',
      blocks: [
        {
          kind: 'p',
          text: 'Es gibt zwölf [Themen](/topics). Für die Schule eignen sich besonders [Tiere](/topics/animals) und Natur im Sachunterricht, [Geografie](/topics/geography) und [Geschichte](/topics/history) in den Gesellschaftsfächern, Wissenschaft für Biologie, Physik und Chemie sowie Berufe für die Berufsorientierung.',
        },
        {
          kind: 'p',
          text: 'Gut zu wissen: Bei diesen Themenrätseln werden Wörter und Fragen zum gewählten Thema und zur Schwierigkeit geschrieben. Das macht sie ideal für Wiederholung, Stundeneinstieg und allgemeinen Wortschatz. Willst du dagegen eine bestimmte Wortliste abfragen, etwa die Vokabeln einer Lektion, bringt der [Generator für Lehrkräfte](/custom/teachers) deine eigenen Wörter und Fragen ins Gitter, mit Wortliste und Lösungsseite: siehe [Vokabel-Kreuzworträtsel](/guides/vokabel-kreuzwortraetsel). Bei den Themenrätseln kommen in jedem neuen Rätsel neue Wörter, weil sich dein Gerät merkt, welche es schon gezeigt hat. Für die Wiederholung über mehrere Wochen ist das ein echter Vorteil.',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'Tier, das sein Haus auf dem Rücken trägt', answer: 'Schnecke' },
            { clue: 'Hauptstadt von Deutschland', answer: 'Berlin' },
            { clue: 'Sie leuchtet nachts am Himmel und hat Phasen', answer: 'Mond' },
            { clue: 'Er backt Brot und Brötchen', answer: 'Bäcker' },
            { clue: 'Gefrorenes Wasser', answer: 'Eis' },
          ],
        },
      ],
    },
    {
      id: 'arbeitsblatt-pdf',
      heading: 'Vom Rätsel zum Arbeitsblatt: PDF mit Lösung',
      blocks: [
        {
          kind: 'p',
          text: 'Jedes Rätsel lässt sich als PDF speichern und wie ein gewöhnliches Arbeitsblatt kopieren. So gehst du vor:',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            'Erstelle das Rätsel mit passendem Thema, Größe und Schwierigkeit.',
            'Öffne im Rätselmenü „Als PDF speichern“.',
            'Wähle das Aussehen: Standard, Bunt oder Schwarz-Weiß. Schwarz-Weiß ist ideal für den Kopierer.',
            'Lass „Meine Buchstaben mitnehmen“ aus, damit das Gitter leer bleibt.',
            'Schalte „Lösungen anhängen“ ein. Das gelöste Gitter steht dann auf einer eigenen Seite, die du vor dem Kopieren abtrennst.',
          ],
        },
        {
          kind: 'p',
          text: 'Das Lösungsblatt eignet sich auch für die Selbstkontrolle: Leg es am Ende der Stunde aus oder häng es an die Tafel, und die Schüler vergleichen selbst.',
        },
      ],
    },
    {
      id: 'digital-im-unterricht',
      heading: 'Digital lösen: am Tablet, am Smartboard, zu Hause',
      blocks: [
        {
          kind: 'p',
          text: 'Wenn die Klasse mit Tablets arbeitet, teilst du das Rätsel einfach als Link, etwa über die Lernplattform oder den Klassenchat. Alle bekommen genau dasselbe Gitter mit denselben Fragen, kostenlos und ohne Anmeldung. Auf dem Touchscreen erscheint eine Tastatur mit Ä, Ö und Ü.',
        },
        {
          kind: 'list',
          items: [
            'Am Smartboard löst die ganze Klasse gemeinsam, jedes Kind darf ein Wort eintragen.',
            'Als Hausaufgabe öffnen die Schüler den Link zu Hause. Der Fortschritt bleibt auf ihrem Gerät gespeichert.',
            'Mit „Wort prüfen“ sehen Schüler, ob in einem unsicheren Wort ein Buchstabe falsch ist. Für Übungsphasen ideal, für einen Wettbewerb eher tabu.',
          ],
        },
      ],
    },
    {
      id: 'fremdsprachen-und-daf',
      heading: 'Kreuzworträtsel im Fremdsprachenunterricht und für DaF',
      blocks: [
        {
          kind: 'p',
          text: 'Die Rätselsprache ist immer die Sprache der Seite. Stellst du die Seite im Sprachmenü auf Englisch, Französisch oder Spanisch um, entsteht ein Rätsel in dieser Sprache, mit Fragen, die direkt in ihr geschrieben und nicht aus dem Deutschen übersetzt sind. Das macht das Kreuzworträtsel zu einer lebendigen Vokabelübung für den Englisch- oder Französischunterricht.',
        },
        {
          kind: 'p',
          text: 'Umgekehrt funktioniert es genauso: Wer Deutsch als Fremdsprache unterrichtet, gibt den Lernenden ein deutsches Rätsel der Stufe Leicht. Mehr über die Besonderheiten deutscher Rätsel, von Umlauten bis ß, steht im Ratgeber [Kreuzworträtsel auf Deutsch](/guides/kreuzwortraetsel-auf-deutsch).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Ab welchem Alter eignen sich Kreuzworträtsel für Kinder?',
      answer:
        'Sobald ein Kind sicher liest und einfache Wörter schreiben kann, meist ab der zweiten oder dritten Klasse. Fang mit der Größe Klein und der Schwierigkeit Leicht an und löst das erste Rätsel am besten gemeinsam.',
    },
    {
      question: 'Kann ich ein Kreuzworträtsel als PDF mit Lösung ausdrucken?',
      answer:
        'Ja. Unter „Als PDF speichern“ schaltest du „Lösungen anhängen“ ein. Das gelöste Gitter kommt auf eine eigene Seite, das Rätselblatt bleibt leer.',
    },
    {
      question: 'Kann ich meine eigenen Vokabeln eingeben?',
      answer:
        'Ja, mit dem [Generator für Lehrkräfte](/custom/teachers): Tipp deine Wörter mit je einer Frage ein oder füg die Liste ein, und jedes Wort bekommt seinen Platz im Gitter, auf Wunsch mit Lösungsseite und Wortliste. Die Themenrätsel auf dieser Seite werden für dich geschrieben und eignen sich für Wiederholung und allgemeinen Wortschatz.',
    },
    {
      question: 'Brauchen meine Schüler ein Konto?',
      answer:
        'Nein. Ein geteiltes Rätsel lässt sich per Link öffnen, kostenlos und ohne Anmeldung. Dein erstes eigenes Rätsel jeden Monat ist ebenfalls kostenlos, danach gibt es einmalige Guthabenpakete ohne Abo, siehe [Guthaben](/credits).',
    },
    {
      question: 'Was tun, wenn eine Frage für meine Klasse nicht passt?',
      answer:
        'Melde sie über „Frage melden“ im Rätselmenü. Gemeldete Fragen werden geprüft und aussortiert. Für die Stunde selbst kannst du einfach ein neues Rätsel erstellen.',
    },
  ],
  related: ['make', 'vocabulary', 'solve', 'language-de'],
}
