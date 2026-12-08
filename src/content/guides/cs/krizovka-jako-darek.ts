import type { Guide } from '../../types'

export const krizovkaJakoDarek: Guide = {
  key: 'gift',
  slug: 'krizovka-jako-darek',
  title: 'Křížovka jako dárek: jak vytvořit osobní křížovku k narozeninám, výročí nebo na svatbu',
  shortTitle: 'Křížovka jako dárek',
  metaTitle: 'Křížovka jako dárek: osobní křížovka k narozeninám',
  description:
    'Vytvořte osobní křížovku k narozeninám nebo výročí: legendy ze společných vzpomínek, skrytá zpráva na konec, vytištěná do přáníčka nebo poslaná odkazem.',
  searchTerms: [
    'křížovka jako dárek',
    'personalizovaná křížovka',
    'křížovka k narozeninám',
    'křížovka k výročí',
    'křížovka pro přítele',
    'křížovka pro přítelkyni',
    'svatební křížovka',
    'krizovka jako darek',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Osobní křížovka patří k dárkům, které stojí málo a pamatují se roky. Každá legenda je malá vzpomínka: kde jste se seznámili, přezdívka, kterou nikdo jiný nepoužívá, svíčková, která se vám o prvních společných Vánocích připálila. Luštit ji je jako listovat fotoalbem, slovo po slovu.',
    'Tenhle návod ukazuje, jak takovou křížovku naplánovat, jak psát legendy, na které odpoví jen ten jeden člověk, jak schovat zprávu, která se objeví po posledním písmenu, a jak ji předat: v přáníčku, v rámečku, nebo jako odkaz v telefonu. Vytvoříte ji v [tvůrci křížovek](/custom/gifts).',
  ],
  sections: [
    {
      id: 'sesbirejte-slova',
      heading: 'Sesbírejte slova: vzpomínky, jména a společné vtipy',
      blocks: [
        {
          kind: 'p',
          text: 'Začněte seznamem na papíře. Vzpomeňte si na lidi, místa, věci a chvíle, které patří vám dvěma, nebo partě, pro kterou křížovka je. Na dárek stačí deset až patnáct slov: luštění má zabrat příjemnou čtvrthodinku, ne celý večer.',
        },
        {
          kind: 'list',
          items: [
            '**Místa:** město, kde jste se poznali, kavárna, kam se pořád vracíte, chalupa v Krkonoších nebo kemp u Lipna z prvního společného léta.',
            '**Jména:** pes, auto, kterému jste dali jméno, kamarád, o kterém kolují historky.',
            '**Poprvé:** první společný film v kině, první jídlo uvařené pro toho druhého, první koncert.',
            '**Zvyky a vtipy:** slovo, které vždycky komolí, písnička, kterou zpívá ve sprše, hláška z rodinných obědů.',
          ],
        },
        {
          kind: 'tip',
          text: 'Každá odpověď musí být jedno slovo bez mezer. Dvouslovný název napište dohromady (PRAVČICKÁBRÁNA) a legenda to může prozradit: „Náš první společný výlet do skal (dvě slova psaná dohromady)“.',
        },
      ],
    },
    {
      id: 'napiste-legendy',
      heading: 'Napište legendy, na které odpoví jen on nebo ona',
      blocks: [
        {
          kind: 'p',
          text: 'Kouzlo osobní křížovky je v legendách. Legenda jako ze slovníku udělá ze vzpomínky kvíz, osobní legenda tu chvíli vrátí. Pište je tak, jak s tím člověkem mluvíte, s vašimi slovy a vaším humorem.',
        },
        {
          kind: 'compare',
          weak: 'Italské město (6 písmen)',
          strong: 'Tady vám na první dovolené spadla zmrzlina na dlažbu (6 písmen)',
        },
        {
          kind: 'p',
          text: 'Přidejte dvě tři lehké legendy na rozjezd a nejtěžší vzpomínku si nechte pro slovo, které se kříží s několika dalšími – písmena ze sousedních slov pak napoví. Pokud bude křížovku luštit celá společnost, třeba na oslavě nebo na rozlučce se svobodou, vybírejte vzpomínky, které znají všichni, ne soukromé.',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'Jeho slavný nedělní oběd se šlehačkou a brusinkami', answer: 'svíčková' },
            { clue: 'Hory, kam každou zimu jezdíme na běžky', answer: 'šumava' },
            { clue: 'Karetní hra, ve které děda vždycky vyhraje', answer: 'mariáš' },
            { clue: 'Jméno jezevčíka, který spal na jeho křesle', answer: 'ferda' },
          ],
        },
      ],
    },
    {
      id: 'skryta-zprava',
      heading: 'Schovejte zprávu na konec',
      blocks: [
        {
          kind: 'p',
          text: 'V panelu **Název a doplňky** pole **Zpráva po vyluštění** pojme pár řádků, které se na sdílené stránce objeví ve chvíli, kdy je křížovka hotová. Může to být přání k narozeninám, žádost o ruku, hádanka, která vede ke skutečnému dárku („Podívej se za gauč“), nebo začátek bojovky s druhou křížovkou.',
        },
        {
          kind: 'p',
          text: 'Zpráva je součástí stránky, takže ji může najít každý, kdo se podívá do jejího kódu. Berte ji jako překvapení, ne jako tajemství: žádná hesla ani adresy. Na papíře žádná zpráva není – napište ji do přáníčka, nebo ji připište rukou pod mřížku.',
        },
      ],
    },
    {
      id: 'klasicka-nebo-skandinavka',
      heading: 'Klasická křížovka, nebo skandinávka?',
      blocks: [
        {
          kind: 'p',
          text: '**Skandinávka** má legendy přímo v mřížce, se šipkami, takže se celá vejde na jednu kartičku a vypadá hravě – dobrá volba pro tisk. Legendy musí být krátké (nejvýš 24 znaků), což sedí na jména a rychlé narážky. **Klasická křížovka** má legendy vedle mřížky a nechává místo pro delší legendy, až 120 znaků, které vyprávějí malé příběhy: lepší volba, když jsou dárkem právě legendy.',
        },
      ],
    },
    {
      id: 'jak-predat',
      heading: 'Do přáníčka, do rámečku, nebo do telefonu',
      blocks: [
        {
          kind: 'list',
          items: [
            '**V přáníčku:** vytiskněte PDF, zastřihněte ho a vložte do přání k narozeninám. Na obyčejné domácí tiskárně vyjde čitelně.',
            '**V rámečku:** vytiskněte i stránku s řešením a vyplněnou mřížku si pak dejte do rámečku na památku.',
            '**Jako odkaz:** křížovku zveřejněte a pošlete odkaz. Obdarovaný ji vyluští v telefonu, ať je kdekoli, a vy uvidíte, kdy ji dokončil a jak dlouho mu to trvalo.',
            '**Na oslavě:** pošlete jeden odkaz všem hostům do skupinového chatu a uvidíte, kdo bude první, nebo vytiskněte víc kopií a závoďte na papíře.',
          ],
        },
        {
          kind: 'p',
          text: 'Tvorba a úpravy jsou zdarma; tisk nebo zveřejněný odkaz stojí pokaždé 5 kreditů a kredity zdarma, které dostáváte každý měsíc, vystačí na dva. Křížovka se ukládá průběžně, takže na ní můžete pracovat několik večerů. Popis každého tlačítka najdete v návodu [křížovka z vlastních slov](/guides/krizovka-z-vlastnich-slov).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Kolik slov by měla mít dárková křížovka?',
      answer:
        'Deset až patnáct: dost vzpomínek, aby křížovka působila plně, a dost málo, aby se dala dokončit s úsměvem. Tvůrce přijme 5 až 50 slov.',
    },
    {
      question: 'Zůstane zpráva na konci tajná?',
      answer:
        'Objeví se až po vyluštění, takže zůstane překvapením. Je ale součástí stránky a kdo se podívá do jejího kódu, může si ji přečíst: nepište do ní nic opravdu soukromého.',
    },
    {
      question: 'Můžu křížovku vytvořit v jiném jazyce?',
      answer:
        'Ano, v jakémkoli, bez ohledu na jazyk tohoto webu. Zvolte ho v poli Jazyk křížovky: křížovka v rodném jazyce vašeho partnera, třeba ve slovenštině, je ještě osobnější dárek. Viz [křížovka v jakémkoli jazyce](/guides/krizovka-v-jakemkoli-jazyce).',
    },
    {
      question: 'Uvidí obdarovaný, kdo křížovku vytvořil?',
      answer: 'Jen pokud to napíšete do názvu nebo do zprávy. Sdílená stránka ukazuje křížovku, ne vaše jméno ani účet.',
    },
  ],
  related: ['own-words', 'any-language', 'make'],
}
