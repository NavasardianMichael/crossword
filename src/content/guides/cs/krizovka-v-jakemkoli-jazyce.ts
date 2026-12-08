import type { Guide } from '../../types'

export const krizovkaVJakemkoliJazyce: Guide = {
  key: 'any-language',
  slug: 'krizovka-v-jakemkoli-jazyce',
  title: 'Jak vytvořit křížovku v jakémkoli jazyce: od angličtiny a slovenštiny po vietnamštinu a japonštinu',
  shortTitle: 'Křížovka v jakémkoli jazyce',
  metaTitle: 'Křížovka v jakémkoli jazyce a abecedě: jak na to',
  description:
    'Vytvořte křížovku v jakémkoli jazyce a abecedě: diakritika, azbuka, arabština, hindština nebo gruzínština, písmeno po písmenu. Vytiskněte ji, nebo ji sdílejte.',
  searchTerms: [
    'křížovka v jakémkoli jazyce',
    'křížovka v angličtině',
    'křížovka ve slovenštině',
    'křížovka v němčině',
    'generátor křížovek v cizím jazyce',
    'křížovka v ukrajinštině',
    'křížovka v azbuce',
    'krizovka v anglictine',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Většina generátorů křížovek počítá s anglickou abecedou: dvacet šest písmen, žádná diakritika, zleva doprava. Kdo píše česky, to zná – z „ř“ je „r“, z „ů“ obyčejné „u“ a křížovka v ukrajinštině nebo gruzínštině vůbec nepřipadá v úvahu.',
    '[Tvůrce křížovek](/custom) to dělá obráceně. Zvolíte jazyk křížovky, jakýkoli, a slova se rozdělí do políček tak, jak je ten jazyk píše. Tenhle návod vysvětluje, co to znamená pro diakritiku, abecedy, písma psaná zprava doleva a psaní písmen a jak dosáhnout čistého výsledku ve vašem jazyce.',
  ],
  sections: [
    {
      id: 'zvolte-jazyk',
      heading: 'Zvolte jazyk křížovky',
      blocks: [
        {
          kind: 'p',
          text: 'V tvůrci je **Jazyk křížovky** úplně na začátku a nezávisí na jazyku webu. Třicet tři jazyků webu je nahoře v seznamu a pod nimi přes sto dalších, od slovenštiny a turečtiny po amharštinu a khmerštinu. Jazyk, který v seznamu není, zvolíte tak, že napíšete jeho kód – třeba rom pro romštinu.',
        },
        {
          kind: 'p',
          text: 'Jazyk rozhoduje o třech věcech: jak se slovo dělí do políček, jak vypadají písmena (velká, pokud je jazyk má) a kterým směrem se křížovka čte. Zvolte ho dřív, než začnete psát slova, aby kontrola mluvila stejným jazykem jako váš seznam.',
        },
      ],
    },
    {
      id: 'pismena-a-policka',
      heading: 'Jedno písmeno, jedno políčko: diakritika, spřežky a písma',
      blocks: [
        {
          kind: 'p',
          text: 'U jazyků webu se tvůrce řídí křížovkářskými pravidly daného jazyka. V češtině mají „č“, „ř“ i „ů“ vlastní políčko a „ch“ se píše jako „c“ a „h“ do dvou políček, jak je zvykem v novinových křížovkách. Ve španělštině je „ñ“ samostatné písmeno, v ruštině se „ё“ píše jako „е“, stejně jako to dělají autoři křížovek, a v arménštině se „ու“ vejde do jednoho políčka.',
        },
        {
          kind: 'p',
          text: 'V každém jiném jazyce je jeden zapsaný znak jedno políčko, i s diakritikou. Slovenské „ľ“, „ä“ nebo „ô“ zabírá jedno políčko a slabika v gudžarátštině nebo telugštině i se znaménkem samohlásky je také jedno políčko, tak jak ji vidí čtenář. Turečtina rozlišuje „i“ s tečkou a bez tečky a velká písmena se řídí tureckými pravidly (z i se stane İ). Gruzínština, která velká písmena nemá, zůstane tak, jak se píše.',
        },
        {
          kind: 'list',
          items: [
            '**Délka se počítá v políčkách, ne v úhozech.** Slovo o pěti písmenech s diakritikou je pět políček.',
            '**Jedno slovo, jen písmena.** Mezery, spojovníky, apostrofy a číslice tvůrce odmítne, takže si ohlídejte složená slova, hlavně anglická se spojovníkem.',
            '**Slova potřebují společná písmena, aby se zkřížila.** V jazycích s mnoha tvary písmen volte slova s častými písmeny.',
          ],
        },
      ],
    },
    {
      id: 'zprava-doleva',
      heading: 'Jazyky psané zprava doleva',
      blocks: [
        {
          kind: 'p',
          text: 'Arabština, hebrejština, perština, urdština a další jazyky psané zprava doleva se tak také skládají: vodorovná slova začínají vpravo, seznamy legend běží ve směru jazyka a vytištěný list je zrcadlově otočený, aby tomu odpovídal. Písmena se ukládají v základním tvaru, takže tvary, které arabská písmena berou uvnitř slova, mřížku nijak neovlivní.',
        },
      ],
    },
    {
      id: 'psani-a-lusteni',
      heading: 'Psaní slov a luštění',
      blocks: [
        {
          kind: 'p',
          text: 'Seznam napíšete na vlastní klávesnici pro daný jazyk, nebo ho vložíte z dokumentu či tabulky. Při luštění zveřejněné křížovky v jednom z jazyků webu dostane dotyková obrazovka klávesnici s písmeny toho jazyka. U každého jiného jazyka otevře vstupní pole vlastní klávesnici telefonu nebo počítače, včetně vstupních metod, a každý znak přejde do dalšího políčka.',
        },
        {
          kind: 'tip',
          text: 'Na telefonu si klávesnici daného jazyka přidejte v nastavení systému dřív, než začnete luštit. Fungují i japonské a čínské vstupní metody: potvrďte znaky a půjdou do mřížky jeden po druhém.',
        },
      ],
    },
    {
      id: 'tisk',
      heading: 'Tisk ve vaší abecedě',
      blocks: [
        {
          kind: 'p',
          text: 'PDF nese písma pro abecedy, které používá, a stahuje je jen tehdy, když je list potřebuje: latinku se všemi diakritickými znaménky, azbuku, řecké, arménské, gruzínské, arabské a hebrejské písmo, písma Indie, thajské, laoské, khmerské a etiopské písmo, čínštinu, japonštinu, korejštinu a další. Pokud křížovka obsahuje písmena abecedy, kterou tisk zatím neumí vykreslit, dialog tisku to řekne dřív, než se strhnou jakékoli kredity. Takovou křížovku pořád můžete zveřejnit a luštit online.',
        },
        {
          kind: 'p',
          text: 'Tvorba a úpravy jsou zdarma v každém jazyce; každý tisk a každé zveřejnění stojí 5 kreditů a kredity zdarma, které dostáváte každý měsíc, vystačí na dva. Tvůrcem vás krok za krokem provede návod [křížovka z vlastních slov](/guides/krizovka-z-vlastnich-slov).',
        },
      ],
    },
    {
      id: 'napady',
      heading: 'Nápady na křížovky v jiných jazycích',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Na učení jazyka:** odpovědi v jazyce, který se učíte, legendy česky. [Tvůrce pro studenty jazyků](/custom/learners) s tím rovnou počítá.',
            '**Pro rodinu v cizině:** narozeninová křížovka anglicky pro vnoučata v Londýně nebo slovensky pro babičku v Žilině, s legendami o rodině. Viz [křížovka jako dárek](/guides/krizovka-jako-darek).',
            '**Pro třídu s dětmi z Ukrajiny nebo Vietnamu:** stejná slovní zásoba ve dvou křížovkách, česky a v jejich jazyce, aby každý mohl začít od toho svého.',
            '**Na gymnázium:** latinská slovíčka z hodiny, s legendami v češtině.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'V jakých jazycích můžu křížovku vytvořit?',
      answer:
        'V jakémkoli. Třicet tři jazyků webu má vlastní křížovkářská pravidla a každý jiný jazyk se do políček dělí znak po znaku, tak jak se píše.',
    },
    {
      question: 'Zabírají písmena s diakritikou samostatná políčka?',
      answer:
        'Písmeno s diakritikou zabírá jedno políčko jako každé jiné. U jazyků webu rozhodují pravidla křížovek daného jazyka: v češtině je „ř“ jiné písmeno než „r“ a v ruštině se „ё“ píše jako „е“.',
    },
    {
      question: 'Můžu vytvořit křížovku v arabštině nebo hebrejštině?',
      answer: 'Ano. Jazyky psané zprava doleva se skládají i tisknou zprava doleva a seznamy legend běží ve směru jazyka.',
    },
    {
      question: 'Mohou být legendy v jiném jazyce než odpovědi?',
      answer:
        'Ano. V jazyce křížovky musí být jen odpovědi, legendy mohou být v jakémkoli. Tak obvykle vypadá [křížovka se slovíčky](/guides/krizovka-se-slovicky) do hodiny cizího jazyka.',
    },
  ],
  related: ['own-words', 'vocabulary', 'gift'],
}
