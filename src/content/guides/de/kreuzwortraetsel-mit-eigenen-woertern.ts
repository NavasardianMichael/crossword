import type { Guide } from '../../types'

export const kreuzwortraetselMitEigenenWoertern: Guide = {
  key: 'own-words',
  slug: 'kreuzwortraetsel-mit-eigenen-woertern',
  title: 'Kreuzworträtsel mit eigenen Wörtern erstellen: Schritt für Schritt zum persönlichen Rätsel',
  shortTitle: 'Kreuzworträtsel mit eigenen Wörtern',
  metaTitle: 'Kreuzworträtsel mit eigenen Wörtern erstellen',
  description:
    'Kreuzworträtsel mit eigenen Wörtern und Fragen erstellen: Liste eintippen oder einfügen, Gitter bauen, Titel ergänzen, als PDF drucken oder per Link teilen.',
  searchTerms: [
    'kreuzworträtsel mit eigenen wörtern erstellen',
    'kreuzworträtsel selbst erstellen mit eigenen fragen',
    'eigenes kreuzworträtsel erstellen',
    'kreuzworträtsel generator eigene wörter',
    'persönliches kreuzworträtsel',
    'kreuzworträtsel aus wortliste',
    'kreuzwortraetsel eigene woerter',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Manchmal müssen es deine eigenen Wörter sein: die Vokabeln dieser Woche, die Namen aller Gäste auf dem Geburtstag, die Orte der letzten Radtour oder die Insider aus dem Büro. Ein Kreuzworträtsel aus deiner eigenen Liste sagt etwas, das kein fertiges Rätsel sagen kann, und wer es löst, merkt sofort, dass es für sie oder ihn gemacht wurde.',
    'Dieser Ratgeber führt dich durch den [Kreuzworträtsel-Generator für eigene Wörter](/custom), von der leeren Seite bis zum fertigen Rätsel: Sprache und Format wählen, Wörter und Fragen eingeben, das Gitter bauen, Titel und Nachricht ergänzen und das Ergebnis drucken oder als Seite teilen, die andere online lösen.',
  ],
  sections: [
    {
      id: 'gute-wortliste',
      heading: 'Bevor du loslegst: eine gute Wortliste',
      blocks: [
        {
          kind: 'p',
          text: 'Ein Kreuzworträtsel ist nur so gut wie seine Wörter, also nimm dir eine Minute für die Liste, bevor du sie eintippst. Der Generator nimmt **5 bis 50 Wörter**, jedes **ein einzelnes Wort mit 2 bis 20 Buchstaben**: keine Leerzeichen, Bindestriche, Apostrophe oder Ziffern, denn in jedes Kästchen kommt genau ein Buchstabe. Schreib eine Wortgruppe zusammen (KÖLNERDOM) oder nimm gleich ein einzelnes Wort.',
        },
        {
          kind: 'list',
          items: [
            '**Mische die Längen.** Lange Wörter geben dem Gitter ein Rückgrat und kreuzen viele andere, kurze füllen die Lücken.',
            '**Achte auf die Buchstaben.** Wörter kreuzen sich an einem gemeinsamen Buchstaben. Ein Wort aus lauter seltenen Buchstaben wie QUIZ lässt sich schwer unterbringen, häufige Buchstaben wie E, N, R und S helfen.',
            '**10 bis 20 Wörter** sind für die meisten Rätsel eine angenehme Größe: genug, damit es sich vollständig anfühlt, und kurz genug, um es in einem Rutsch zu lösen.',
          ],
        },
        {
          kind: 'tip',
          text: 'Deutsche Wörter dürfen lang sein, und das ist ein Vorteil: Zusammengesetzte Wörter wie GEBURTSTAGSKUCHEN sind ein ideales Rückgrat. Ä, Ö und Ü bekommen je ein Kästchen, ß wird wie im Rätselheft zu SS.',
        },
      ],
    },
    {
      id: 'sprache-und-format',
      heading: 'Schritt 1: Sprache und Format wählen',
      blocks: [
        {
          kind: 'p',
          text: 'Die **Sprache des Rätsels** stellst du unabhängig von der Sprache der Website ein. Du kannst also auf der deutschen Seite ein englisches oder türkisches Kreuzworträtsel bauen. Es geht jede Sprache, nicht nur die dreiunddreißig der Website, und die Buchstaben werden so gezählt, wie die Sprache sie schreibt. Mehr dazu im Ratgeber [Kreuzworträtsel in jeder Sprache](/guides/kreuzwortraetsel-in-jeder-sprache).',
        },
        {
          kind: 'p',
          text: 'Dann wählst du die Form. Beim **klassischen Kreuzworträtsel** sind die Kästchen nummeriert, die Fragen stehen waagerecht und senkrecht neben dem Gitter und dürfen bis zu 120 Zeichen lang sein. Beim **Schwedenrätsel** steht jede Frage im Gitter, mit einem Pfeil zur Antwort. Das sieht lebendig aus, verlangt aber kurze Fragen mit höchstens 24 Zeichen und vor jedem Wort ein Fragefeld. Im Zweifel fängst du mit dem klassischen an.',
        },
      ],
    },
    {
      id: 'woerter-und-fragen',
      heading: 'Schritt 2: Wörter und Fragen eingeben',
      blocks: [
        {
          kind: 'p',
          text: 'Tipp jede Antwort mit ihrer Frage in eine Zeile oder hol dir eine Liste, die du schon hast. **Liste einfügen** nimmt ein Paar pro Zeile, getrennt durch einen Tabulator (wie beim Kopieren aus Excel oder Google Tabellen), einen Strich mit Leerzeichen davor und danach oder einen Doppelpunkt, und zeigt dir vor dem Übernehmen, was es verstanden hat. **Datei hochladen** liest die ersten beiden Spalten einer CSV- oder Excel-Datei und erkennt eine Kopfzeile von selbst.',
        },
        {
          kind: 'p',
          text: 'Jede Zeile wird schon beim Tippen geprüft: Ein Wort mit Leerzeichen, ein doppeltes Wort, eine fehlende oder zu lange Frage wird sofort markiert. Enthält eine Frage ihre eigene Antwort, gibt es einen freundlichen Hinweis, denn das verrät die Lösung.',
        },
        {
          kind: 'compare',
          weak: 'Obst (5 Buchstaben)',
          strong: 'Wächst am Baum und landet im Strudel (5 Buchstaben)',
        },
        {
          kind: 'p',
          text: 'Eine gute Frage führt zu genau einer Antwort. Passen mehrere Wörter, ergänze ein Detail: einen Ort, einen Zweck oder eine Erinnerung, die du mit den Lösenden teilst.',
        },
      ],
    },
    {
      id: 'gitter-bauen',
      heading: 'Schritt 3: Das Gitter bauen',
      blocks: [
        {
          kind: 'p',
          text: 'Tipp auf **Gitter bauen**, und jedes Wort bekommt seinen Platz. Das Gitter wächst, bis alle untergebracht sind. Mit **Mischen** bekommst du eine neue Anordnung, so oft du willst und kostenlos. In der Vorschau stehen die Antworten bereits im Gitter, so wie nur du sie siehst.',
        },
        {
          kind: 'p',
          text: 'Teilt ein Wort mit keinem anderen einen Buchstaben, nennt der Generator es dir vor dem Bauen: Füg ein Wort hinzu, das eine Brücke schlägt, oder tausch es aus. Selten passt ein Wort trotzdem nicht hinein. Meist hilft dann ein verbindendes Wort, erneutes Mischen oder der Wechsel vom Schwedenrätsel zum klassischen Format.',
        },
      ],
    },
    {
      id: 'feinschliff',
      heading: 'Schritt 4: Titel und Feinschliff',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Titel und Anleitung**: worum es im Rätsel geht und wie man es löst, sichtbar über dem Gitter.',
            '**Wortliste**: zeigt alle Antworten unter dem Rätsel an. Das macht es deutlich leichter und passt gut für Kinder und Einsteiger.',
            '**Lösungsseite**: hängt dem PDF eine letzte Seite mit dem gelösten Gitter an.',
            '**Prüfen und Aufdecken**: ob die Lösenden online Buchstaben prüfen oder Wörter aufdecken dürfen (für sie immer kostenlos).',
            '**Nachricht nach dem Lösen**: erscheint, sobald der letzte Buchstabe sitzt, perfekt für ein [Geschenk](/guides/kreuzwortraetsel-als-geschenk).',
          ],
        },
        {
          kind: 'tip',
          text: 'Alles, was du eintippst, wird laufend gespeichert, in diesem Browser und, sobald du angemeldet bist, in deinem Konto. Du kannst die Seite also schließen und später weitermachen, auch auf einem anderen Gerät. Rätsel, die du vor der Anmeldung angefangen hast, wandern mit ins Konto.',
        },
      ],
    },
    {
      id: 'drucken-oder-teilen',
      heading: 'Schritt 5: Drucken oder teilen',
      blocks: [
        {
          kind: 'p',
          text: '**Drucken** erzeugt ein PDF mit dem leeren Gitter, den Fragen und, falls eingeschaltet, der Wortliste und der Lösungsseite. **Veröffentlichen** erzeugt eine Seite, die jeder im Browser löst, am Handy wie am Computer, ohne Konto. Du bekommst einen Link zum Verschicken und siehst, wer das Rätsel gelöst hat und wie schnell. Änderst du das Rätsel später und veröffentlichst erneut, bleibt der Link derselbe.',
        },
        {
          kind: 'p',
          text: 'Erstellen, Bearbeiten und Gitterbauen sind kostenlos. Jeder Druck und jede Veröffentlichung kostet 5 Guthabenpunkte, und die 11 Gratispunkte, die es jeden Monat gibt, reichen für zwei (siehe [Guthaben](/credits)). Bist du angemeldet und ist deine E-Mail-Adresse bestätigt, kannst du ein veröffentlichtes Rätsel auch öffentlich machen. Ab 10 Wörtern und 3 Lösenden, ohne offene Meldungen, kommt es in die [Galerie](/custom/gallery) der Rätsel, die andere gebaut haben.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Ist ein Kreuzworträtsel mit eigenen Wörtern kostenlos?',
      answer:
        'Erstellen, Bearbeiten und Gitterbauen sind kostenlos, so oft du willst. Ein PDF-Druck oder eine veröffentlichte Seite kostet jeweils 5 Guthabenpunkte, und die Gratispunkte, die du jeden Monat bekommst, reichen für zwei.',
    },
    {
      question: 'Wie viele Wörter darf mein Kreuzworträtsel haben?',
      answer: 'Zwischen 5 und 50, jedes ein einzelnes Wort mit 2 bis 20 Buchstaben. Für die meisten Rätsel passen 10 bis 20 Wörter.',
    },
    {
      question: 'Gehen auch Wortgruppen oder Namen mit Leerzeichen?',
      answer:
        'Nicht so, wie sie sind: In jedes Kästchen kommt ein Buchstabe, eine Antwort ist also ein Wort. Schreib die Wortgruppe zusammen (SANKTPAULI) und sag es in der Frage, oder wähl ein einzelnes Wort.',
    },
    {
      question: 'Schreibt eine KI etwas davon?',
      answer:
        'Nein. Wörter und Fragen kommen von dir, der Code ordnet sie nur im Gitter an. Die KI schreibt nur die fertigen Rätsel auf dem Rest der Website, wie im Ratgeber [Kreuzworträtsel erstellen](/guides/kreuzwortraetsel-erstellen) beschrieben.',
    },
  ],
  related: ['make', 'gift', 'vocabulary', 'any-language'],
}
