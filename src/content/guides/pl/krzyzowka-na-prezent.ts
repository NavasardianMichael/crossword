import type { Guide } from '../../types'

export const krzyzowkaNaPrezent: Guide = {
  key: 'gift',
  slug: 'krzyzowka-na-prezent',
  title: 'Krzyżówka na prezent: jak zrobić osobistą krzyżówkę na urodziny, imieniny albo rocznicę',
  shortTitle: 'Krzyżówka na prezent',
  metaTitle: 'Krzyżówka na prezent: osobista krzyżówka na urodziny',
  description:
    'Zrób osobistą krzyżówkę na urodziny, imieniny albo rocznicę: hasła ze wspólnych wspomnień, ukryta wiadomość na koniec, wydruk do kartki lub link na telefon.',
  searchTerms: [
    'krzyżówka na prezent',
    'personalizowana krzyżówka',
    'krzyżówka na urodziny',
    'krzyżówka na rocznicę',
    'krzyżówka dla chłopaka',
    'krzyżówka dla dziewczyny',
    'krzyżówka na wieczór panieński',
    'krzyzowka na prezent',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Osobista krzyżówka to jeden z tych prezentów, które kosztują niewiele, a pamięta się je latami. Każde hasło to małe wspomnienie: gdzie się poznaliście, przezwisko, którego nie używa nikt inny, bigos, który przypalił się w pierwsze wspólne święta. Rozwiązywanie przypomina przeglądanie albumu ze zdjęciami, słowo po słowie.',
    'Ten poradnik pokazuje, jak taką krzyżówkę zaplanować, jak pisać hasła, na które odpowie tylko ta jedna osoba, jak ukryć wiadomość, która pojawi się po wpisaniu ostatniej litery, i jak ją wręczyć: w kartce, w ramce albo jako link otwierany w telefonie. Zrobisz ją w [kreatorze krzyżówek](/custom/gifts).',
  ],
  sections: [
    {
      id: 'zbierz-slowa',
      heading: 'Zbierz słowa: wspomnienia, imiona i wspólne żarty',
      blocks: [
        {
          kind: 'p',
          text: 'Zacznij od listy na kartce. Pomyśl o ludziach, miejscach, przedmiotach i chwilach, które należą do was dwojga albo do grupy, dla której jest krzyżówka. Na prezent wystarczy dziesięć–piętnaście słów: rozwiązywanie ma zająć przyjemny kwadrans, a nie cały wieczór.',
        },
        {
          kind: 'list',
          items: [
            '**Miejsca:** miasto, w którym się poznaliście, kawiarnia, do której wciąż wracacie, molo w Sopocie albo schronisko w Tatrach z pierwszego wspólnego wyjazdu.',
            '**Imiona:** pies, samochód, któremu nadaliście imię, przyjaciel, o którym wszyscy opowiadają anegdoty.',
            '**Pierwsze razy:** pierwszy wspólny film w kinie, pierwsza potrawa ugotowana dla drugiej osoby, pierwszy koncert.',
            '**Nawyki i żarty:** słowo, które ta osoba zawsze przekręca, piosenka śpiewana pod prysznicem, powiedzonko z rodzinnych obiadów.',
          ],
        },
        {
          kind: 'tip',
          text: 'Każda odpowiedź musi być jednym słowem bez spacji. Dwuczłonową nazwę można zapisać łącznie (MORSKIEOKO), a hasło może o tym uprzedzić: „Nasza pierwsza wspólna wycieczka w góry (dwa słowa pisane łącznie)”.',
        },
      ],
    },
    {
      id: 'napisz-hasla',
      heading: 'Napisz hasła, na które odpowie tylko ta osoba',
      blocks: [
        {
          kind: 'p',
          text: 'Urok osobistej krzyżówki tkwi w hasłach. Hasło jak ze słownika zamienia wspomnienie w quiz, a osobiste przywołuje tamtą chwilę. Pisz je tak, jak mówisz do tej osoby na co dzień, z waszymi słowami i waszym poczuciem humoru.',
        },
        {
          kind: 'compare',
          weak: 'Miasto we Włoszech (6 liter)',
          strong: 'Tu na pierwszych wakacjach twoje lody wylądowały na bruku (6 liter)',
        },
        {
          kind: 'p',
          text: 'Dorzuć dwa–trzy łatwe hasła na rozgrzewkę, a najtrudniejsze wspomnienie zostaw dla słowa, które krzyżuje się z kilkoma innymi – wtedy litery z sąsiednich słów podpowiedzą. Jeśli krzyżówkę będzie rozwiązywać całe towarzystwo, na przykład na imieninach albo na wieczorze panieńskim, wybieraj wspomnienia wspólne dla wszystkich, a nie prywatne.',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'Jej popisowe ciasto z jabłkami', answer: 'szarlotka' },
            { clue: 'Tam co lato jeździliśmy pod namiot', answer: 'mazury' },
            { clue: 'Gra w karty, w której babcia zawsze wygrywa', answer: 'tysiąc' },
            { clue: 'Rudy kot, który spał na jej robótkach', answer: 'filemon' },
          ],
        },
      ],
    },
    {
      id: 'ukryta-wiadomosc',
      heading: 'Ukryj wiadomość na koniec',
      blocks: [
        {
          kind: 'p',
          text: 'W panelu **Tytuł i dodatki** pole **Wiadomość po rozwiązaniu** mieści kilka zdań, które pojawią się na udostępnionej stronie w chwili, gdy krzyżówka będzie gotowa. Mogą to być życzenia urodzinowe, oświadczyny, zagadka prowadząca do prawdziwego prezentu („Zajrzyj za kanapę”) albo początek podchodów z drugą krzyżówką.',
        },
        {
          kind: 'p',
          text: 'Wiadomość jest częścią strony, więc ktoś, kto zajrzy w jej kod, mógłby ją znaleźć. Traktuj ją jak niespodziankę, a nie jak sekret: żadnych haseł do kont ani adresów. Na wydruku wiadomości nie ma – napisz ją w kartce albo dopisz ręcznie pod diagramem.',
        },
      ],
    },
    {
      id: 'klasyczna-czy-szwedzka',
      heading: 'Krzyżówka klasyczna czy szwedzka?',
      blocks: [
        {
          kind: 'p',
          text: '**Krzyżówka szwedzka** ma hasła w diagramie, ze strzałkami, więc cała mieści się na jednej kartce i wygląda zabawnie – dobry wybór do druku. Hasła muszą być krótkie (do 24 znaków), co pasuje do imion i szybkich skojarzeń. **Klasyczna krzyżówka** ma listę haseł obok diagramu i miejsce na dłuższe hasła, do 120 znaków, które opowiadają małe historie: lepszy wybór, gdy to właśnie hasła są prezentem.',
        },
      ],
    },
    {
      id: 'jak-wreczyc',
      heading: 'Do kartki, do ramki albo na telefon',
      blocks: [
        {
          kind: 'list',
          items: [
            '**W kartce:** wydrukuj PDF, przytnij i włóż do kartki z życzeniami. Wychodzi czytelnie na zwykłej domowej drukarce.',
            '**W ramce:** wydrukuj też stronę z rozwiązaniem, a po wszystkim oprawcie wypełniony diagram na pamiątkę.',
            '**Jako link:** opublikuj krzyżówkę i wyślij link. Obdarowana osoba rozwiąże ją na telefonie, gdziekolwiek będzie, a ty zobaczysz, kiedy skończyła się zabawa i ile trwała.',
            '**Na przyjęciu:** wyślij jeden link wszystkim gościom na grupowy czat i zobacz, kto skończy pierwszy, albo wydrukuj kilka egzemplarzy i ścigajcie się na papierze.',
          ],
        },
        {
          kind: 'p',
          text: 'Tworzenie i poprawianie jest darmowe; wydruk albo opublikowany link kosztuje za każdym razem 5 kredytów, a darmowe kredyty, które dostajesz co miesiąc, wystarczają na dwa. Krzyżówka zapisuje się w trakcie pisania, więc możesz pracować nad nią przez kilka wieczorów. Opis każdego przycisku znajdziesz w poradniku [krzyżówka z własnymi hasłami](/guides/krzyzowka-z-wlasnymi-haslami).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Ile słów powinna mieć krzyżówka na prezent?',
      answer:
        'Od dziesięciu do piętnastu: tyle wspomnień, żeby krzyżówka wydawała się pełna, i na tyle mało, żeby skończyć ją z uśmiechem. Kreator przyjmuje od 5 do 50 słów.',
    },
    {
      question: 'Czy wiadomość na koniec może zostać tajemnicą?',
      answer:
        'Pojawia się dopiero po rozwiązaniu, więc zostaje niespodzianką. Jest jednak częścią strony i każdy, kto zajrzy w jej kod, może ją przeczytać: nie wpisuj niczego naprawdę prywatnego.',
    },
    {
      question: 'Czy mogę zrobić krzyżówkę w innym języku?',
      answer:
        'Tak, w dowolnym, niezależnie od języka tej strony. Wybierz go w polu Język krzyżówki: krzyżówka w ojczystym języku ukochanej osoby albo w języku, którym mówili dziadkowie, to jeszcze bardziej osobisty prezent. Zobacz [krzyżówka w dowolnym języku](/guides/krzyzowka-w-dowolnym-jezyku).',
    },
    {
      question: 'Czy obdarowana osoba zobaczy, kto zrobił krzyżówkę?',
      answer: 'Tylko jeśli napiszesz to w tytule albo w wiadomości. Udostępniona strona pokazuje krzyżówkę, a nie twoje imię czy konto.',
    },
  ],
  related: ['own-words', 'any-language', 'make'],
}
