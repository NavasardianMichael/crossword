import type { Guide } from '../../types'

export const kreuzwortraetselAlsGeschenk: Guide = {
  key: 'gift',
  slug: 'kreuzwortraetsel-als-geschenk',
  title: 'Kreuzworträtsel als Geschenk: So machst du ein persönliches Rätsel zum Geburtstag oder Jahrestag',
  shortTitle: 'Kreuzworträtsel als Geschenk',
  metaTitle: 'Persönliches Kreuzworträtsel als Geschenk erstellen',
  description:
    'Ein persönliches Kreuzworträtsel zum Geburtstag, Jahrestag oder zur Hochzeit: Fragen aus gemeinsamen Erinnerungen, eine Nachricht am Ende, als Karte oder Link.',
  searchTerms: [
    'kreuzworträtsel als geschenk',
    'persönliches kreuzworträtsel',
    'kreuzworträtsel zum geburtstag',
    'kreuzworträtsel hochzeit',
    'kreuzworträtsel jahrestag',
    'kreuzworträtsel selbst erstellen geschenk',
    'kreuzworträtsel für freund',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Ein persönliches Kreuzworträtsel gehört zu den Geschenken, die wenig kosten und an die man sich jahrelang erinnert. Jede Frage ist eine kleine Erinnerung: wo ihr euch kennengelernt habt, der Spitzname, den sonst niemand benutzt, der Kaiserschmarrn, der im ersten gemeinsamen Urlaub angebrannt ist. Das Lösen fühlt sich an wie Blättern in einem Fotoalbum, Wort für Wort.',
    'Dieser Ratgeber zeigt, wie du ein solches Rätsel planst, Fragen schreibst, die nur deine Person beantworten kann, eine Nachricht versteckst, die nach dem letzten Buchstaben erscheint, und das Ganze überreichst: gedruckt in einer Karte, gerahmt oder als Link aufs Handy. Gebaut wird es mit dem [Kreuzworträtsel-Generator für Geschenke](/custom/gifts), ob für den Partner, die Oma, die beste Freundin oder die ganze Clique.',
  ],
  sections: [
    {
      id: 'woerter-sammeln',
      heading: 'Wörter sammeln: Erinnerungen, Namen, Insider',
      blocks: [
        {
          kind: 'p',
          text: 'Fang mit einer Liste auf Papier an. Denk an die Menschen, Orte, Dinge und Momente, die zu euch beiden gehören oder zu der Gruppe, für die das Rätsel gedacht ist. Für ein Geschenk reichen zehn bis fünfzehn Wörter: Das Lösen soll eine schöne Viertelstunde dauern, keinen ganzen Abend.',
        },
        {
          kind: 'list',
          items: [
            '**Orte**: die Stadt, in der ihr euch kennengelernt habt, das Café, in das ihr immer wieder geht, der Strand aus den Flitterwochen.',
            '**Namen**: der Hund, das Auto mit Spitznamen, die Freundin, die in jeder Geschichte vorkommt.',
            '**Erste Male**: der erste gemeinsame Kinofilm, das erste Essen, das ihr füreinander gekocht habt.',
            '**Gewohnheiten und Insider**: das Wort, das sie immer falsch ausspricht, das Lied, das er unter der Dusche singt.',
          ],
        },
        {
          kind: 'tip',
          text: 'Jede Antwort muss ein einzelnes Wort ohne Leerzeichen sein. Ein Ortsname aus zwei Wörtern lässt sich zusammenschreiben (BADTÖLZ), und die Frage verrät es: „Unser erstes Wochenende zu zweit (zwei Wörter, zusammengeschrieben)“.',
        },
      ],
    },
    {
      id: 'fragen-schreiben',
      heading: 'Fragen, die nur sie oder er beantworten kann',
      blocks: [
        {
          kind: 'p',
          text: 'Der Zauber eines persönlichen Kreuzworträtsels steckt in den Fragen. Eine Lexikonfrage macht aus einer Erinnerung ein Quiz, eine persönliche Frage holt den Moment zurück. Schreib sie so, wie du mit der Person reden würdest.',
        },
        {
          kind: 'compare',
          weak: 'Stadt in Italien (6 Buchstaben)',
          strong: 'Hier ist dir auf unserer ersten Reise das Eis aus der Waffel gefallen (6 Buchstaben)',
        },
        {
          kind: 'p',
          text: 'Streu zwei, drei leichte Fragen ein, damit der Einstieg gelingt, und heb dir die schwierigste Erinnerung für ein Wort auf, das mehrere andere kreuzt, dann helfen die Kreuzungsbuchstaben. Löst eine ganze Gruppe das Rätsel, etwa beim Polterabend oder beim Junggesellenabschied, nimm Erinnerungen, die alle teilen, keine privaten.',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'Dort haben wir uns beim Schlittschuhlaufen kennengelernt', answer: 'Eisbahn' },
            { clue: 'Unser Kater, der jeden Morgen um sechs miaut', answer: 'Moritz' },
            { clue: 'Unser Lieblingsessen nach jeder Bergtour', answer: 'Kaiserschmarrn' },
            { clue: 'Mit diesem Schlager hast du mich zum Tanzen aufgefordert', answer: 'Atemlos' },
          ],
        },
      ],
    },
    {
      id: 'nachricht',
      heading: 'Eine Nachricht für den Schluss verstecken',
      blocks: [
        {
          kind: 'p',
          text: 'Unter **Titel und Extras** findest du das Feld **Nachricht nach dem Lösen**. Die paar Zeilen darin erscheinen auf der geteilten Seite in dem Moment, in dem das Rätsel vollständig ist. Das kann ein Geburtstagsgruß sein, ein Heiratsantrag, ein Hinweis auf das eigentliche Geschenk („Schau mal hinter dem Sofa nach“) oder der Start einer Schnitzeljagd mit einem zweiten Rätsel.',
        },
        {
          kind: 'p',
          text: 'Die Nachricht ist Teil der Seite: Wer sich den Code der Seite ansieht, kann sie lesen. Sie ist also eine Überraschung, kein Geheimnis, und gehört nicht für Passwörter oder Adressen. Auf dem gedruckten Blatt steht keine Nachricht; schreib sie stattdessen von Hand in die Karte.',
        },
      ],
    },
    {
      id: 'schweden-oder-klassisch',
      heading: 'Klassisches Kreuzworträtsel oder Schwedenrätsel?',
      blocks: [
        {
          kind: 'p',
          text: 'Beim **Schwedenrätsel** stehen die Fragen mit Pfeilen im Gitter, das ganze Rätsel passt also auf eine Karte und sieht verspielt aus: eine gute Wahl zum Drucken. Die Fragen müssen kurz sein (höchstens 24 Zeichen), was zu Namen und schnellen Erinnerungen passt. Das **klassische Kreuzworträtsel** listet die Fragen neben dem Gitter und lässt Platz für längere, erzählende Fragen bis 120 Zeichen. Es ist die bessere Wahl, wenn die Fragen selbst Teil des Geschenks sind.',
        },
      ],
    },
    {
      id: 'anlaesse',
      heading: 'Anlässe und Ideen',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Runder Geburtstag**: Erinnerungen aus Omas oder Opas Leben, von der ganzen Familie gesammelt, als Rätsel für die Kaffeetafel.',
            '**Hochzeit und Jahrestag**: die Geschichte des Paares in Fragen, als Programmpunkt für die Gäste oder als Geschenk von der Trauzeugin.',
            '**Adventskalender**: ein kleines Rätsel hinter einem Türchen, dessen Nachricht verrät, wo das Päckchen liegt.',
            '**Abschied im Büro**: Insider aus Jahren im Team, gedruckt und von allen unterschrieben.',
            '**Ruhestand oder Abitur**: Stationen eines Lebensabschnitts als Rätsel, das man noch Jahre später gern hervorholt.',
          ],
        },
      ],
    },
    {
      id: 'ueberreichen',
      heading: 'Drucken, rahmen oder verschicken',
      blocks: [
        {
          kind: 'list',
          items: [
            '**In der Karte**: Druck das PDF aus, schneide es zu und leg es gefaltet in die Geburtstagskarte. Schwarz-Weiß wird auf jedem Drucker sauber.',
            '**Im Rahmen**: Druck auch die Lösungsseite und rahme das gelöste Gitter danach als Andenken.',
            '**Als Link**: Veröffentliche das Rätsel und schick den Link. Gelöst wird auf dem Handy, wo auch immer die Person gerade ist, und du siehst, wann sie fertig war und wie lange es gedauert hat.',
            '**Auf der Feier**: Schick allen Gästen denselben Link und schau, wer zuerst fertig ist, oder druck Kopien und rätselt um die Wette auf Papier.',
          ],
        },
        {
          kind: 'p',
          text: 'Erstellen und Bearbeiten sind kostenlos; ein Druck oder ein veröffentlichter Link kostet jeweils 5 Guthabenpunkte, und die Gratispunkte jeden Monat reichen für zwei. Das Rätsel wird beim Tippen gespeichert, du kannst also über mehrere Abende daran arbeiten. Jeden Knopf im Detail erklärt der Ratgeber [Kreuzworträtsel mit eigenen Wörtern](/guides/kreuzwortraetsel-mit-eigenen-woertern).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Wie viele Wörter sollte ein Rätsel als Geschenk haben?',
      answer:
        'Zehn bis fünfzehn sind eine gute Größe: genug Erinnerungen, damit es sich reich anfühlt, und kurz genug, um es mit einem Lächeln zu beenden. Der Generator nimmt 5 bis 50.',
    },
    {
      question: 'Bleibt die Nachricht am Ende geheim?',
      answer:
        'Sie erscheint erst, wenn das Rätsel gelöst ist, bleibt also eine Überraschung. Sie ist aber Teil der Seite, und wer in den Code schaut, kann sie lesen: Lass wirklich Privates weg.',
    },
    {
      question: 'Kann ich das Rätsel in einer anderen Sprache machen?',
      answer:
        'Ja, in jeder Sprache, unabhängig von der Sprache der Website. Wähl sie unter „Sprache des Rätsels“: Ein Kreuzworträtsel in der Muttersprache deines Partners oder auf Türkisch für die Schwiegereltern ist ein noch persönlicheres Geschenk. Siehe [Kreuzworträtsel in jeder Sprache](/guides/kreuzwortraetsel-in-jeder-sprache).',
    },
    {
      question: 'Sieht die beschenkte Person, wer das Rätsel gemacht hat?',
      answer: 'Nur wenn du es im Titel oder in der Nachricht schreibst. Die geteilte Seite zeigt das Rätsel, nicht deinen Namen oder dein Konto.',
    },
  ],
  related: ['own-words', 'any-language', 'make'],
}
