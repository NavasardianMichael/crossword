import type { Guide } from '../../types'

export const krizovkaSeSlovicky: Guide = {
  key: 'vocabulary',
  slug: 'krizovka-se-slovicky',
  title: 'Křížovka se slovíčky do hodiny: jak ji vytvořit z vlastního seznamu slov',
  shortTitle: 'Křížovka se slovíčky do hodiny',
  metaTitle: 'Křížovka se slovíčky: z vlastního seznamu slov',
  description:
    'Proměňte slovíčka z lekce v křížovku: legendy, které nutí si slovo vybavit, pracovní list k tisku s řešením, nebo odkaz k luštění online.',
  searchTerms: [
    'křížovka se slovíčky',
    'křížovka na slovíčka',
    'křížovka s anglickými slovíčky',
    'generátor křížovek pro učitele',
    'křížovka z vlastního seznamu slov',
    'pracovní list křížovka',
    'křížovka k tisku s řešením',
    'krizovka se slovicky',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Samotný seznam slovíček chce po žácích, aby slova poznali. Křížovka chce, aby si každé slovo vybavili podle významu a napsali ho písmeno po písmenu, a slova, která ho kříží, jim pravopis průběžně kontrolují. Proto je křížovka sestavená ze slov, která opravdu zazněla v hodině, jedním z nejužitečnějších pracovních listů, jaké můžete rozdat.',
    'Tenhle návod ukazuje, jak z lekce udělat křížovku v [tvůrci pro učitele](/custom/teachers): která slova vybrat, jak psát legendy, které učí, a jak hotovou křížovku použít v hodině, na papíře i online. Hodí se i rodičům, doučovatelům a každému, kdo se učí sám.',
  ],
  sections: [
    {
      id: 'vyberte-slova',
      heading: 'Vyberte slova',
      blocks: [
        {
          kind: 'p',
          text: 'Vezměte slova z jedné lekce, jednoho textu nebo jednoho týdne výuky, aby křížovka opakovala jedno téma. **10 až 20 slov** se pohodlně vejde do jedné hodiny; tvůrce přijme 5 až 50. Každá odpověď musí být jedno slovo ze samých písmen, takže frázové sloveso nebo dvouslovný termín je potřeba zadat jinak: jako jedno slovo, nebo obě slova napsaná dohromady, s poznámkou v legendě.',
        },
        {
          kind: 'list',
          items: [
            '**Klíčová slova ať jsou dlouhá.** Dlouhá slova se kříží s mnoha dalšími a drží mřížku pohromadě.',
            '**Přidejte pár krátkých a lehkých slov**, aby slabší žáci měli kde začít.',
            '**Poslouží i pravopis:** legenda může být věta s mezerou a odpovědí slovo s „y“ po obojetné souhlásce, s „ě“ nebo s „ů“. Jedno špatné písmeno a slova, která ho kříží, přestanou sedět.',
          ],
        },
      ],
    },
    {
      id: 'legendy-ktere-uci',
      heading: 'Pište legendy, které učí',
      blocks: [
        {
          kind: 'p',
          text: 'To legenda rozhoduje, co křížovka procvičuje. Definice procvičuje význam, věta s mezerou použití v kontextu, překlad cizí jazyk a synonymum nebo opak rozšiřuje slovní zásobu kolem slova. Když typy legend v jedné křížovce střídáte, nezačne nudit.',
        },
        {
          kind: 'compare',
          weak: 'Počasí (5 písmen)',
          strong: 'Déšť, sníh nebo kroupy padající z mraků (5 písmen)',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'Přeměna vody v páru, když ji zahřeje slunce', answer: 'vypařování' },
            { clue: 'Je v něm většina vody na Zemi', answer: 'oceán' },
            { clue: 'Vodní pára nahromaděná vysoko na obloze', answer: 'mrak' },
            { clue: 'Opak zamrzání, když led v louži za teplého dne zmizí', answer: 'tání' },
          ],
        },
        {
          kind: 'tip',
          text: 'Pište legendy tak, jak jste slovo vysvětlovali v hodině. Žáci si pak vybaví vaše vysvětlení, ne definici ze slovníku, a křížovka zároveň ukáže, co doopravdy pochopili.',
        },
      ],
    },
    {
      id: 'vytvorte-krizovku',
      heading: 'Vytvořte křížovku za pár minut',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Otevřete [tvůrce pro učitele](/custom/teachers): začíná klasickou křížovkou se zapnutým řešením a seznamem slov a kontrola a odhalení jsou pro luštitele vypnuté.',
            'Vložte seznam, jedno slovo a jeho legendu na řádek, rovnou z tabulky nebo dokumentu, nebo nahrajte soubor CSV či Excel.',
            'Klikněte na **Sestavit mřížku** a pak na **Zamíchat**, dokud se vám rozložení nebude líbit.',
            'Přidejte název („Lekce 4: koloběh vody“) a jednu větu pokynů.',
            'Vytiskněte PDF, nebo křížovku zveřejněte a pošlete odkaz.',
          ],
        },
        {
          kind: 'p',
          text: 'Když **seznam slov** vypnete, dostanete těžší verzi: žáci musí každé slovo vylovit z paměti. V nižších ročnících a pro žáky, kteří potřebují podporu, ho nechte zapnutý – úkolem je pak přiřadit význam ke slovu, ne si ho vybavit z ničeho.',
        },
      ],
    },
    {
      id: 'na-papire-nebo-online',
      heading: 'Na papíře, nebo online',
      blocks: [
        {
          kind: 'p',
          text: '**PDF** má na první stránce prázdnou mřížku a legendy a se zapnutým řešením také poslední stránku s vyplněnou mřížkou na opravování. Dobře vyjde i na černobílé školní kopírce. Všechny kopie jsou stejné, takže odpovědi můžete projít společně s celou třídou.',
        },
        {
          kind: 'p',
          text: '**Zveřejněná stránka** se hodí na domácí úkol a distanční výuku: žáci otevřou odkaz na telefonu nebo počítači, bez účtu, a píšou rovnou do mřížky. Vidíte, kdo křížovku vyluštil a za jak dlouho. Když seznam upravíte a zveřejníte znovu, odkaz zůstane stejný a žáci začnou novou verzi.',
        },
      ],
    },
    {
      id: 'napady',
      heading: 'Nápady na křížovky se slovíčky',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Před novým textem:** rozdejte křížovku se zapnutým seznamem slov před čítankovým článkem nebo četbou, aby žáci nejdřív poznali klíčová slova.',
            '**Opakování před písemkou:** stejná slova, seznam slov vypnutý – místo další desetiminutovky.',
            '**Žáci jako autoři:** dejte dvojicím seznam deseti slov a nechte je napsat legendy a vytvořit křížovku pro jinou dvojici.',
            '**Cizí jazyky:** odpovědi anglicky nebo německy, legendy česky – nebo naopak v těžší verzi. Podívejte se na [tvůrce pro studenty jazyků](/custom/learners).',
          ],
        },
        {
          kind: 'p',
          text: 'Tvorba a úpravy jsou zdarma; tisk nebo zveřejnění stojí pokaždé 5 kreditů a kredity zdarma, které dostáváte každý měsíc, vystačí na dva. Hotové křížovky na zvolené téma, napsané pro vás, popisujeme v návodu [křížovky pro děti a do výuky](/guides/krizovky-pro-deti).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Můžu vytvořit křížovku z vlastního seznamu slovíček?',
      answer:
        'Ano. Vložte nebo nahrajte seznam s legendou ke každému slovu a tvůrce všechna slova poskládá do mřížky. Křížovku můžete vytisknout s řešením, nebo sdílet jako odkaz.',
    },
    {
      question: 'Má křížovka k tisku i řešení?',
      answer:
        'Ano, pokud je řešení zapnuté: PDF pak končí stránkou s vyplněnou mřížkou. V tvůrci pro učitele je zapnuté od začátku.',
    },
    {
      question: 'Musí si žáci zakládat účet?',
      answer: 'Ne. Kdo má odkaz, vyluští křížovku v prohlížeči, zdarma. Vy rozhodujete, jestli smějí písmena kontrolovat a odhalovat.',
    },
    {
      question: 'Můžu vytvořit křížovku do hodiny angličtiny nebo němčiny?',
      answer:
        'Ano, v jakémkoli jazyce a abecedě. Odpovědi jsou v jazyce křížovky a legendy mohou být v jakémkoli jazyce, třeba v češtině.',
    },
  ],
  related: ['teachers', 'own-words', 'any-language'],
}
