import type { Guide } from '../../types'

export const jakLustitKrizovky: Guide = {
  key: 'solve',
  slug: 'jak-lustit-krizovky',
  title: 'Jak luštit křížovky: osvědčené tipy, co dělat, když se zaseknete, a jak se zlepšovat',
  shortTitle: 'Jak luštit křížovky',
  metaTitle: 'Jak luštit křížovky: tipy a triky pro začátečníky',
  description:
    'Jak luštit křížovky rychleji: čím začít, jaké bývají legendy, co dělat, když se zaseknete, a jak postupovat od lehkých křížovek k těžkým. Tipy pro každého.',
  searchTerms: [
    'jak luštit křížovky',
    'luštění křížovek',
    'tipy na luštění křížovek',
    'křížovky pro začátečníky',
    'jak vyluštit křížovku',
    'luštit křížovky online',
    'křížovky online',
    'jak lustit krizovky',
  ],
  published: '2026-11-23',
  updated: '2026-11-29',
  intro: [
    'Jak luštit křížovky, aby z toho bylo víc radosti a méně okusování tužky? Dobrá zpráva: luštění je dovednost, ne talent. Kdo luští pravidelně, rychle se naučí poznávat typy legend, využívat písmena z křížících se slov a nezůstávat trčet u jedné otázky.',
    'Sepsali jsme tipy, které fungují v novinové křížovce i na displeji telefonu: od prvního pohledu na mřížku přes typické legendy až po způsoby, jak se pohnout z místa. Na konci najdete jednoduchý plán, jak se krok za krokem dostat od lehkých křížovek k opravdu těžkým.',
  ],
  sections: [
    {
      id: 'cim-zacit',
      heading: 'Čím začít: nejdřív jistoty',
      blocks: [
        {
          kind: 'p',
          text: 'Neluštěte legendy popořadě. Projděte celý seznam a nejdřív vyplňte odpovědi, kterými si jste jistí: krátká slova, hlavní města, běžná zvířata, věci z každodenního života. Každá vyplněná odpověď dá písmena slovům, která ji kříží, a ta písmena napoví další odpovědi.',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            'Přečtěte všechny legendy vodorovně i svisle a u těžkých se nezastavujte.',
            'Vyplňte jistoty, i když jsou rozházené po celé mřížce.',
            'Vraťte se k legendám, které už mají jedno nebo dvě písmena z křížení.',
            'Nejtěžší nechte na konec – často se vyluští samy, když je zbytek hotový.',
          ],
        },
        {
          kind: 'tip',
          text: 'Krátká slova jsou zlatá. Odpovědi o třech a čtyřech písmenech se snadno uhodnou a kříží se s několika delšími najednou.',
        },
      ],
    },
    {
      id: 'typy-legend',
      heading: 'Jaké bývají legendy',
      blocks: [
        {
          kind: 'p',
          text: 'Legenda je krátká nápověda, odpověď je slovo, které píšete do políček. Většina legend patří do několika rodin. Jakmile rodinu poznáte, víte, co hledat.',
        },
        {
          kind: 'list',
          items: [
            '**Definice**: nejjednodušší podoba, třeba „Velký pták, který nelétá“ vede ke pštrosovi.',
            '**Synonymum**: legenda dá slovo a vy hledáte jiné se stejným významem, jako „Chalupa“ a „chata“.',
            '**Znalost**: hlavní města, řeky, vynálezy, osobnosti z dějin – tady pomůže všeobecný rozhled a trochu vzpomínek ze školy.',
            '**Asociace**: legenda popisuje, k čemu věc slouží nebo s čím se pojí, například „Kus nábytku, u kterého se obědvá“.',
            '**Slovní hříčka**: na vyšších obtížnostech si legenda hraje s významy a je potřeba ji přečíst dvakrát.',
          ],
        },
        {
          kind: 'p',
          text: 'Všímejte si tvaru legendy. Je-li v množném čísle, odpověď většinou také; popisuje-li činnost, hledejte sloveso. Čeština má bohaté skloňování, takže tahle drobnost ušetří spoustu hádání.',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'Velký pták, který nelétá', answer: 'pštros' },
            { clue: 'Roční období, kdy padá listí', answer: 'podzim' },
            { clue: 'Hudební nástroj s klávesami a strunami', answer: 'klavír' },
            { clue: 'V zimě padá z nebe', answer: 'sníh' },
            { clue: 'Domácí zvíře, které přede', answer: 'kočka' },
          ],
        },
      ],
    },
    {
      id: 'kdyz-se-zaseknete',
      heading: 'Co dělat, když se zaseknete',
      blocks: [
        {
          kind: 'p',
          text: 'Zasekne se každý, i zkušený luštitel. Rozdíl mezi začátečníkem a mazákem je v tom, co udělá potom.',
        },
        {
          kind: 'list',
          items: [
            '**Změňte místo**: přejděte do jiné části mřížky. Nová písmena z druhé strany často odemknou zaseknutou legendu.',
            '**Zkoušejte vzor**: zamyslete se, jaká slova sedí na známá písmena. Na vzor „_o_a“ pasuje voda, hora i koza – stačí vybrat to, které odpovídá legendě.',
            '**Čtěte legendu jinak**: slovo v legendě může mít druhý význam. „Zámek“ je stavba, ale i to, co odemykáte klíčem.',
            '**Dejte si pauzu**: po pár minutách odpověď často naskočí sama.',
            '**Zpochybněte, co už máte**: když nic nesedí, možná je některá vyplněná odpověď chybná a blokuje sousední slova.',
          ],
        },
        {
          kind: 'tip',
          text: 'Kontrolujte háčky a čárky. V téhle křížovce jsou „á“, „č“ nebo „ř“ samostatná písmena, takže „reka“ místo „řeka“ se počítá jako chyba – a pokazí i slova, která ho kříží.',
        },
      ],
    },
    {
      id: 'kontrola-a-napoveda',
      heading: 'Kontrola a nápověda na obrazovce',
      blocks: [
        {
          kind: 'p',
          text: 'Křížovka online nabízí pár vymožeností, které papír neumí. Můžete **zkontrolovat písmeno**, slovo nebo celou křížovku a hned uvidíte chyby. Když už opravdu nevíte kudy kam, můžete **odhalit písmeno**, slovo nebo celou křížovku. Volba „Smazat špatná písmena“ uklidí omyly jedním ťuknutím. Na konci nic kontrolovat nemusíte: křížovka skončí sama, jakmile jsou všechna písmena správně.',
        },
        {
          kind: 'p',
          text: 'K tomu se hodí stopky, zvětšení mřížky a přeskakování vyplněných políček. Rozluštěná písmena se ukládají v zařízení, takže křížovku můžete odložit v půlce a dokončit večer.',
        },
        {
          kind: 'tip',
          text: 'Místo celého slova si nejdřív odhalte jedno písmeno. Většinou stačí, aby odpověď zapadla na místo – a radost z vyluštění zůstane vaše.',
        },
      ],
    },
    {
      id: 'od-lehkych-k-tezkym',
      heading: 'Od lehkých k těžkým: jak trénovat',
      blocks: [
        {
          kind: 'p',
          text: 'Nejrychleji se zlepšuje ten, kdo luští často a kousek nad svou úrovní. Začněte malou lehkou křížovkou a laťku zvedněte, až budete křížovky dokončovat bez nápovědy.',
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            '**Lehká a malá**: pár minut a jednoduché definice. Učíte se rytmus.',
            '**Lehká a střední**: víc slov, víc křížení. Trénujete práci s písmeny, která už máte.',
            '**Střední obtížnost**: vzácnější slova a první asociace.',
            '**Těžká obtížnost**: znalosti, slovní hříčky, méně zjevné významy. Tady přestává být nápověda prohrou a stává se učením.',
          ],
        },
        {
          kind: 'p',
          text: 'Pomáhá také držet se pár dní jednoho [tématu](/topics). Po několika křížovkách ze [zeměpisu](/topics/geography) nebo [historie](/topics/history) začnete poznávat slovní zásobu oboru. A protože se slova neopakují, každá mřížka vás opravdu naučí něco nového, místo aby ohřívala stejné odpovědi.',
        },
      ],
    },
    {
      id: 'krizovka-nebo-skandinavka',
      heading: 'Klasická křížovka, nebo skandinávka?',
      blocks: [
        {
          kind: 'p',
          text: 'V [klasické křížovce](/crossword) stojí legendy ve dvou sloupcích, vodorovně a svisle, takže je snadno přehlédnete všechny najednou a vyberete jistoty. Ve [skandinávce](/scanword) sedí legenda v políčku hned u odpovědi a šipka ukazuje směr. Na telefonu bývá skandinávka pohodlnější, protože nemusíte posouvat seznam. Víc o ní najdete v návodu [co je skandinávka a jak ji luštit](/guides/skandinavka).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Jak luštit křížovky rychleji?',
      answer:
        'Luštěte pravidelně, začínejte jistotami a nezůstávejte trčet u jedné legendy. Rychlost přijde sama, jakmile začnete poznávat typy legend a hned využívat písmena, která dávají křížící se slova.',
    },
    {
      question: 'Je nápověda podvádění?',
      answer:
        'Není. Je to vaše křížovka a vaše pravidla. Odhalit jedno písmeno je dobrý způsob, jak se naučit nové slovo, místo abyste křížovku v půlce vzdali.',
    },
    {
      question: 'Jakou křížovkou začít, když jsem nikdy neluštil?',
      answer:
        'Malou (9×9) na lehké obtížnosti, v tématu, které vás baví. Jak se pohybovat po mřížce a psát písmena, vysvětlujeme na stránce [Jak luštit](/rules).',
    },
    {
      question: 'Můžu luštění přerušit a vrátit se později?',
      answer:
        'Ano. Postup se ukládá v zařízení a nedoluštěné křížovky na vás počkají v sekci „Moje křížovky“.',
    },
    {
      question: 'Dají se křížovky luštit na telefonu?',
      answer:
        'Ano, v prohlížeči, bez instalace. Na dotykové obrazovce se objeví klávesnice s českými písmeny. Web si také můžete nainstalovat jako aplikaci – otevřené křížovky pak fungují i bez internetu.',
    },
  ],
  related: ['make', 'scanword', 'language-cs'],
}
