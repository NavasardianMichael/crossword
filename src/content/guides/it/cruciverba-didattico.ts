import type { Guide } from '../../types'

export const cruciverbaDidattico: Guide = {
  key: 'vocabulary',
  slug: 'cruciverba-didattico',
  title: 'Cruciverba didattico: come crearne uno con il lessico della lezione',
  shortTitle: 'Cruciverba didattici per la classe',
  metaTitle: 'Cruciverba didattico: crealo con il tuo elenco di parole',
  description:
    'Trasforma il lessico di un’unità in un cruciverba: definizioni che fanno ricordare ogni parola, una scheda da stampare con soluzioni o un link online.',
  searchTerms: [
    'cruciverba didattico',
    'creare cruciverba didattici',
    'cruciverba con le parole della lezione',
    'cruciverba per ripassare il lessico',
    'cruciverba di inglese da stampare',
    'scheda cruciverba con soluzioni',
    'cruciverba italiano L2',
    'generatore cruciverba per insegnanti',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Un elenco di vocaboli, da solo, chiede agli studenti di riconoscere le parole. Un cruciverba chiede di più: richiamare ogni parola a partire dal suo significato e scriverla lettera per lettera, mentre le parole incrociate controllano il lavoro man mano. Per questo un cruciverba costruito con le parole che hai davvero spiegato in classe è una delle schede più utili che tu possa distribuire.',
    'Questa guida spiega come trasformare il lessico di un’unità in un cruciverba con il [generatore di cruciverba per insegnanti](/custom/teachers): quali parole scegliere, come scrivere definizioni che insegnano e come usare lo schema in classe, su carta o online. Funziona allo stesso modo per genitori, doposcuola e per chi studia da solo.',
  ],
  sections: [
    {
      id: 'scegli-le-parole',
      heading: 'Scegli le parole',
      blocks: [
        {
          kind: 'p',
          text: 'Prendi le parole da una sola unità, da un brano o da una settimana di lezioni, così lo schema ripassa un unico argomento. **Da dieci a venti parole** stanno comodamente in una lezione; il generatore ne accetta da 5 a 50. Ogni soluzione deve essere una sola parola fatta di lettere, quindi un phrasal verb inglese o un termine di due parole va scritto in un’altra forma: una parola sola, oppure le due parole unite, con la definizione che lo segnala.',
        },
        {
          kind: 'list',
          items: [
            '**Le parole chiave siano lunghe.** Le parole lunghe ne incrociano molte altre e tengono insieme la griglia.',
            '**Aggiungi qualche parola breve e facile** per dare un appiglio anche a chi legge con più fatica.',
            '**Va bene anche per l’ortografia:** la definizione può essere una frase con un buco e la soluzione la parola da scrivere. Le doppie sono perfette: con PALA al posto di PALLA la parola incrociata non torna più, e l’errore salta all’occhio da solo.',
          ],
        },
      ],
    },
    {
      id: 'definizioni-che-insegnano',
      heading: 'Scrivi definizioni che insegnano',
      blocks: [
        {
          kind: 'p',
          text: 'È la definizione a decidere che cosa allena lo schema. Una definizione da vocabolario allena il significato; una frase con un buco allena l’uso nel contesto; una traduzione allena la lingua straniera; un sinonimo o un contrario allarga il lessico intorno alla parola. Mescolare i tipi tiene vivo l’interesse fino all’ultima casella.',
        },
        {
          kind: 'compare',
          weak: 'Tempo atmosferico (14 lettere)',
          strong: 'Pioggia, neve o grandine che cadono dalle nuvole (14 lettere)',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'L’acqua che diventa vapore al calore del sole', answer: 'evaporazione' },
            { clue: 'Contiene la maggior parte dell’acqua della Terra', answer: 'oceano' },
            { clue: 'Il ciclo dell’___ fa girare l’acqua per tutto il pianeta', answer: 'acqua' },
            { clue: 'Il contrario di congelare, per un ghiacciolo ad agosto', answer: 'sciogliere' },
          ],
        },
        {
          kind: 'tip',
          text: 'Scrivi la definizione come hai spiegato la parola in classe. Gli studenti ricorderanno la tua spiegazione, non quella del dizionario, e lo schema diventa anche una verifica di quello che hanno capito.',
        },
      ],
    },
    {
      id: 'crealo',
      heading: 'Crea il cruciverba in pochi minuti',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Apri il [generatore per insegnanti](/custom/teachers): parte da un cruciverba classico, con le soluzioni e l’elenco delle parole attivi e con controllare e rivelare disattivati per chi gioca.',
            'Incolla il tuo elenco, una parola e la sua definizione per riga, direttamente da un foglio di calcolo o da un documento, oppure carica un file CSV o Excel.',
            'Premi **Crea la griglia**, poi **Mescola** finché la disposizione non ti piace.',
            'Aggiungi un titolo («Unità 4: il ciclo dell’acqua») e una riga di istruzioni.',
            'Stampa il PDF, oppure pubblica lo schema e condividi il link.',
          ],
        },
        {
          kind: 'p',
          text: 'Per una versione più difficile disattiva l’**elenco delle parole**: gli studenti dovranno tirare fuori ogni parola dalla memoria. Lascialo attivo per i più piccoli e per chi ha bisogno di sostegno, così il compito diventa abbinare significato e parola, invece di ricordarla dal nulla.',
        },
      ],
    },
    {
      id: 'su-carta-o-online',
      heading: 'Su carta o online',
      blocks: [
        {
          kind: 'p',
          text: 'Il **PDF** ha la griglia vuota e le definizioni nella prima pagina e, con le soluzioni attive, la griglia risolta in un’ultima pagina per la correzione. Si stampa bene in bianco e nero sulla fotocopiatrice della scuola. Tutte le copie sono uguali, quindi potete correggere insieme alla lavagna o alla LIM.',
        },
        {
          kind: 'p',
          text: 'Una **pagina pubblicata** è comoda per i compiti a casa e la didattica a distanza: gli studenti aprono il link sul telefono o sul computer, senza account, e scrivono direttamente nella griglia. Tu vedi chi l’ha risolto e in quanto tempo. Se modifichi l’elenco e pubblichi di nuovo, il link resta lo stesso e gli studenti trovano la versione nuova.',
        },
      ],
    },
    {
      id: 'idee-per-la-classe',
      heading: 'Idee per usare i cruciverba didattici',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Prima della lettura:** distribuisci lo schema con l’elenco delle parole prima di un brano nuovo, così gli studenti incontrano subito le parole chiave.',
            '**Ripasso prima della verifica:** le stesse parole, senza elenco.',
            '**Studenti autori:** dai a ogni coppia dieci parole, chiedi di scrivere le definizioni e di creare il cruciverba per un’altra coppia.',
            '**Lingue straniere e italiano L2:** soluzioni nella lingua che si studia, definizioni nella lingua degli studenti, o il contrario per una versione più difficile. Vedi il [generatore per chi studia una lingua](/custom/learners).',
          ],
        },
        {
          kind: 'p',
          text: 'Creare e modificare è gratis; ogni stampa o pagina pubblicata costa 5 crediti, e gli 11 crediti gratuiti di ogni mese bastano per due. Se invece preferisci schemi già scritti su un tema, leggi la guida ai [cruciverba per bambini e per la scuola](/guides/cruciverba-per-bambini).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Posso creare un cruciverba con il mio elenco di vocaboli?',
      answer:
        'Sì. Incolla o carica l’elenco con una definizione per ogni parola, e il generatore sistema tutte le parole nella griglia. Puoi stamparlo con le soluzioni o condividerlo con un link.',
    },
    {
      question: 'Il cruciverba da stampare ha le soluzioni?',
      answer:
        'Sì, se le soluzioni sono attive: il PDF finisce con una pagina che mostra la griglia risolta. Nella pagina per insegnanti sono attive fin dall’inizio.',
    },
    {
      question: 'Gli studenti possono risolverlo senza account?',
      answer: 'Sì. Chiunque abbia il link lo risolve nel browser, gratis. Sei tu a decidere se possono controllare e rivelare le lettere.',
    },
    {
      question: 'Posso creare un cruciverba per la lezione di inglese o di un’altra lingua?',
      answer:
        'Sì, in qualsiasi lingua e alfabeto. Le soluzioni sono nella lingua dello schema, mentre le definizioni possono essere in qualsiasi lingua, per esempio in italiano.',
    },
  ],
  related: ['teachers', 'own-words', 'any-language'],
}
