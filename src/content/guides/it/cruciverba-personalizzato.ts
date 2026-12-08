import type { Guide } from '../../types'

export const cruciverbaPersonalizzato: Guide = {
  key: 'own-words',
  slug: 'cruciverba-personalizzato',
  title: 'Cruciverba personalizzato: come creare un cruciverba con le tue parole e le tue definizioni',
  shortTitle: 'Un cruciverba con le tue parole',
  metaTitle: 'Cruciverba personalizzato con le tue parole: la guida',
  description:
    'Crea un cruciverba con le tue parole e definizioni: scrivile o incollale, costruisci la griglia, aggiungi un titolo e stampa il PDF o condividi un link.',
  searchTerms: [
    'cruciverba personalizzato',
    'creare cruciverba con le proprie parole',
    'cruciverba con parole scelte da me',
    'generatore di cruciverba personalizzati',
    'creare cruciverba con definizioni proprie',
    'cruciverba fai da te',
    'crea cruciverba gratis online',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'A volte le parole devono essere le tue: il lessico della settimana, i nomi degli invitati a una festa, i luoghi di un viaggio, le battute che capisce solo il tuo gruppo di amici. Un cruciverba costruito con il tuo elenco dice qualcosa che nessuno schema già pronto può dire, e chi lo risolve capisce subito che è stato fatto per lui.',
    'Questa guida accompagna passo per passo nel [generatore di cruciverba personalizzati](/custom), dalla pagina vuota allo schema finito: la scelta della lingua e del formato, le parole e le definizioni, la griglia, il titolo e il messaggio finale, e infine la stampa o la pubblicazione di una pagina che gli altri risolvono online.',
  ],
  sections: [
    {
      id: 'prima-di-cominciare',
      heading: 'Prima di cominciare: un buon elenco di parole',
      blocks: [
        {
          kind: 'p',
          text: 'Un cruciverba vale quanto le sue parole, quindi dedica un minuto all’elenco prima di scriverlo. Il generatore accetta **da 5 a 50 parole**, ognuna **una sola parola di 2-20 lettere**: niente spazi, trattini, apostrofi o cifre, perché ogni casella contiene una lettera. Una locuzione si scrive tutta attaccata (per «dolce vita» scrivi DOLCEVITA, e lo dici nella definizione), mentre «l’amica» diventa semplicemente AMICA.',
        },
        {
          kind: 'list',
          items: [
            '**Alterna le lunghezze.** Le parole lunghe fanno da spina dorsale e ne incrociano molte altre; quelle corte riempiono i vuoti.',
            '**Guarda le lettere.** Le parole si incrociano su una lettera in comune, quindi una parola piena di lettere rare (come JAZZ) è difficile da sistemare. Vocali e lettere frequenti come R, S, T e N aiutano molto.',
            '**Gli accenti spariscono, come sulle riviste.** In uno schema in italiano CITTÀ diventa CITTA e PERCHÉ diventa PERCHE: la casella mostra la vocale semplice.',
            '**Da 10 a 20 parole** è la misura comoda per quasi tutti gli schemi: abbastanza per sembrare completo, abbastanza poche per finirlo in una sola volta.',
          ],
        },
      ],
    },
    {
      id: 'lingua-e-formato',
      heading: 'Primo passo: scegli la lingua e il formato',
      blocks: [
        {
          kind: 'p',
          text: 'La **lingua dello schema** è separata da quella del sito: puoi creare un cruciverba in inglese partendo da una pagina in italiano. E può essere qualsiasi lingua, non solo le trentatré del sito, perché le lettere vengono contate come le scrive quella lingua. Tutti i dettagli sono nella guida al [cruciverba in qualsiasi lingua](/guides/cruciverba-in-qualsiasi-lingua).',
        },
        {
          kind: 'p',
          text: 'Poi scegli la forma. Il **cruciverba classico** ha le caselle numerate e le definizioni accanto alla griglia, Orizzontali e Verticali, lunghe fino a 120 caratteri. Lo **schema svedese** mette ogni definizione dentro la griglia, con una freccia verso la soluzione: è vivace, ma vuole definizioni brevi, al massimo 24 caratteri, e una casella definizione davanti a ogni parola. Nel dubbio, comincia dal classico.',
        },
      ],
    },
    {
      id: 'parole-e-definizioni',
      heading: 'Secondo passo: scrivi parole e definizioni',
      blocks: [
        {
          kind: 'p',
          text: 'Scrivi ogni soluzione con la sua definizione in una riga, oppure porta un elenco che hai già. **Incolla un elenco** accetta una coppia per riga, separata da una tabulazione (come quando copi da Excel o da Fogli Google), da un trattino o dai due punti, e prima di aggiungere qualcosa ti mostra che cosa ha capito. **Carica un file** legge le prime due colonne di un file CSV o Excel e salta la riga di intestazione.',
        },
        {
          kind: 'p',
          text: 'Ogni riga viene controllata mentre scrivi: una parola con uno spazio, un doppione, una definizione mancante o troppo lunga vengono segnalati subito. Se una definizione contiene la propria soluzione ricevi un avviso gentile, perché svelerebbe la risposta.',
        },
        {
          kind: 'compare',
          weak: 'Un frutto (4 lettere)',
          strong: 'Cadde in testa a Newton e gli fece pensare alla gravità (4 lettere)',
        },
        {
          kind: 'p',
          text: 'Una buona definizione porta a una sola risposta. Se più parole ci stanno bene, aggiungi un dettaglio: un luogo, un uso, un ricordo che condividi con chi risolve.',
        },
      ],
    },
    {
      id: 'costruisci-la-griglia',
      heading: 'Terzo passo: costruisci la griglia',
      blocks: [
        {
          kind: 'p',
          text: 'Premi **Crea la griglia** e ogni parola trova il suo posto: la griglia si allarga finché non ci stanno tutte. Premi **Mescola** per ottenere un’altra disposizione, tutte le volte che vuoi, gratis. L’anteprima mostra le soluzioni già scritte, come le vede solo chi ha creato lo schema.',
        },
        {
          kind: 'p',
          text: 'Se una parola non ha nessuna lettera in comune con le altre, il generatore te lo dice prima di costruire: aggiungi una parola che faccia da ponte, oppure cambiala. Di rado una parola resta comunque fuori; in quel caso una parola di collegamento, un altro giro di Mescola o il passaggio dallo schema svedese al classico di solito risolvono.',
        },
      ],
    },
    {
      id: 'ultimi-ritocchi',
      heading: 'Quarto passo: titolo e ultimi ritocchi',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Titolo e istruzioni:** di che cosa parla lo schema e come si risolve, sopra la griglia.',
            '**Elenco delle parole:** mostra tutte le soluzioni sotto lo schema e lo rende molto più facile, ideale per bambini e principianti.',
            '**Soluzioni:** aggiunge al PDF un’ultima pagina con la griglia risolta.',
            '**Controllare e rivelare:** decidi se chi gioca online può controllare le lettere o rivelare le parole (per loro è sempre gratis).',
            '**Messaggio a schema risolto:** compare nell’istante in cui va a posto l’ultima lettera, perfetto per un [cruciverba in regalo](/guides/cruciverba-regalo).',
          ],
        },
        {
          kind: 'tip',
          text: 'Tutto quello che scrivi viene salvato man mano in questo browser e, quando accedi, anche nel tuo account: puoi chiudere la pagina e riprendere più tardi, anche da un altro dispositivo. Gli schemi cominciati prima di accedere passano nell’account.',
        },
      ],
    },
    {
      id: 'stampa-o-condividi',
      heading: 'Quinto passo: stampa o condividi',
      blocks: [
        {
          kind: 'p',
          text: '**Stampa** crea un PDF con la griglia vuota, le definizioni e, se li hai attivati, l’elenco delle parole e la pagina delle soluzioni. **Pubblica** crea una pagina che chiunque risolve nel browser, sul telefono o sul computer, senza account. Ricevi un link da mandare e vedi chi ha risolto lo schema e in quanto tempo. Se più avanti cambi qualcosa e pubblichi di nuovo, il link resta lo stesso e chi gioca trova la versione nuova.',
        },
        {
          kind: 'p',
          text: 'Creare, modificare e costruire la griglia è gratis. Ogni stampa e ogni pubblicazione costa 5 crediti, e gli 11 crediti gratuiti di ogni mese bastano per due (vedi i [crediti](/credits)). Se hai effettuato l’accesso e confermato l’email, puoi anche rendere pubblico uno schema pubblicato: con almeno 10 parole e 3 solutori entra nella [galleria](/custom/gallery) dei cruciverba creati dai giocatori.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Creare un cruciverba con le mie parole è gratis?',
      answer:
        'Creare, modificare e costruire la griglia è gratis, tutte le volte che vuoi. Stampare il PDF o pubblicare la pagina costa 5 crediti ogni volta, e gli 11 crediti gratuiti che ricevi ogni mese bastano per due.',
    },
    {
      question: 'Quante parole può avere il mio cruciverba?',
      answer: 'Da 5 a 50, ognuna una sola parola di 2-20 lettere. Per la maggior parte degli schemi la misura giusta è tra 10 e 20 parole.',
    },
    {
      question: 'Posso usare locuzioni o nomi con lo spazio o l’apostrofo?',
      answer:
        'Non così come sono: ogni casella contiene una lettera, quindi la soluzione è una parola sola. Scrivi la locuzione tutta attaccata (DOLCEVITA) e segnalalo nella definizione, togli l’articolo apostrofato, oppure scegli un’altra parola.',
    },
    {
      question: 'L’intelligenza artificiale scrive qualcosa?',
      answer:
        'No. Parole e definizioni sono tue; il codice si limita a sistemarle nella griglia. L’intelligenza artificiale scrive solo gli schemi già pronti del resto del sito.',
    },
  ],
  related: ['make', 'gift', 'vocabulary', 'any-language'],
}
