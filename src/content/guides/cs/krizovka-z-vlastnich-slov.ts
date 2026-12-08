import type { Guide } from '../../types'

export const krizovkaZVlastnichSlov: Guide = {
  key: 'own-words',
  slug: 'krizovka-z-vlastnich-slov',
  title: 'Jak vytvořit křížovku z vlastních slov a legend: návod krok za krokem',
  shortTitle: 'Křížovka z vlastních slov',
  metaTitle: 'Křížovka z vlastních slov a legend: návod krok za krokem',
  description:
    'Vytvořte křížovku z vlastních slov a legend: napište je nebo vložte, sestavte mřížku, přidejte název a vytiskněte PDF nebo pošlete odkaz. Tvorba je zdarma.',
  searchTerms: [
    'křížovka z vlastních slov',
    'vytvořit křížovku s vlastními legendami',
    'generátor křížovek z vlastních slov',
    'vlastní křížovka online',
    'personalizovaná křížovka',
    'křížovka ze seznamu slov',
    'krizovka z vlastnich slov',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Někdy musí být slova vaše: slovíčka z tohoto týdne, jména hostů na oslavě, místa z dovolené na Šumavě nebo hlášky, kterým rozumí jen váš tým v práci. Křížovka sestavená z vlastního seznamu řekne něco, co žádná hotová křížovka z trafiky neřekne, a kdo ji luští, hned pozná, že vznikla právě pro něj.',
    'Tenhle návod vás provede [tvůrcem křížovek](/custom) od prázdné stránky po hotovou křížovku: volba jazyka a typu, zadání slov a legend, sestavení mřížky, název a zpráva na konec a nakonec tisk nebo stránka, kterou ostatní vyluští online.',
  ],
  sections: [
    {
      id: 'nez-zacnete',
      heading: 'Než začnete: dobrý seznam slov',
      blocks: [
        {
          kind: 'p',
          text: 'Křížovka je jen tak dobrá jako její slova, proto seznamu věnujte chvilku dřív, než ho začnete psát. Tvůrce přijme **5 až 50 slov** a každá odpověď je **jedno slovo o 2 až 20 písmenech**: bez mezer, spojovníků, apostrofů a číslic, protože do každého políčka patří jedno písmeno. Víceslovný název napište dohromady (KARLOVYVARY), nebo místo něj zvolte jedno slovo.',
        },
        {
          kind: 'list',
          items: [
            '**Míchejte délky.** Dlouhá slova jsou páteří mřížky a kříží se s mnoha dalšími, krátká vyplní mezery.',
            '**Hlídejte písmena.** Slova se kříží na společném písmenu, takže slovo poskládané skoro jen ze vzácných písmen (třeba ŽĎÁR) se umisťuje těžko. Pomáhají častá písmena: A, E, O, I, N, S a T.',
            '**10 až 20 slov** je pohodlná velikost pro většinu křížovek: dost na to, aby působila úplně, a ne tolik, abyste ji nedoluštili na jeden zátah.',
          ],
        },
        {
          kind: 'tip',
          text: 'Česká písmena zůstávají sama sebou: „č“, „ř“ nebo „ů“ mají vlastní políčko jako v novinových křížovkách a „ch“ se píše do dvou políček. Víc najdete v návodu [české křížovky online](/guides/ceske-krizovky).',
        },
      ],
    },
    {
      id: 'jazyk-a-typ',
      heading: 'Krok 1: zvolte jazyk a typ křížovky',
      blocks: [
        {
          kind: 'p',
          text: '**Jazyk křížovky** volíte nezávisle na jazyku webu, takže z české stránky vytvoříte křížovku v angličtině nebo v němčině. Může to být jakýkoli jazyk, nejen jeden z třiceti tří, ve kterých web funguje: písmena se počítají tak, jak je daný jazyk píše. Podrobnosti najdete v návodu [křížovka v jakémkoli jazyce](/guides/krizovka-v-jakemkoli-jazyce).',
        },
        {
          kind: 'p',
          text: 'Pak zvolte podobu. **Klasická křížovka** má očíslovaná políčka a legendy vedle mřížky, vodorovně a svisle; jedna legenda může mít až 120 znaků. **Skandinávka** má legendy přímo v mřížce, se šipkou k odpovědi. Vypadá živě, ale potřebuje krátké legendy, nejvýš 24 znaků, a před každým slovem políčko pro legendu. Když váháte, začněte klasickou.',
        },
      ],
    },
    {
      id: 'slova-a-legendy',
      heading: 'Krok 2: zadejte slova a legendy',
      blocks: [
        {
          kind: 'p',
          text: 'Každou odpověď a její legendu napište do samostatného řádku, nebo přineste seznam, který už máte. **Vložit seznam** přijme jednu dvojici na řádek, oddělenou tabulátorem (tak se kopíruje z Excelu a Tabulek Google), pomlčkou s mezerami nebo dvojtečkou, a než cokoli přidá, ukáže, jak text pochopil. **Nahrát soubor** přečte první dva sloupce souboru CSV nebo Excelu a řádek se záhlavím sám pozná.',
        },
        {
          kind: 'p',
          text: 'Každý řádek se kontroluje průběžně: slovo s mezerou, opakované slovo, chybějící nebo příliš dlouhá legenda se označí hned. Legenda, která obsahuje vlastní odpověď, dostane jemné upozornění, protože prozrazuje celou hádanku.',
        },
        {
          kind: 'compare',
          weak: 'Ovoce (6 písmen)',
          strong: 'Ovoce, ze kterého babička peče štrúdl (6 písmen)',
        },
        {
          kind: 'p',
          text: 'Dobrá legenda vede k jediné odpovědi. Když se hodí víc slov, přidejte podrobnost: místo, použití nebo vzpomínku, kterou s luštitelem sdílíte.',
        },
      ],
    },
    {
      id: 'sestavte-mrizku',
      heading: 'Krok 3: sestavte mřížku',
      blocks: [
        {
          kind: 'p',
          text: 'Klikněte na **Sestavit mřížku** a tvůrce umístí všechna slova; mřížka roste, dokud každé nenajde své místo. **Zamíchat** dá jiné rozložení – kolikrát chcete, zdarma. Náhled ukazuje vyplněné odpovědi, tak jak je vidí jen autor.',
        },
        {
          kind: 'p',
          text: 'Pokud nějaké slovo nemá s ostatními ani jedno společné písmeno, tvůrce na ně upozorní ještě před sestavením: přidejte slovo, které ho propojí, nebo ho změňte. Výjimečně se slovo nepodaří umístit ani tak. Obvykle pak pomůže další spojovací slovo, zamíchání nebo přepnutí skandinávky na klasickou křížovku.',
        },
      ],
    },
    {
      id: 'posledni-upravy',
      heading: 'Krok 4: název a poslední úpravy',
      blocks: [
        {
          kind: 'p',
          text: 'V panelu **Název a doplňky** křížovku doladíte před tiskem nebo zveřejněním:',
        },
        {
          kind: 'list',
          items: [
            '**Název a pokyny:** o čem křížovka je a jak ji luštit, nad mřížkou.',
            '**Seznam slov:** všechny odpovědi vypsané pod křížovkou, což ji hodně usnadní – akorát pro děti a začátečníky.',
            '**Řešení:** poslední stránka PDF s vyplněnou mřížkou.',
            '**Kontrola a odhalení:** jestli luštitelé online smějí kontrolovat písmena nebo odhalit slovo (pro ně vždy zdarma).',
            '**Zpráva po vyluštění:** objeví se ve chvíli, kdy padne poslední písmeno – jako stvořená pro [křížovku jako dárek](/guides/krizovka-jako-darek).',
          ],
        },
        {
          kind: 'tip',
          text: 'Všechno, co napíšete, se průběžně ukládá v prohlížeči, a když se přihlásíte, také v účtu. Stránku můžete zavřít a vrátit se později, klidně na jiném zařízení, a projekty rozpracované před přihlášením se k účtu připojí samy.',
        },
      ],
    },
    {
      id: 'tisk-nebo-sdileni',
      heading: 'Krok 5: vytiskněte, nebo sdílejte',
      blocks: [
        {
          kind: 'p',
          text: '**Vytisknout** vytvoří PDF s prázdnou mřížkou, legendami a, pokud jsou zapnuté, se seznamem slov a řešením. **Zveřejnit** vytvoří stránku, kterou kdokoli vyluští v prohlížeči, na telefonu i na počítači, bez zakládání účtu. Dostanete odkaz k poslání a uvidíte, kdo křížovku vyluštil a za jak dlouho. Když ji později upravíte a zveřejníte znovu, odkaz zůstane stejný.',
        },
        {
          kind: 'p',
          text: 'Tvorba, úpravy i sestavování mřížky jsou zdarma. Každý tisk a každé zveřejnění stojí 5 kreditů a 11 kreditů zdarma, které dostáváte každý měsíc, vystačí na dva (viz [kredity](/credits)). Po přihlášení a ověření e-mailu můžete zveřejněnou křížovku také nastavit jako veřejnou: jakmile má aspoň 10 slov a 3 luštitele, zařadí se do [galerie](/custom/gallery) křížovek od hráčů.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Je vytvoření křížovky z vlastních slov zdarma?',
      answer:
        'Tvorba, úpravy i sestavení mřížky jsou zdarma, kolikrát chcete. Tisk PDF nebo zveřejnění stránky stojí pokaždé 5 kreditů a kredity zdarma, které dostáváte každý měsíc, vystačí na dva.',
    },
    {
      question: 'Kolik slov může moje křížovka mít?',
      answer: 'Od 5 do 50, každé jedno slovo o 2 až 20 písmenech. Většině křížovek nejlíp sedne 10 až 20 slov.',
    },
    {
      question: 'Můžu použít sousloví nebo jména s mezerou?',
      answer:
        'Ne v téhle podobě: do políčka se vejde jedno písmeno, takže odpovědí je jedno slovo. Napište sousloví dohromady (ČESKÝKRUMLOV) a uveďte to v legendě, nebo zvolte jedno slovo.',
    },
    {
      question: 'Píše z toho něco umělá inteligence?',
      answer:
        'Ne. Slova i legendy jsou vaše, kód je jen poskládá do mřížky. AI píše pouze hotové křížovky v jiných částech webu, popsané v návodu [jak vytvořit křížovku](/guides/jak-vytvorit-krizovku).',
    },
  ],
  related: ['make', 'gift', 'vocabulary', 'any-language'],
}
