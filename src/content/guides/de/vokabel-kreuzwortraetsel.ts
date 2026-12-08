import type { Guide } from '../../types'

export const vokabelKreuzwortraetsel: Guide = {
  key: 'vocabulary',
  slug: 'vokabel-kreuzwortraetsel',
  title: 'Vokabel-Kreuzworträtsel für den Unterricht: aus deiner eigenen Wortliste erstellen',
  shortTitle: 'Vokabel-Kreuzworträtsel für den Unterricht',
  metaTitle: 'Vokabel-Kreuzworträtsel aus eigener Wortliste erstellen',
  description:
    'Mach aus der Vokabelliste einer Lektion ein Kreuzworträtsel: Fragen zum Erinnern, ein Arbeitsblatt mit Lösungsseite oder ein Link zum Online-Lösen.',
  searchTerms: [
    'vokabel kreuzworträtsel',
    'kreuzworträtsel vokabeln erstellen',
    'kreuzworträtsel lernwörter',
    'kreuzworträtsel englisch vokabeln',
    'kreuzworträtsel arbeitsblatt erstellen',
    'kreuzworträtsel für schüler erstellen',
    'kreuzworträtsel daz',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Eine Vokabelliste allein verlangt nur, Wörter wiederzuerkennen. Ein Kreuzworträtsel verlangt, jedes Wort aus seiner Bedeutung abzurufen und Buchstabe für Buchstabe richtig zu schreiben, und die Kreuzungen kontrollieren dabei gleich mit. Deshalb ist ein Kreuzworträtsel aus genau den Wörtern, die du unterrichtet hast, eines der nützlichsten Arbeitsblätter überhaupt.',
    'Dieser Ratgeber zeigt, wie du aus der Wortliste einer Lektion mit dem [Kreuzworträtsel-Generator für Lehrkräfte](/custom/teachers) ein Rätsel machst: welche Wörter sich eignen, wie Fragen aussehen, die etwas beibringen, und wie du das Ergebnis im Unterricht einsetzt, auf Papier oder online. Eltern, Nachhilfelehrkräfte und alle, die selbst Vokabeln lernen, kommen damit genauso gut zurecht.',
  ],
  sections: [
    {
      id: 'woerter-auswaehlen',
      heading: 'Die Wörter auswählen',
      blocks: [
        {
          kind: 'p',
          text: 'Nimm die Wörter aus einer Lektion, einem Text oder einer Unterrichtswoche, damit das Rätsel ein Thema wiederholt. **Zehn bis zwanzig Wörter** passen gut in eine Stunde; der Generator nimmt 5 bis 50. Jede Antwort muss ein einzelnes Wort aus Buchstaben sein. Ein englisches Phrasal Verb oder ein zweiteiliger Fachbegriff braucht also eine andere Form: ein einzelnes Wort oder beide Teile zusammengeschrieben, und die Frage sagt es dazu.',
        },
        {
          kind: 'list',
          items: [
            '**Die wichtigsten Wörter dürfen lang sein.** Lange Wörter kreuzen viele andere und halten das Gitter zusammen.',
            '**Ein paar kurze, leichte Wörter** geben schwächeren Lesern einen Einstieg.',
            '**Lernwörter für die Rechtschreibung funktionieren auch**: Die Frage ist ein Satz mit Lücke, die Antwort das Wort, das richtig geschrieben werden soll. Ob Fahrrad mit zwei R oder Maschine ohne ie, die Kreuzung verzeiht keinen Fehler.',
          ],
        },
      ],
    },
    {
      id: 'fragen-die-lehren',
      heading: 'Fragen, die etwas beibringen',
      blocks: [
        {
          kind: 'p',
          text: 'Die Frage entscheidet, was das Rätsel übt. Eine Definition übt die Bedeutung, ein Lückensatz den Gebrauch im Zusammenhang, eine Übersetzung die Fremdsprache, ein Synonym oder Gegenteil den Wortschatz rund um das Wort. Wer die Fragetypen mischt, hält das Rätsel spannend.',
        },
        {
          kind: 'compare',
          weak: 'Wetter (12 Buchstaben)',
          strong: 'Regen, Schnee, Graupel oder Hagel, der aus den Wolken fällt (12 Buchstaben)',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'Wasser wird zu Gas, wenn die Sonne es erwärmt', answer: 'Verdunstung' },
            { clue: 'Hier ist das meiste Wasser der Erde gespeichert', answer: 'Ozean' },
            { clue: 'Der Wasser… bringt das Wasser rund um den Planeten', answer: 'Kreislauf' },
            { clue: 'Gegenteil von Gefrieren, im Frühling beim Schnee zu sehen', answer: 'Schmelzen' },
          ],
        },
        {
          kind: 'tip',
          text: 'Schreib die Frage so, wie du das Wort im Unterricht erklärt hast. Dann erinnern sich die Schülerinnen und Schüler an deine Erklärung statt an ein Wörterbuch, und das Rätsel zeigt nebenbei, was angekommen ist.',
        },
      ],
    },
    {
      id: 'erstellen',
      heading: 'In wenigen Minuten erstellt',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Öffne den [Generator für Lehrkräfte](/custom/teachers): Er startet mit einem klassischen Kreuzworträtsel, Lösungsseite und Wortliste sind eingeschaltet, Prüfen und Aufdecken für die Lösenden ausgeschaltet.',
            'Füge deine Liste ein, ein Wort und seine Frage pro Zeile, direkt aus einer Tabelle oder einem Dokument, oder lade eine CSV- oder Excel-Datei hoch.',
            'Tipp auf **Gitter bauen** und dann so lange auf **Mischen**, bis dir die Anordnung gefällt.',
            'Ergänze einen Titel („Lektion 4: Der Wasserkreislauf“) und eine Zeile Anleitung.',
            'Druck das PDF aus oder veröffentliche das Rätsel und teile den Link.',
          ],
        },
        {
          kind: 'p',
          text: 'Schalte die **Wortliste** aus, wenn es schwerer sein soll: Dann müssen die Schülerinnen und Schüler jedes Wort aus dem Gedächtnis abrufen. Für jüngere Klassen und alle, die Unterstützung brauchen, lass sie an. Die Aufgabe ist dann, Bedeutung und Wort zuzuordnen, statt aus dem Nichts zu erinnern.',
        },
      ],
    },
    {
      id: 'papier-oder-online',
      heading: 'Auf Papier oder online',
      blocks: [
        {
          kind: 'p',
          text: 'Im **PDF** stehen auf der ersten Seite das leere Gitter und die Fragen; mit eingeschalteter Lösungsseite folgt am Ende das gelöste Gitter zum Korrigieren. Es lässt sich gut in Schwarz-Weiß auf dem Schulkopierer vervielfältigen. Alle Kopien sind gleich, ihr könnt die Lösungen also gemeinsam besprechen.',
        },
        {
          kind: 'p',
          text: 'Eine **veröffentlichte Seite** eignet sich für Hausaufgaben und Distanzunterricht: Die Klasse öffnet den Link am Handy, Tablet oder Computer, ohne Konto, und tippt direkt ins Gitter. Du siehst, wer es gelöst hat und wie lange es gedauert hat. Bearbeitest du die Liste und veröffentlichst erneut, bleibt der Link derselbe, und alle starten mit der neuen Fassung.',
        },
      ],
    },
    {
      id: 'ideen',
      heading: 'Ideen für Vokabel-Kreuzworträtsel',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Vorentlastung**: Teil das Rätsel mit Wortliste vor einem neuen Text aus, damit die Klasse die Schlüsselwörter schon kennt.',
            '**Wiederholung vor der Klassenarbeit**: dieselben Wörter, Wortliste aus.',
            '**Schüler als Rätselmacher**: Gib Zweiergruppen zehn Wörter und lass sie die Fragen schreiben und ein Rätsel für eine andere Gruppe bauen.',
            '**Fremdsprachen und DaZ**: Antworten in der Sprache, die gelernt wird, Fragen auf Deutsch, oder umgekehrt für eine schwerere Variante. Siehe den [Generator für Sprachlernende](/custom/learners).',
          ],
        },
        {
          kind: 'p',
          text: 'Erstellen und Bearbeiten sind kostenlos; ein Druck oder eine veröffentlichte Seite kostet jeweils 5 Guthabenpunkte, und die Gratispunkte jeden Monat reichen für zwei. Wer lieber fertige Rätsel zu einem Thema möchte, findet sie im Ratgeber [Kreuzworträtsel für Schüler](/guides/kreuzwortraetsel-fuer-schueler).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Kann ich ein Kreuzworträtsel aus meiner eigenen Vokabelliste machen?',
      answer:
        'Ja. Füge die Liste ein oder lade sie hoch, mit einer Frage zu jedem Wort, und der Generator bringt alle Wörter im Gitter unter. Du kannst es mit Lösungsseite drucken oder als Link teilen.',
    },
    {
      question: 'Gibt es zum Ausdrucken eine Lösung?',
      answer:
        'Ja, wenn die Lösungsseite eingeschaltet ist: Das PDF endet dann mit einer Seite mit dem gelösten Gitter. Auf der Seite für Lehrkräfte ist sie von Anfang an eingeschaltet.',
    },
    {
      question: 'Brauchen die Schüler ein Konto?',
      answer: 'Nein. Wer den Link hat, löst das Rätsel kostenlos im Browser. Du entscheidest, ob Buchstaben geprüft und aufgedeckt werden dürfen.',
    },
    {
      question: 'Geht das auch für Englisch, Französisch oder Spanisch?',
      answer:
        'Ja, in jeder Sprache und jedem Alphabet. Die Antworten stehen in der Sprache des Rätsels, die Fragen können in jeder Sprache sein, zum Beispiel auf Deutsch.',
    },
  ],
  related: ['teachers', 'own-words', 'any-language'],
}
