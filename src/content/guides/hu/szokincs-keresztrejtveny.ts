import type { Guide } from '../../types'

export const szokincsKeresztrejtveny: Guide = {
  key: 'vocabulary',
  slug: 'szokincs-keresztrejtveny',
  title: 'Szókincs-keresztrejtvény órára: készíts rejtvényt a saját szólistádból',
  shortTitle: 'Szókincs-keresztrejtvény órára',
  metaTitle: 'Keresztrejtvény szólistából: szókincsgyakorló feladatlap',
  description:
    'Egy lecke szólistájából keresztrejtvény: meghatározások, amelyekből fel kell idézni a szót, nyomtatható feladatlap megoldókulccsal vagy online link.',
  searchTerms: [
    'szókincs keresztrejtvény',
    'keresztrejtvény szólistából',
    'keresztrejtvény készítő tanároknak',
    'szótanulás keresztrejtvénnyel',
    'angol szavak keresztrejtvény',
    'nyomtatható keresztrejtvény megoldókulccsal',
    'keresztrejtvény feladatlap készítés',
    'szokincs keresztrejtveny',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Egy szólista önmagában csak arra kéri a diákot, hogy felismerje a szavakat. A keresztrejtvény ennél többet kér: a jelentésből kell felidéznie minden szót, és betűről betűre helyesen leírnia, miközben a keresztező szavak folyamatosan ellenőrzik a munkáját. Ezért az egyik leghasznosabb feladatlap, amit kioszthatsz, egy olyan keresztrejtvény, amely pontosan a tanított szavakból készült.',
    'Ez az útmutató elmagyarázza, hogyan lesz egy lecke szólistájából keresztrejtvény a [keresztrejtvény-készítővel tanároknak](/custom/teachers): mely szavakat válaszd, hogyan írj tanító meghatározásokat, és hogyan használd a kész rejtvényt az órán, papíron vagy online. Szülőknek, korrepetálóknak és önálló nyelvtanulóknak ugyanúgy működik.',
  ],
  sections: [
    {
      id: 'szavak-kivalasztasa',
      heading: 'Válaszd ki a szavakat',
      blocks: [
        {
          kind: 'p',
          text: 'Egy leckéből, egy olvasmányból vagy egy hét anyagából vedd a szavakat, hogy a rejtvény egyetlen témát ismételjen. **Tíz-húsz szó** kényelmesen belefér egy órába, a készítő 5–50 szót fogad el. Minden megfejtés egyetlen, csak betűkből álló szó, ezért egy angol phrasal verb vagy egy kétszavas szakkifejezés más alakot kíván: egyetlen szót, vagy a két szót egybeírva, amit a meghatározás jelez.',
        },
        {
          kind: 'list',
          items: [
            '**A kulcsszavak legyenek hosszúak.** A hosszú szavak sok másikat keresztezhetnek, és összetartják a rácsot.',
            '**Tegyél bele néhány rövid, könnyű szót** is, hogy a gyengébb olvasóknak is legyen kapaszkodójuk.',
            '**Helyesírásra is jó:** a meghatározás lehet egy kipontozott mondat, a megfejtés pedig a szó, amelyet helyesen kell leírni. A j-s és ly-os szavaknál vagy a hosszú és rövid magánhangzóknál a rács nem enged hibát, mert a keresztező szó azonnal elárulja.',
          ],
        },
      ],
    },
    {
      id: 'tanito-meghatarozasok',
      heading: 'Írj olyan meghatározásokat, amelyek tanítanak',
      blocks: [
        {
          kind: 'p',
          text: 'A meghatározás dönti el, mit gyakorol a rejtvény. Egy értelmezés a jelentést gyakoroltatja, egy kipontozott mondat a szó használatát, egy fordítás az idegen nyelvet, egy rokon vagy ellentétes értelmű szó pedig a szó körüli szókincset tágítja. Ha keverjük a típusokat, a rejtvény végig érdekes marad.',
        },
        {
          kind: 'compare',
          weak: 'Időjárás (8 betű)',
          strong: 'Eső, hó, dara vagy jégeső, ami a felhőkből hullik (8 betű)',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'A Nap melegétől gázzá váló víz útja', answer: 'párolgás' },
            { clue: 'A Föld vizének legnagyobb része ebben van', answer: 'óceán' },
            { clue: 'A víz ___ a Nap energiája tartja mozgásban', answer: 'körforgását' },
            { clue: 'Ezt teszi a jégcsap, ha kisüt a nap', answer: 'olvad' },
          ],
        },
        {
          kind: 'tip',
          text: 'Úgy írd meg a meghatározást, ahogy az órán elmagyaráztad a szót. A diákok így a te magyarázatodat idézik fel, nem egy szótárét, és a rejtvény egyben azt is megmutatja, mit értettek meg.',
        },
      ],
    },
    {
      id: 'elkeszites',
      heading: 'Készítsd el pár perc alatt',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Nyisd meg a [keresztrejtvény-készítőt tanároknak](/custom/teachers): klasszikus keresztrejtvénnyel indul, a megoldókulcs és a szólista be van kapcsolva, az ellenőrzés és a felfedés a fejtőknek ki.',
            'Illeszd be a listádat, soronként egy szót a meghatározásával, egyenesen egy táblázatból vagy dokumentumból, vagy tölts fel egy CSV- vagy Excel-fájlt.',
            'Nyomd meg a **Rács készítése** gombot, aztán keverj, amíg tetszik az elrendezés.',
            'Adj neki címet („4. lecke: a víz körforgása”) és egy sor feladatot.',
            'Nyomtasd ki a PDF-et, vagy tedd közzé, és oszd meg a linket.',
          ],
        },
        {
          kind: 'p',
          text: 'Egy nehezebb változathoz kapcsold ki a **szólistát**: így a diákoknak emlékezetből kell előhívniuk minden szót. Kisebbeknek és támogatásra szoruló diákoknak hagyd bekapcsolva, így a feladat a jelentés és a szó párosítása lesz, nem a semmiből való felidézés.',
        },
      ],
    },
    {
      id: 'papiron-vagy-online',
      heading: 'Papíron vagy online',
      blocks: [
        {
          kind: 'p',
          text: 'A **PDF** első oldalán az üres rács és a meghatározások állnak, bekapcsolt megoldókulccsal pedig egy utolsó oldalon a kitöltött rács a javításhoz. Fekete-fehérben is jól mutat az iskolai fénymásolón. Minden példány egyforma, így közösen is végigmehettek a megfejtéseken.',
        },
        {
          kind: 'p',
          text: 'A **közzétett oldal** házi feladatra és távoktatásra való: a diákok telefonon vagy számítógépen nyitják meg a linket, fiók nélkül, és egyenesen a rácsba gépelnek. Te látod, ki fejtette meg és mennyi idő alatt. Ha átírod a listát, és újra közzéteszed, a link ugyanaz marad, a diákok pedig már az új változatot kezdik el.',
        },
      ],
    },
    {
      id: 'otletek',
      heading: 'Ötletek a szókincs-keresztrejtvény használatára',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Előkészítés:** egy új olvasmány előtt oszd ki a rejtvényt bekapcsolt szólistával, hogy a diákok előre megismerjék a kulcsszavakat.',
            '**Ismétlés a témazáró előtt:** ugyanazok a szavak, kikapcsolt szólistával.',
            '**A diákok szerkesztenek:** adj a pároknak tíz szót, írják meg hozzá a meghatározásokat, és készítsenek rejtvényt egy másik párnak.',
            '**Nyelvórán:** a megfejtések a tanult nyelven, például angolul vagy németül, a meghatározások magyarul, vagy fordítva a nehezebb változathoz. Lásd a [keresztrejtvény-készítőt nyelvtanulóknak](/custom/learners).',
          ],
        },
        {
          kind: 'p',
          text: 'A készítés és a szerkesztés ingyenes. Egy nyomtatás vagy egy közzétett oldal alkalmanként 5 kreditbe kerül, a havonta járó 11 ingyenes kredit pedig kettőre elég. Ha inkább egy témára kész rejtvényt kérnél, nézd meg a [keresztrejtvényekről gyerekeknek és órára](/guides/keresztrejtveny-gyerekeknek) szóló útmutatót.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Készíthetek keresztrejtvényt a saját szólistámból?',
      answer:
        'Igen. Illeszd be vagy töltsd fel a listát, minden szóhoz egy meghatározással, és a készítő minden szónak helyet talál a rácsban. Kinyomtathatod megoldókulccsal, vagy megoszthatod linkként.',
    },
    {
      question: 'Van megoldókulcs a nyomtatható rejtvényhez?',
      answer:
        'Igen, ha a megoldókulcs be van kapcsolva: ilyenkor a PDF egy oldallal zárul, amelyen a kitöltött rács látható. A tanároknak szóló oldalon ez eleve be van kapcsolva.',
    },
    {
      question: 'Megfejthetik a diákok fiók nélkül?',
      answer:
        'Igen. Akinél ott a link, ingyen megfejtheti a böngészőben. Te döntöd el, hogy ellenőrizhetnek-e és felfedhetnek-e betűket.',
    },
    {
      question: 'Készíthetek rejtvényt idegennyelv-órára?',
      answer:
        'Igen, bármilyen nyelven és ábécével. A megfejtések a rejtvény nyelvén vannak, a meghatározások pedig bármilyen nyelven lehetnek, például magyarul.',
    },
  ],
  related: ['teachers', 'own-words', 'any-language'],
}
