import type { Guide } from '../../types'

export const cruciverbaInQualsiasiLingua: Guide = {
  key: 'any-language',
  slug: 'cruciverba-in-qualsiasi-lingua',
  title: 'Come creare un cruciverba in qualsiasi lingua, dall’inglese al georgiano e al giapponese',
  shortTitle: 'Un cruciverba in qualsiasi lingua',
  metaTitle: 'Cruciverba in qualsiasi lingua e alfabeto: come crearlo',
  description:
    'Crea un cruciverba in qualsiasi lingua e alfabeto: accenti, cirillico, arabo, hindi o georgiano, sistemati lettera per lettera. Stampalo o condividilo online.',
  searchTerms: [
    'cruciverba in qualsiasi lingua',
    'creare cruciverba in inglese',
    'cruciverba in lingua straniera',
    'generatore cruciverba multilingue',
    'cruciverba in spagnolo da creare',
    'cruciverba in dialetto',
    'cruciverba con accenti',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Quasi tutti i generatori di cruciverba danno per scontato l’alfabeto inglese: ventisei lettere, niente accenti, da sinistra a destra. Chi scrive in un’altra lingua ne scopre presto i limiti, dalla ñ spagnola che manca a un alfabeto che non è proprio previsto.',
    'Il [generatore di cruciverba](/custom) funziona al contrario. Scegli tu la lingua dello schema, qualsiasi lingua, e le parole vengono divise in caselle come le scrive quella lingua. Questa guida spiega che cosa vuol dire per accenti, alfabeti, lingue da destra a sinistra e digitazione, e come ottenere uno schema pulito nella lingua che ti serve.',
  ],
  sections: [
    {
      id: 'scegli-la-lingua',
      heading: 'Scegli la lingua dello schema',
      blocks: [
        {
          kind: 'p',
          text: 'Nel generatore la **lingua dello schema** viene per prima ed è separata dalla lingua del sito. In cima all’elenco ci sono le trentatré lingue del sito; sotto, altre cento per nome, dal turco e dal georgiano all’amarico e al khmer, passando per il sardo, il friulano, il corso e il romancio. Puoi anche scrivere il codice di qualsiasi altra lingua che il tuo browser conosce.',
        },
        {
          kind: 'p',
          text: 'La lingua decide tre cose: come una parola viene tagliata in caselle, come appaiono le lettere (in maiuscolo, dove la lingua ha le maiuscole) e in che direzione si legge lo schema. Sceglila prima di scrivere le parole, così i controlli parlano la stessa lingua del tuo elenco.',
        },
      ],
    },
    {
      id: 'lettere-e-caselle',
      heading: 'Una lettera, una casella: accenti, digrammi e alfabeti',
      blocks: [
        {
          kind: 'p',
          text: 'Per le lingue del sito il generatore segue le regole enigmistiche di ciascuna. In italiano, come sulle riviste, gli accenti non entrano nelle caselle: PERCHÉ diventa PERCHE, CAFFÈ diventa CAFFE. In spagnolo la ñ è una lettera a sé; in russo la ё si scrive е, come fanno gli autori di cruciverba; in armeno ու occupa una sola casella. Il polacco, il ceco, l’ungherese e il rumeno, invece, tengono i loro segni diacritici.',
        },
        {
          kind: 'p',
          text: 'Per qualsiasi altra lingua ogni carattere scritto è una casella, segni e accenti compresi. Una sillaba gujarati o telugu con il suo segno vocalico è una casella, come la vede chi legge; il turco distingue la i con il punto da quella senza, e le maiuscole seguono le regole turche (la i diventa İ). Il georgiano, che non ha maiuscole, appare così come si scrive.',
        },
        {
          kind: 'list',
          items: [
            '**Le lunghezze contano le caselle, non i tasti premuti.** Una parola di cinque lettere con gli accenti occupa cinque caselle.',
            '**Una parola, solo lettere.** Spazi, trattini, apostrofi e cifre vengono rifiutati: attenzione alle parole composte e agli articoli apostrofati.',
            '**Le parole devono avere lettere in comune per incrociarsi.** In una lingua con molte forme di lettere, scegli parole con lettere frequenti per aiutare la griglia.',
          ],
        },
      ],
    },
    {
      id: 'da-destra-a-sinistra',
      heading: 'Le lingue da destra a sinistra',
      blocks: [
        {
          kind: 'p',
          text: 'L’arabo, l’ebraico, il persiano, l’urdu e le altre lingue che si scrivono da destra a sinistra vengono impaginate da destra a sinistra: le parole orizzontali cominciano a destra, gli elenchi delle definizioni seguono la direzione della lingua e il foglio stampato è specchiato di conseguenza. Le lettere vengono memorizzate nella loro forma base, quindi le forme che le lettere arabe prendono dentro la parola non contano per la griglia.',
        },
      ],
    },
    {
      id: 'scrivere-e-risolvere',
      heading: 'Scrivere le parole e risolvere lo schema',
      blocks: [
        {
          kind: 'p',
          text: 'Per inserire l’elenco usa la tastiera della lingua, oppure incolla le parole da un documento o da un foglio di calcolo. Per risolvere uno schema pubblicato in una delle lingue del sito, sui touchscreen compare una tastiera a schermo con le lettere di quella lingua. Per qualsiasi altra lingua, un campo di testo apre la tastiera del telefono o del computer, metodi di input compresi, e ogni carattere va nella casella successiva.',
        },
        {
          kind: 'tip',
          text: 'Sul telefono, aggiungi la tastiera della lingua nelle impostazioni di sistema prima di cominciare. Anche i metodi di input giapponese e cinese funzionano: conferma i caratteri e finiscono nella griglia uno alla volta.',
        },
      ],
    },
    {
      id: 'stampa',
      heading: 'Stampare nel tuo alfabeto',
      blocks: [
        {
          kind: 'p',
          text: 'Il PDF porta con sé i caratteri tipografici degli alfabeti che usa, scaricati solo quando un foglio ne ha bisogno: il latino con tutti gli accenti, il cirillico, il greco, l’armeno, il georgiano, l’arabo, l’ebraico, le scritture dell’India, il thai, il lao, il khmer, l’etiopico, il cinese, il giapponese, il coreano e altri ancora. Se uno schema contiene lettere di un alfabeto che la stampa non sa ancora disegnare, la finestra di stampa lo dice prima di addebitare qualcosa; uno schema così si può comunque pubblicare e risolvere online.',
        },
        {
          kind: 'p',
          text: 'Creare e modificare è gratis in ogni lingua; ogni stampa e ogni pubblicazione costa 5 crediti, e gli 11 crediti gratuiti di ogni mese bastano per due. La spiegazione passo per passo del generatore è nella guida al [cruciverba personalizzato](/guides/cruciverba-personalizzato).',
        },
      ],
    },
    {
      id: 'idee',
      heading: 'Idee per cruciverba in altre lingue',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Per chi studia una lingua:** soluzioni nella lingua che si impara, definizioni in italiano. Il [generatore per chi studia una lingua](/custom/learners) parte proprio così.',
            '**Per la famiglia all’estero:** un cruciverba di compleanno nella lingua dei nonni, o in italiano per i nipoti cresciuti fuori, con definizioni sulla famiglia. Vedi il [cruciverba in regalo](/guides/cruciverba-regalo).',
            '**Per un corso o una classe:** il lessico di un corso di spagnolo, di tedesco o di arabo, stampato per la lezione successiva.',
            '**Per le lingue di casa:** il sardo, il friulano o il corso hanno pochi schemi in edicola; il tuo potrebbe essere uno dei primi.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'In quali lingue posso creare un cruciverba?',
      answer:
        'In qualsiasi lingua. Le trentatré lingue del sito seguono le proprie regole enigmistiche, e ogni altra lingua viene divisa in caselle carattere per carattere, così come si scrive.',
    },
    {
      question: 'Le lettere accentate occupano caselle separate?',
      answer:
        'Una lettera accentata occupa una casella, come qualsiasi lettera. Nelle lingue del sito decidono le regole enigmistiche della lingua: in italiano, per esempio, l’accento sparisce e CITTÀ diventa CITTA.',
    },
    {
      question: 'Posso creare un cruciverba in arabo o in ebraico?',
      answer: 'Sì. Le lingue da destra a sinistra vengono impaginate e stampate da destra a sinistra, con gli elenchi delle definizioni nella direzione della lingua.',
    },
    {
      question: 'Le definizioni possono essere in una lingua diversa dalle soluzioni?',
      answer:
        'Sì. Solo le soluzioni devono essere nella lingua dello schema; le definizioni possono essere in qualsiasi lingua. È la formula tipica di un [cruciverba didattico](/guides/cruciverba-didattico).',
    },
  ],
  related: ['own-words', 'vocabulary', 'gift'],
}
