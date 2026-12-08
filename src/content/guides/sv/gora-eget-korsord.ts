import type { Guide } from '../../types'

export const goraEgetKorsord: Guide = {
  key: 'own-words',
  slug: 'gora-eget-korsord',
  title: 'Göra eget korsord med egna ord och ledtrådar: så går det till steg för steg',
  shortTitle: 'Eget korsord med egna ord',
  metaTitle: 'Göra eget korsord med egna ord – steg för steg',
  description:
    'Gör ett eget korsord av din egen ordlista: skriv eller klistra in ord och ledtrådar, bygg rutnätet och skriv ut en pdf eller dela en länk. Gratis att göra.',
  searchTerms: [
    'göra eget korsord',
    'skapa eget korsord',
    'korsord med egna ord',
    'göra korsord med egna ledtrådar',
    'korsordsgenerator egna ord',
    'personligt korsord',
    'gora eget korsord gratis',
    'crossword maker own words',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Ibland måste orden vara dina egna: veckans glosor, namnen på alla som kommer på kalaset, platserna från sommarens bilsemester eller jobbets interna skämt. Ett korsord byggt på din egen lista säger något som inget färdigt korsord kan, och den som löser det märker direkt att det är gjort just för hen.',
    'Den här guiden tar dig genom [korsordsmakaren](/custom) från en tom sida till ett färdigt korsord: du väljer språk och form, skriver in ord och ledtrådar, bygger rutnätet, lägger till en titel och ett meddelande och skriver sedan ut korsordet eller delar det som en sida som andra löser online.',
  ],
  sections: [
    {
      id: 'innan-du-borjar',
      heading: 'Innan du börjar: en bra ordlista',
      blocks: [
        {
          kind: 'p',
          text: 'Ett korsord blir aldrig bättre än sina ord, så lägg en minut på listan innan du skriver in den. Makaren tar **5 till 50 ord**, och varje svar är **ett ord på 2 till 20 bokstäver**: inga mellanslag, bindestreck, apostrofer eller siffror, eftersom varje ruta rymmer en bokstav. Svenskan har en fördel här, för sammansatta ord skrivs ju redan ihop: kräftskiva, midsommarafton och sommarstuga går rakt in. Ett namn i två ord skriver du ihop (GAMLASTAN) och nämner det i ledtråden.',
        },
        {
          kind: 'list',
          items: [
            '**Blanda längderna.** Långa ord ger rutnätet en ryggrad och korsar många andra, korta ord fyller ut luckorna.',
            '**Tänk på bokstäverna.** Ord korsas på en gemensam bokstav, så ett ord med bara ovanliga bokstäver, som JAZZ, är svårt att placera. Vanliga bokstäver som E, A, R, N och S hjälper till.',
            '**10 till 20 ord** är en bekväm storlek för de flesta korsord: tillräckligt för att kännas komplett, lagom för att hinnas med under en fikapaus.',
          ],
        },
      ],
    },
    {
      id: 'sprak-och-form',
      heading: 'Steg 1: Välj språk och form',
      blocks: [
        {
          kind: 'p',
          text: '**Korsordets språk** väljs för sig, oberoende av webbplatsens språk, så du kan göra ett engelskt korsord från en svensk sida. Det kan vara vilket språk som helst, inte bara webbplatsens trettiotre. På svenska följer rutorna de svenska reglerna: å, ä och ö är egna bokstäver och tar var sin ruta. Hur det fungerar på andra språk står i guiden om [korsord på andra språk](/guides/korsord-pa-andra-sprak).',
        },
        {
          kind: 'p',
          text: 'Sedan väljer du form. Ett **klassiskt korsord** har numrerade rutor och ledtrådarna i två listor bredvid rutnätet, vågrätt och lodrätt. Ett **rutkorsord** har ledtrådarna inne i rutnätet med en pil mot svaret, som i kvällstidningarnas korsord. Det ser roligt ut men kräver korta ledtrådar på högst 24 tecken och en ledtrådsruta framför varje ord. Är du osäker, börja med det klassiska: där får ledtrådarna vara upp till 120 tecken.',
        },
      ],
    },
    {
      id: 'ord-och-ledtradar',
      heading: 'Steg 2: Skriv in ord och ledtrådar',
      blocks: [
        {
          kind: 'p',
          text: 'Skriv varje svar och dess ledtråd på en rad, eller ta med en lista du redan har. **Klistra in en lista** tar ett par per rad, åtskilda med tabb (som när du kopierar från Excel eller Google Kalkylark), tankstreck eller kolon, och visar vad den har förstått innan något läggs till. **Ladda upp en fil** läser de två första kolumnerna i en CSV- eller Excel-fil och hoppar över en rubrikrad.',
        },
        {
          kind: 'p',
          text: 'Varje rad kontrolleras medan du skriver: ett ord med mellanslag, en dubblett, en ledtråd som saknas eller en som är för lång markeras direkt. En ledtråd som innehåller sitt eget svar får en vänlig varning, eftersom den avslöjar för mycket.',
        },
        {
          kind: 'compare',
          weak: 'En frukt (5 bokstäver)',
          strong: 'Frukten från trädgården som mormor alltid bakade paj på (5 bokstäver)',
        },
        {
          kind: 'p',
          text: 'En bra ledtråd pekar ut ett enda svar. Om flera ord skulle passa, lägg till en detalj: en plats, en användning, ett minne som du delar med den som löser.',
        },
      ],
    },
    {
      id: 'bygg-rutnatet',
      heading: 'Steg 3: Bygg rutnätet',
      blocks: [
        {
          kind: 'p',
          text: 'Tryck på **Bygg rutnätet**, så får varje ord sin plats; rutnätet växer tills alla ord har fått plats. Tryck på **Blanda** för en annan placering så ofta du vill, helt gratis. Förhandsvisningen visar svaren ifyllda, så som bara du som gör korsordet ser dem.',
        },
        {
          kind: 'p',
          text: 'Om ett ord inte har någon bokstav gemensam med de andra säger makaren till innan rutnätet byggs: lägg till ett ord som binder ihop det, eller byt ut det. I sällsynta fall går ett ord ändå inte att placera. Då hjälper det oftast att lägga till ett ord, blanda igen eller byta från rutkorsord till klassiskt korsord.',
        },
      ],
    },
    {
      id: 'sista-handen',
      heading: 'Steg 4: Titel och sista handen',
      blocks: [
        {
          kind: 'p',
          text: 'Under **Titel och tillägg** gör du korsordet färdigt. Allt är frivilligt, men några rader gör stor skillnad för den som löser.',
        },
        {
          kind: 'list',
          items: [
            '**Titel och instruktioner:** vad korsordet handlar om och hur det ska lösas, visas ovanför rutnätet.',
            '**Ordlista:** visar alla svar under korsordet, vilket gör det mycket lättare. Bra för barn och nybörjare.',
            '**Facit:** lägger till en sista sida med det lösta rutnätet i pdf:en.',
            '**Kontrollera och avslöja:** om den som löser online får kontrollera bokstäver och avslöja ord. Det är alltid gratis för dem, och du bestämmer.',
            '**Meddelande när det är löst:** visas i samma stund som sista bokstaven är på plats, perfekt för ett [personligt korsord som present](/guides/personligt-korsord).',
          ],
        },
        {
          kind: 'tip',
          text: 'Allt du skriver sparas medan du skriver, i webbläsaren och, när du har loggat in, även på ditt konto. Du kan alltså stänga sidan och fortsätta senare, till och med på en annan enhet. Korsord du gjorde innan du loggade in följer med till kontot.',
        },
      ],
    },
    {
      id: 'skriv-ut-eller-dela',
      heading: 'Steg 5: Skriv ut eller dela',
      blocks: [
        {
          kind: 'p',
          text: '**Skriv ut** ger en pdf med det tomma rutnätet, ledtrådarna och, om du har slagit på dem, ordlistan och facit. **Publicera** ger en sida som vem som helst löser i webbläsaren, i mobilen eller på datorn, utan konto. Du får en länk att skicka och ser vem som har löst korsordet och hur snabbt. Ändrar du korsordet senare och publicerar igen, behåller länken samma adress.',
        },
        {
          kind: 'p',
          text: 'Att göra, ändra och bygga rutnät är gratis. Varje utskrift och varje publicering kostar 5 krediter, och alla får 11 gratis krediter i månaden, vilket räcker till två (se [krediter](/credits)). Inloggad med en bekräftad e-postadress kan du också göra ett publicerat korsord offentligt. När det har minst 10 ord och minst 3 lösare kan det hamna i [galleriet](/custom/gallery) med korsord som andra har gjort.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Är det gratis att göra ett korsord med egna ord?',
      answer:
        'Att göra, ändra och bygga rutnätet är gratis, hur många gånger du vill. En pdf-utskrift eller en publicerad sida kostar 5 krediter per gång, och de 11 gratis krediterna varje månad räcker till två.',
    },
    {
      question: 'Hur många ord kan mitt korsord ha?',
      answer: 'Från 5 till 50, och varje svar är ett ord på 2 till 20 bokstäver. Mellan 10 och 20 ord passar de flesta korsord.',
    },
    {
      question: 'Kan jag använda namn eller uttryck med mellanslag?',
      answer:
        'Inte som de är: varje ruta rymmer en bokstav, så ett svar är ett enda ord. Skriv ihop uttrycket (GAMLASTAN) och säg det i ledtråden, eller välj ett annat ord.',
    },
    {
      question: 'Skriver en AI något av korsordet?',
      answer:
        'Nej. Orden och ledtrådarna är dina; koden passar bara in dem i rutnätet. AI skriver bara de färdiga korsorden på resten av webbplatsen, som du läser om i guiden om att [göra korsord online](/guides/gora-korsord).',
    },
  ],
  related: ['make', 'gift', 'vocabulary', 'any-language'],
}
