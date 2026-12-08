import type { Guide } from '../../types'

export const korsordMedGlosor: Guide = {
  key: 'vocabulary',
  slug: 'korsord-med-glosor',
  title: 'Korsord med glosor och begrepp: gör ett eget korsord av veckans ordlista',
  shortTitle: 'Korsord med glosor',
  metaTitle: 'Korsord med glosor – gör ett av din egen ordlista',
  description:
    'Gör veckans glosor eller ämnesbegrepp till ett korsord: ledtrådar som tränar minnet, ett arbetsblad med facit att skriva ut eller en länk att lösa online.',
  searchTerms: [
    'korsord med glosor',
    'glosor korsord',
    'göra korsord av glosor',
    'korsord begrepp',
    'korsord arbetsblad med facit',
    'glosträning korsord',
    'korsord engelska glosor',
    'vocabulary crossword svenska',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'En glosa på en lista ber eleven att känna igen ett ord. Ett korsord ber eleven att plocka fram ordet ur minnet utifrån betydelsen och stava det bokstav för bokstav, medan de korsande orden kontrollerar arbetet längs vägen. Därför är ett korsord byggt på just de ord du har gått igenom ett av de mest användbara arbetsbladen du kan dela ut, vare sig det gäller engelska glosor, tyska verb eller begreppen i ett SO- eller NO-område.',
    'Den här guiden visar hur du gör veckans lista till ett korsord med [korsordsmakaren för lärare](/custom/teachers): vilka ord du ska välja, hur du skriver ledtrådar som lär ut något och hur du använder resultatet i klassrummet, på papper eller online. Den passar lika bra för föräldrar som förhör läxan och för den som pluggar på egen hand.',
  ],
  sections: [
    {
      id: 'valj-orden',
      heading: 'Välj orden',
      blocks: [
        {
          kind: 'p',
          text: 'Ta orden från ett arbetsområde, en text eller en veckas lektioner, så att korsordet repeterar ett enda tema. **Tio till tjugo ord** ryms bekvämt på en lektion; makaren tar 5 till 50. Varje svar ska vara ett ord med bara bokstäver, så ett partikelverb som ”ge upp” eller ett begrepp i två ord behöver en annan form: ett enda ord, eller orden skrivna ihop med en upplysning i ledtråden. På svenska är det sällan ett problem, eftersom sammansatta begrepp som grundvatten och fotosyntes redan skrivs ihop.',
        },
        {
          kind: 'list',
          items: [
            '**Låt nyckelorden vara långa.** Långa ord korsar många andra och håller ihop rutnätet.',
            '**Lägg till några korta, lätta ord** så att elever som läser långsammare kommer in i korsordet.',
            '**Stavningslistor fungerar också:** ledtråden kan vara en mening med en lucka, och svaret är ordet som ska stavas.',
          ],
        },
      ],
    },
    {
      id: 'ledtradar-som-lar',
      heading: 'Skriv ledtrådar som lär ut något',
      blocks: [
        {
          kind: 'p',
          text: 'Ledtråden avgör vad korsordet tränar. En definition tränar betydelsen; en mening med en lucka tränar hur ordet används; en översättning tränar ett främmande språk; en synonym eller en motsats breddar ordförrådet kring ordet. Blandar du typerna blir korsordet roligare att lösa.',
        },
        {
          kind: 'compare',
          weak: 'Väder (9 bokstäver)',
          strong: 'Regn, snö eller hagel som faller från molnen (9 bokstäver)',
        },
        {
          kind: 'p',
          text: 'Så här kan några ledtrådar se ut för ett arbetsområde om vattnets kretslopp:',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'Vatten blir till gas när solen värmer det', answer: 'avdunstning' },
            { clue: 'Rymmer det mesta av jordens vatten', answer: 'hav' },
            { clue: 'Vattnet som finns i marken under våra fötter', answer: 'grundvatten' },
            { clue: 'Motsatsen till att frysa (is i solen)', answer: 'smälta' },
            { clue: 'Vattenånga som syns på himlen', answer: 'moln' },
          ],
        },
        {
          kind: 'tip',
          text: 'Skriv ledtråden som du förklarade ordet på lektionen. Då plockar eleverna fram din förklaring, inte ordbokens, och korsordet blir samtidigt en kontroll av vad de har förstått.',
        },
      ],
    },
    {
      id: 'gor-korsordet',
      heading: 'Gör korsordet på några minuter',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Öppna [makaren för lärare](/custom/teachers): den börjar med ett klassiskt korsord, med facit och ordlista påslagna och utan kontroll och avslöjande för den som löser. Allt kan ändras.',
            'Klistra in din lista, ett ord och dess ledtråd per rad, direkt från ett kalkylark eller ett dokument, eller ladda upp en CSV- eller Excel-fil.',
            'Tryck på **Bygg rutnätet** och sedan på **Blanda** tills du gillar placeringen.',
            'Lägg till en titel (”Vecka 12: vattnets kretslopp”) och en rad med instruktioner.',
            'Skriv ut pdf:en, eller publicera korsordet och dela länken.',
          ],
        },
        {
          kind: 'p',
          text: 'Stäng av **Ordlista** för en svårare version: då måste eleverna plocka fram varje ord ur minnet. Låt den vara på för yngre elever och för dem som behöver stöd, så att uppgiften blir att para ihop betydelse och ord i stället för att minnas helt fritt.',
        },
      ],
    },
    {
      id: 'papper-eller-online',
      heading: 'På papper eller online',
      blocks: [
        {
          kind: 'p',
          text: '**Pdf:en** har det tomma rutnätet och ledtrådarna på första sidan och, med facit påslaget, det lösta rutnätet på en sista sida för rättningen. Den blir tydlig i svartvitt i skolans kopiator. Alla exemplar är likadana, så ni kan gå igenom svaren tillsammans.',
        },
        {
          kind: 'p',
          text: 'En **publicerad sida** fungerar för läxor och distansundervisning: eleverna öppnar länken i mobilen eller på datorn, utan konto, och skriver direkt i rutnätet. Du ser vem som har löst korsordet och hur lång tid det tog. Ändrar du listan och publicerar igen behåller länken samma adress, och eleverna börjar på den nya versionen.',
        },
      ],
    },
    {
      id: 'ideer-for-lektionen',
      heading: 'Idéer för korsord med glosor',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Före en ny text:** dela ut korsordet med ordlistan påslagen, så möter eleverna nyckelorden först.',
            '**Inför glosförhöret eller provet:** samma ord, ordlistan avslagen.',
            '**Elever som korsordskonstruktörer:** ge varje par tio ord och låt dem skriva ledtrådarna och göra korsordet åt ett annat par.',
            '**Språkundervisning och SFI:** svaren på språket som övas, ledtrådarna på svenska, eller tvärtom för en svårare version. Se [makaren för språkinlärning](/custom/learners).',
          ],
        },
        {
          kind: 'p',
          text: 'Att göra och ändra är gratis; en utskrift eller en publicerad sida kostar 5 krediter per gång, och de 11 gratis krediterna varje månad räcker till två. Vill du hellre ha färdiga korsord om ett ämne, läs guiden om [korsord för barn och skolan](/guides/korsord-for-barn).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Kan jag göra ett korsord av mina egna glosor?',
      answer:
        'Ja. Klistra in eller ladda upp listan med en ledtråd till varje ord, så passar makaren in alla ord i rutnätet. Du kan skriva ut korsordet med facit eller dela det som en länk.',
    },
    {
      question: 'Går korsordet att skriva ut med facit?',
      answer: 'Ja, när Facit är påslaget: pdf:en slutar då med en sida som visar det lösta rutnätet. På lärarsidan är det påslaget från början.',
    },
    {
      question: 'Kan eleverna lösa korsordet utan konto?',
      answer: 'Ja. Alla som har länken löser det i webbläsaren, gratis. Du bestämmer om de får kontrollera och avslöja bokstäver.',
    },
    {
      question: 'Kan jag göra ett korsord till engelska, tyska eller spanska?',
      answer: 'Ja, på vilket språk och i vilket alfabet som helst. Svaren skrivs på korsordets språk, och ledtrådarna kan vara på vilket språk som helst, till exempel på svenska.',
    },
  ],
  related: ['teachers', 'own-words', 'any-language'],
}
