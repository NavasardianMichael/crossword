import type { Guide } from '../../types'

export const keresztrejtvenySajatSzavakkal: Guide = {
  key: 'own-words',
  slug: 'keresztrejtveny-sajat-szavakkal',
  title: 'Keresztrejtvény saját szavakkal: így készíts rejtvényt a saját szólistádból és meghatározásaidból',
  shortTitle: 'Keresztrejtvény saját szavakkal',
  metaTitle: 'Keresztrejtvény készítő saját szavakkal, lépésről lépésre',
  description:
    'Készíts keresztrejtvényt a saját szavaidból: írd be vagy illeszd be őket, rakd össze a rácsot, adj neki címet, aztán nyomtasd ki, vagy küldd el linkkel.',
  searchTerms: [
    'keresztrejtvény saját szavakkal',
    'saját keresztrejtvény készítése',
    'keresztrejtvény készítő saját meghatározásokkal',
    'egyedi keresztrejtvény készítés',
    'keresztrejtvény szólistából',
    'keresztrejtvény készítő ingyen',
    'keresztrejtveny sajat szavakkal',
    'custom crossword maker magyarul',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Van, amikor a szavaknak a sajátjaidnak kell lenniük: az e heti szókincs, a születésnapi társaság nevei, egy nyaralás helyszínei vagy a csapat belső poénjai. Egy saját szólistából készült keresztrejtvény olyat mond, amit egyetlen kész rejtvény sem tud, és aki fejti, pontosan érzi, hogy neki készült.',
    'Ez az útmutató végigvezet a [keresztrejtvény-készítőn](/custom) az üres laptól a kész rejtvényig: hogyan válaszd ki a nyelvet és a formát, hogyan add meg a szavakat és a meghatározásokat, hogyan rakd össze a rácsot, hogyan adj hozzá címet és üzenetet, végül hogyan nyomtasd ki, vagy oszd meg egy oldalként, amelyet mások online fejtenek meg.',
  ],
  sections: [
    {
      id: 'jo-szolista',
      heading: 'Mielőtt nekikezdesz: egy jó szólista',
      blocks: [
        {
          kind: 'p',
          text: 'A keresztrejtvény annyit ér, amennyit a szavai, ezért szánj egy percet a listára, mielőtt begépeled. A készítő **5–50 szót** fogad el, mindegyik **egyetlen, 2–20 betűs szó**: szóköz, kötőjel, aposztróf és számjegy nélkül, mert minden mezőbe egy betű kerül. Egy többszavas nevet írj egybe (a Szent István helyett SZENTISTVÁN), és jelezd a meghatározásban, vagy válassz helyette egyetlen szót.',
        },
        {
          kind: 'list',
          items: [
            '**Keverd a hosszúságokat.** A hosszú szavak adják a rács gerincét, és sok másikat keresztezhetnek, a rövidek pedig kitöltik a réseket.',
            '**Figyelj a betűkre.** A szavak egy közös betűn keresztezik egymást, ezért egy csupa ritka betűből álló szót (például a QUIZ-t) nehéz elhelyezni. A gyakori betűk, mint az E, az A, a T, az L és a K, sokat segítenek.',
            '**Az ékezet is betű.** Magyarul az a és az á két külön betű, így a KAR és a KÁR második betűje nem lehet közös mező. A kettős betűk, mint a CS vagy az SZ, betűnként két mezőt foglalnak.',
            '**10–20 szó** a legtöbb rejtvényhez kényelmes méret: elég ahhoz, hogy teljesnek hasson, és elég rövid ahhoz, hogy a fejtő egy ültő helyében végezzen vele.',
          ],
        },
      ],
    },
    {
      id: 'nyelv-es-forma',
      heading: '1. lépés: válaszd ki a nyelvet és a formát',
      blocks: [
        {
          kind: 'p',
          text: '**A rejtvény nyelve** független az oldal nyelvétől, így magyar felületen is készíthetsz angol vagy német rejtvényt. Bármilyen nyelv lehet, nem csak az oldal harminchárom nyelve: a készítő úgy számolja a betűket, ahogy az adott nyelv írja őket. A részleteket a [keresztrejtvény bármilyen nyelven](/guides/keresztrejtveny-barmilyen-nyelven) című útmutató írja le.',
        },
        {
          kind: 'p',
          text: 'Utána válassz formát. A **klasszikus keresztrejtvényben** számozott mezők vannak, a meghatározások pedig a rács mellett állnak, vízszintesen és függőlegesen, egyenként legfeljebb 120 karakterrel. A **skandináv rejtvény** minden meghatározást a rácsba tesz, egy nyíllal a megfejtése felé. Mutatós, de rövid, legfeljebb 24 karakteres meghatározások kellenek hozzá, és minden szó elé egy meghatározásmező. Ha bizonytalan vagy, kezdj a klasszikussal.',
        },
      ],
    },
    {
      id: 'szavak-es-meghatarozasok',
      heading: '2. lépés: add meg a szavakat és a meghatározásokat',
      blocks: [
        {
          kind: 'p',
          text: 'Minden megfejtést és a hozzá tartozó meghatározást egy-egy sorba írsz, vagy behozod a már meglévő listádat. A **Lista beillesztése** soronként egy párt vár, tabulátorral (ahogy Excelből vagy a Google Táblázatokból másolod), gondolatjellel, kötőjellel vagy kettősponttal elválasztva, és mielőtt bármit hozzáadna, megmutatja, mit értett belőle. A **Fájl feltöltése** egy CSV- vagy Excel-fájl első két oszlopát olvassa be, a fejlécsort pedig felismeri és kihagyja.',
        },
        {
          kind: 'p',
          text: 'A készítő már gépelés közben ellenőriz minden sort: azonnal jelzi, ha egy szóban szóköz van, ha egy szó kétszer szerepel, ha hiányzik vagy túl hosszú a meghatározás. Ha egy meghatározás tartalmazza a saját megfejtését, finoman figyelmeztet, hiszen az elárulja a választ.',
        },
        {
          kind: 'compare',
          weak: 'Gyümölcs (6 betű)',
          strong: 'Ebből főzte a nagymama a lekvárt a gombóchoz (6 betű)',
        },
        {
          kind: 'p',
          text: 'A jó meghatározás egyetlen megfejtésre mutat. Ha több szó is illene rá, adj hozzá egy részletet: egy helyet, egy szokást, egy közös emléket, amelyet a fejtővel megosztasz.',
        },
      ],
    },
    {
      id: 'racs-keszitese',
      heading: '3. lépés: rakd össze a rácsot',
      blocks: [
        {
          kind: 'p',
          text: 'Nyomd meg a **Rács készítése** gombot, és minden szó helyet kap: a rács addig nő, amíg mindegyik el nem fér benne. A **Keverés** gombbal annyiszor kérhetsz új elrendezést, ahányszor csak akarsz, ingyen. Az előnézetben kitöltve látod a megfejtéseket, ahogy csak a rejtvény készítője látja őket.',
        },
        {
          kind: 'p',
          text: 'Ha egy szónak egyetlen közös betűje sincs a többivel, a készítő még az összerakás előtt megnevezi: adj hozzá egy szót, amely összeköti a többivel, vagy cseréld le. Ritkán előfordul, hogy egy szó így sem fér be. Ilyenkor egy összekötő szó, egy újabb keverés vagy a skandináv helyett a klasszikus forma általában megoldja.',
        },
      ],
    },
    {
      id: 'simitasok',
      heading: '4. lépés: cím és utolsó simítások',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Cím és feladat:** miről szól a rejtvény, és hogyan kell megfejteni. A rács fölött jelenik meg.',
            '**Szólista:** a rejtvény alatt felsorolja az összes megfejtést, így a fejtés sokkal könnyebb lesz. Gyerekeknek és kezdőknek ideális.',
            '**Megoldókulcs:** egy utolsó oldalt ad a PDF-hez a kitöltött ráccsal.',
            '**Ellenőrzés és felfedés:** te döntöd el, hogy az online fejtők ellenőrizhetnek-e betűket, és felfedhetnek-e szavakat. Nekik ez mindig ingyenes.',
            '**Üzenet a megfejtés után:** abban a pillanatban jelenik meg, amikor az utolsó betű is a helyére kerül. Tökéletes egy [ajándék keresztrejtvényhez](/guides/keresztrejtveny-ajandekba).',
          ],
        },
        {
          kind: 'tip',
          text: 'Minden, amit beírsz, gépelés közben mentődik ebben a böngészőben, bejelentkezve pedig a fiókodban is. Bezárhatod az oldalt, és később folytathatod, akár egy másik eszközön. A bejelentkezés előtt elkezdett rejtvényeid is átkerülnek a fiókodba.',
        },
      ],
    },
    {
      id: 'nyomtatas-vagy-megosztas',
      heading: '5. lépés: nyomtasd ki vagy oszd meg',
      blocks: [
        {
          kind: 'p',
          text: 'A **Nyomtatás** PDF-et készít az üres ráccsal, a meghatározásokkal, és ha bekapcsoltad őket, a szólistával és a megoldókulccsal. A **Közzététel** egy oldalt hoz létre, amelyen bárki megfejtheti a rejtvényt a böngészőben, telefonon vagy számítógépen, fiók nélkül. Kapsz egy linket, amelyet elküldhetsz, és látod, ki fejtette meg és mennyi idő alatt. Ha később módosítod a rejtvényt, és újra közzéteszed, a link ugyanaz marad, a fejtők pedig már az új változatot kapják.',
        },
        {
          kind: 'p',
          text: 'A készítés, a szerkesztés és a rács összerakása ingyenes. Minden nyomtatás és minden közzététel 5 kreditbe kerül, a havonta járó 11 ingyenes kredit pedig két ilyenre elég (lásd a [krediteket](/credits)). Bejelentkezve, megerősített e-mail-címmel nyilvánossá is teheted a közzétett rejtvényt: ha legalább 10 szóból áll, és már legalább hárman megfejtették, bekerülhet a játékosok rejtvényeit bemutató [galériába](/custom/gallery).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Ingyenes saját szavakból keresztrejtvényt készíteni?',
      answer:
        'A készítés, a szerkesztés és a rács összerakása ingyenes, akárhányszor. A PDF nyomtatása vagy egy oldal közzététele alkalmanként 5 kredit, a havonta járó 11 ingyenes kredit pedig kettőre elég.',
    },
    {
      question: 'Hány szó lehet a rejtvényemben?',
      answer: '5 és 50 között, mindegyik egyetlen, 2–20 betűs szó. A legtöbb rejtvényhez 10–20 szó a jó méret.',
    },
    {
      question: 'Írhatok szóközös kifejezést vagy kétszavas nevet?',
      answer:
        'Így nem: minden mezőbe egy betű kerül, ezért a megfejtés egyetlen szó. Írd egybe a kifejezést (SZENTISTVÁN), és jelezd a meghatározásban, vagy válassz helyette egyetlen szót.',
    },
    {
      question: 'Ír bármit is a mesterséges intelligencia?',
      answer:
        'Nem. A szavak és a meghatározások a tieid, a kód csak elhelyezi őket a rácsban. Az MI kizárólag az oldal többi részén található kész rejtvényeket írja.',
    },
  ],
  related: ['make', 'gift', 'vocabulary', 'any-language'],
}
