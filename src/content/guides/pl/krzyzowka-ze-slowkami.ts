import type { Guide } from '../../types'

export const krzyzowkaZeSlowkami: Guide = {
  key: 'vocabulary',
  slug: 'krzyzowka-ze-slowkami',
  title: 'Krzyżówka ze słówkami na lekcję: jak zrobić ją z własnej listy słów',
  shortTitle: 'Krzyżówka ze słówkami na lekcję',
  metaTitle: 'Krzyżówka ze słówkami: generator z własnej listy słów',
  description:
    'Zamień listę słówek z działu w krzyżówkę: hasła, które każą przypomnieć sobie słowo, karta pracy do druku z rozwiązaniem albo link do rozwiązania online.',
  searchTerms: [
    'krzyżówka ze słówkami',
    'krzyżówka do nauki słówek',
    'krzyżówka z angielskimi słówkami',
    'generator krzyżówek dla nauczycieli',
    'krzyżówka z własnej listy słów',
    'karta pracy krzyżówka',
    'krzyżówka do druku z rozwiązaniem',
    'krzyzowka ze slowkami',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Sama lista słówek każe je rozpoznać. Krzyżówka każe przypomnieć sobie każde słowo z jego znaczenia i zapisać je litera po literze, a krzyżujące się wyrazy na bieżąco sprawdzają pisownię. Dlatego krzyżówka ułożona ze słów, które naprawdę pojawiły się na lekcji, to jedna z najbardziej przydatnych kart pracy, jakie można rozdać.',
    'Ten poradnik pokazuje, jak zamienić listę z działu w krzyżówkę w [kreatorze dla nauczycieli](/custom/teachers): które słowa wybrać, jak pisać hasła, które uczą, i jak wykorzystać gotową krzyżówkę na lekcji, na papierze albo online. Przyda się też rodzicom, korepetytorom i każdemu, kto uczy się sam.',
  ],
  sections: [
    {
      id: 'wybierz-slowa',
      heading: 'Wybierz słowa',
      blocks: [
        {
          kind: 'p',
          text: 'Weź słowa z jednego działu, jednej czytanki albo jednego tygodnia lekcji, żeby krzyżówka powtarzała jeden temat. **Od 10 do 20 słów** wygodnie mieści się w jednej lekcji; kreator przyjmuje od 5 do 50. Każda odpowiedź musi być jednym słowem złożonym z samych liter, więc czasownik frazowy albo termin dwuwyrazowy trzeba podać inaczej: jako jedno słowo albo dwa słowa pisane łącznie, z dopiskiem w haśle.',
        },
        {
          kind: 'list',
          items: [
            '**Kluczowe słowa niech będą długie.** Długie wyrazy krzyżują się z wieloma innymi i trzymają diagram w całości.',
            '**Dodaj kilka krótkich, łatwych słów**, żeby słabsi uczniowie mieli od czego zacząć.',
            '**Ortografia też się sprawdzi:** hasło może być zdaniem z luką, a odpowiedzią słowo z „ó”, „rz” albo „ch”, które trzeba poprawnie zapisać. Jedna zła litera i krzyżujące się słowa przestają pasować.',
          ],
        },
      ],
    },
    {
      id: 'hasla-ktore-ucza',
      heading: 'Pisz hasła, które uczą',
      blocks: [
        {
          kind: 'p',
          text: 'To hasło decyduje, co krzyżówka ćwiczy. Definicja ćwiczy znaczenie, zdanie z luką – użycie w kontekście, tłumaczenie – język obcy, a synonim albo antonim poszerza słownictwo wokół danego słowa. Różne rodzaje haseł w jednej krzyżówce sprawiają, że nie robi się nudno.',
        },
        {
          kind: 'compare',
          weak: 'Pogoda (5 liter)',
          strong: 'Deszcz, śnieg albo grad spadający z chmur (5 liter)',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'Zamiana wody w parę pod wpływem ciepła słońca', answer: 'parowanie' },
            { clue: 'Mieści większość wody na Ziemi', answer: 'ocean' },
            { clue: 'Para wodna zebrana wysoko na niebie', answer: 'chmura' },
            { clue: 'Przeciwieństwo zamarzania, gdy lód w kałuży znika w ciepły dzień', answer: 'topnienie' },
          ],
        },
        {
          kind: 'tip',
          text: 'Pisz hasła tak, jak słowo zostało wyjaśnione na lekcji. Uczniowie przypomną sobie wtedy twoje wyjaśnienie, a nie definicję ze słownika, a krzyżówka przy okazji pokaże, co naprawdę zrozumieli.',
        },
      ],
    },
    {
      id: 'zrob-krzyzowke',
      heading: 'Zrób krzyżówkę w kilka minut',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Otwórz [kreator dla nauczycieli](/custom/teachers): startuje z klasyczną krzyżówką, włączonym rozwiązaniem i listą słów, a sprawdzanie i odkrywanie liter jest dla rozwiązujących wyłączone.',
            'Wklej listę, jedno słowo i jego hasło w wierszu, prosto z arkusza albo dokumentu, albo wgraj plik CSV lub Excela.',
            'Kliknij **Ułóż diagram**, a potem **Przetasuj**, aż układ ci się spodoba.',
            'Dodaj tytuł („Dział 4: obieg wody w przyrodzie”) i jedno zdanie instrukcji.',
            'Wydrukuj PDF albo opublikuj krzyżówkę i wyślij link.',
          ],
        },
        {
          kind: 'p',
          text: 'Wyłącz **listę słów**, jeśli chcesz trudniejszej wersji: wtedy uczniowie muszą wydobyć każde słowo z pamięci. Zostaw ją włączoną w młodszych klasach i dla uczniów, którzy potrzebują wsparcia – wtedy zadanie polega na dopasowaniu znaczenia do słowa, a nie na przypominaniu sobie od zera.',
        },
      ],
    },
    {
      id: 'na-papierze-czy-online',
      heading: 'Na papierze czy online',
      blocks: [
        {
          kind: 'p',
          text: '**PDF** ma pusty diagram i hasła na pierwszej stronie, a przy włączonym rozwiązaniu także wypełniony diagram na ostatniej, do sprawdzania. Dobrze wychodzi na czarno-białym szkolnym ksero. Wszystkie egzemplarze są takie same, więc odpowiedzi można omówić razem z całą klasą.',
        },
        {
          kind: 'p',
          text: '**Opublikowana strona** sprawdzi się przy pracy domowej i lekcjach zdalnych: uczniowie otwierają link na telefonie albo komputerze, bez konta, i piszą prosto w diagramie. Widzisz, kto rozwiązał krzyżówkę i ile mu to zajęło. Jeśli poprawisz listę i opublikujesz ponownie, link zostaje ten sam, a uczniowie zaczynają nową wersję.',
        },
      ],
    },
    {
      id: 'pomysly',
      heading: 'Pomysły na krzyżówki ze słówkami',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Przed nowym tekstem:** rozdaj krzyżówkę z włączoną listą słów przed czytanką albo lekturą, żeby uczniowie najpierw poznali kluczowe słowa.',
            '**Powtórka przed sprawdzianem:** te same słowa, lista słów wyłączona – zamiast kolejnej kartkówki.',
            '**Uczniowie układają:** daj parom listę dziesięciu słów i poproś, żeby napisały hasła i zrobiły krzyżówkę dla innej pary.',
            '**Języki obce:** odpowiedzi po angielsku albo po niemiecku, hasła po polsku – albo odwrotnie, w trudniejszej wersji. Zajrzyj do [kreatora dla uczących się języków](/custom/learners).',
          ],
        },
        {
          kind: 'p',
          text: 'Tworzenie i poprawianie jest darmowe; wydruk albo publikacja kosztuje za każdym razem 5 kredytów, a darmowe kredyty, które dostajesz co miesiąc, wystarczają na dwa. Gotowe krzyżówki na wybrany temat, pisane dla ciebie, opisujemy w poradniku [krzyżówki dla dzieci i na lekcję](/guides/krzyzowki-dla-dzieci).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Czy mogę zrobić krzyżówkę z własnej listy słówek?',
      answer:
        'Tak. Wklej albo wgraj listę z hasłem do każdego słowa, a kreator wpasuje wszystkie słowa w diagram. Możesz ją wydrukować z rozwiązaniem albo udostępnić jako link.',
    },
    {
      question: 'Czy krzyżówka do druku ma rozwiązanie?',
      answer:
        'Tak, jeśli rozwiązanie jest włączone: PDF kończy się wtedy stroną z wypełnionym diagramem. W kreatorze dla nauczycieli jest włączone od początku.',
    },
    {
      question: 'Czy uczniowie muszą zakładać konto?',
      answer: 'Nie. Każdy, kto ma link, rozwiązuje krzyżówkę w przeglądarce, za darmo. Ty decydujesz, czy mogą sprawdzać i odkrywać litery.',
    },
    {
      question: 'Czy mogę zrobić krzyżówkę na lekcję angielskiego albo niemieckiego?',
      answer:
        'Tak, w dowolnym języku i alfabecie. Odpowiedzi są w języku krzyżówki, a hasła mogą być w dowolnym języku, na przykład po polsku.',
    },
  ],
  related: ['teachers', 'own-words', 'any-language'],
}
