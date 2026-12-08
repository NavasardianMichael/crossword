import type { Guide } from '../../types'

export const keresztrejtvenyBarmilyenNyelven: Guide = {
  key: 'any-language',
  slug: 'keresztrejtveny-barmilyen-nyelven',
  title: 'Keresztrejtvény bármilyen nyelven: angoltól és szlováktól a grúzig és a japánig',
  shortTitle: 'Keresztrejtvény bármilyen nyelven',
  metaTitle: 'Keresztrejtvény készítés bármilyen nyelven és ábécével',
  description:
    'Készíts keresztrejtvényt bármilyen nyelven és ábécével: ékezetek, cirill betűk, arab, hindi vagy grúz írás betűről betűre. Nyomtasd ki, vagy oszd meg online.',
  searchTerms: [
    'keresztrejtvény bármilyen nyelven',
    'angol keresztrejtvény készítés',
    'német keresztrejtvény készítő',
    'idegen nyelvű keresztrejtvény',
    'keresztrejtvény ékezetekkel',
    'többnyelvű keresztrejtvény készítő',
    'keresztrejtveny angolul',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'A legtöbb keresztrejtvény-készítő az angol ábécéből indul ki: huszonhat betű, ékezetek nélkül, balról jobbra. Magyarul ez hamar kevés: hová kerül az ő és az ű, és mi lesz a hosszú í-vel? Más írásokkal még rosszabb a helyzet, a cirill betűktől a grúz írásig sok nyelvet egyáltalán nem ismernek ezek a programok.',
    'A [keresztrejtvény-készítő](/custom) fordítva működik. Te választod ki a rejtvény nyelvét, bármilyen nyelvet, és a szavakat úgy osztja mezőkre, ahogy az a nyelv írja őket. Ez az útmutató elmagyarázza, mit jelent ez az ékezeteknél, az ábécéknél, a jobbról balra írt nyelveknél és a gépelésnél, és hogyan kapsz tiszta eredményt a saját nyelveden.',
  ],
  sections: [
    {
      id: 'nyelv-kivalasztasa',
      heading: 'Válaszd ki a rejtvény nyelvét',
      blocks: [
        {
          kind: 'p',
          text: 'A készítőben **A rejtvény nyelve** az első lépés, és független az oldal nyelvétől. A lista tetején az oldal harminchárom nyelve áll, alattuk további száz nyelv név szerint, a szlováktól és a horváttól a töröktől és a grúztól az amharáig és a khmerig, és bármely más nyelv kódját is beírhatod, amelyet a böngésződ ismer.',
        },
        {
          kind: 'p',
          text: 'A nyelv három dolgot dönt el: hogyan vágja mezőkre a szavakat, hogyan jelennek meg a betűk (nagybetűvel, ahol a nyelvben van nagybetű), és melyik irányba olvasható a rejtvény. Még a szavak begépelése előtt válaszd ki, hogy az ellenőrzések ugyanazt a nyelvet beszéljék, mint a listád.',
        },
      ],
    },
    {
      id: 'betuk-es-mezok',
      heading: 'Egy betű, egy mező: ékezetek, kettős betűk, írásrendszerek',
      blocks: [
        {
          kind: 'p',
          text: 'Az oldal saját nyelveinél a készítő az adott nyelv rejtvényszabályait követi. A magyarban minden ékezetes magánhangzó külön betű: az o, az ó, az ö és az ő négy különböző mező, a kettős betűk (cs, gy, sz, zs) pedig betűnként két mezőt foglalnak. A spanyolban az ñ önálló betű, az oroszban az ё helyett е áll, ahogy a rejtvényszerkesztők írják, az örményben az ու egyetlen mező. Az olaszban és a franciában viszont elmarad az ékezet, ahogy az ottani újságokban is: az olasz CAFFÈ a rácsban CAFFE.',
        },
        {
          kind: 'p',
          text: 'Minden más nyelvben minden leírt karakter egy mező, a jelekkel és az ékezetekkel együtt. A szlovák ä, ô vagy ľ egy-egy mező, egy gudzsaráti vagy telugu szótag a magánhangzójelével együtt szintén egy, ahogy az olvasó látja. A török megkülönbözteti a pontos és a pont nélküli i-t, és a nagybetűk a török szabályt követik (az i-ből İ lesz). A grúz írásnak nincsenek nagybetűi, ezért úgy jelenik meg, ahogy írják.',
        },
        {
          kind: 'list',
          items: [
            '**A hossz mezőkben értendő, nem leütésekben.** Egy ötbetűs, ékezetes szó öt mező.',
            '**Egy szó, csak betűkből.** A szóközt, a kötőjelet, az aposztrófot és a számjegyet a készítő nem fogadja el, ezért figyelj az összetett szavakra.',
            '**A szavaknak közös betű kell a keresztezéshez.** Egy sokféle betűformát használó nyelvben válassz gyakori betűket tartalmazó szavakat, az segít a rácsnak.',
          ],
        },
      ],
    },
    {
      id: 'jobbrol-balra',
      heading: 'Jobbról balra írt nyelvek',
      blocks: [
        {
          kind: 'p',
          text: 'Az arab, a héber, a perzsa, az urdu és a többi jobbról balra írt nyelv rejtvénye jobbról balra épül fel: a vízszintes szavak jobb oldalon kezdődnek, a meghatározások listája a nyelv irányában olvasható, és a nyomtatott lap is tükrözve jelenik meg. A betűk alapalakjukban tárolódnak, így az arab betűk szón belüli alakváltozásai nem számítanak a rácsnak.',
        },
      ],
    },
    {
      id: 'gepeles-es-fejtes',
      heading: 'A szavak begépelése és a fejtés',
      blocks: [
        {
          kind: 'p',
          text: 'A lista megadásához használd a nyelv saját billentyűzetkiosztását, vagy illeszd be a szavakat egy dokumentumból vagy táblázatból. Ha egy közzétett rejtvény az oldal valamelyik nyelvén készült, érintőképernyőn az adott nyelv betűit tartalmazó képernyő-billentyűzet jelenik meg. Minden más nyelvnél egy beviteli mező nyitja meg a telefon vagy a számítógép saját billentyűzetét, a beviteli módszerekkel együtt, és minden karakter a következő mezőbe kerül.',
        },
        {
          kind: 'tip',
          text: 'Telefonon a fejtés előtt add hozzá a nyelv billentyűzetét a rendszerbeállításokban. A japán és a kínai beviteli módszer is működik: hagyd jóvá a karaktereket, és egyenként kerülnek a rácsba.',
        },
      ],
    },
    {
      id: 'nyomtatas',
      heading: 'Nyomtatás a saját ábécéddel',
      blocks: [
        {
          kind: 'p',
          text: 'A PDF magával viszi a használt írásrendszerek betűtípusait, és csak akkor tölti le őket, amikor egy lapnak szüksége van rájuk: a latin írást minden ékezettel, a cirill, a görög, az örmény, a grúz, az arab és a héber írást, India írásait, a thai, a lao, a khmer és az etióp írást, a kínait, a japánt, a koreait és még sok mást. Ha egy rejtvényben olyan írás betűi vannak, amelyet a nyomtatás még nem tud megjeleníteni, a nyomtatási ablak ezt még fizetés előtt jelzi; egy ilyen rejtvényt ettől még közzétehetsz, és online megfejthető.',
        },
        {
          kind: 'p',
          text: 'A készítés és a szerkesztés minden nyelven ingyenes. Minden nyomtatás és minden közzététel 5 kreditbe kerül, a havonta járó 11 ingyenes kredit pedig kettőre elég. A készítő lépésről lépésre bemutatását a [keresztrejtvény saját szavakkal](/guides/keresztrejtveny-sajat-szavakkal) című útmutatóban találod.',
        },
      ],
    },
    {
      id: 'otletek',
      heading: 'Ötletek idegen nyelvű keresztrejtvényekhez',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Nyelvtanulóknak:** a megfejtések a tanult nyelven, a meghatározások magyarul. A [keresztrejtvény-készítő nyelvtanulóknak](/custom/learners) eleve így indul.',
            '**A külföldön élő családnak:** születésnapi rejtvény a nagyszülők nyelvén, vagy épp magyarul a kint nevelkedő unokáknak, a családról szóló meghatározásokkal. Lásd: [keresztrejtvény ajándékba](/guides/keresztrejtveny-ajandekba).',
            '**Szakkörnek vagy osztálynak:** egy szlovák, török vagy koreai tanfolyam szavai, kinyomtatva a következő órára.',
            '**Kevés rejtvénnyel bíró nyelvekhez:** sok nyelvnek nincs nyomtatott rejtvényhagyománya, a te rejtvényed lehet az egyik első.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Milyen nyelveken készíthetek keresztrejtvényt?',
      answer:
        'Bármilyen nyelven. Az oldal harminchárom nyelve a saját rejtvényszabályait követi, minden más nyelvet pedig karakterenként oszt mezőkre a készítő, ahogy írják.',
    },
    {
      question: 'Külön mezőt kapnak az ékezetes betűk?',
      answer:
        'Egy ékezetes betű egy mezőt foglal, mint bármely más betű. Az oldal nyelveinél az adott nyelv rejtvényszabályai döntenek: a magyarban például az á és az a két külön betű, az olaszban viszont az ékezet elmarad.',
    },
    {
      question: 'Készíthetek keresztrejtvényt arabul vagy héberül?',
      answer: 'Igen. A jobbról balra írt nyelvek rejtvénye jobbról balra épül fel és nyomtatódik, a meghatározások listája pedig a nyelv irányában olvasható.',
    },
    {
      question: 'Lehetnek a meghatározások más nyelven, mint a megfejtések?',
      answer:
        'Igen. Csak a megfejtéseknek kell a rejtvény nyelvén lenniük, a meghatározások bármilyen nyelven lehetnek. A szókincsgyakorló rejtvények általában így készülnek, lásd a [szókincs-keresztrejtvényről](/guides/szokincs-keresztrejtveny) szóló útmutatót.',
    },
  ],
  related: ['own-words', 'vocabulary', 'gift'],
}
