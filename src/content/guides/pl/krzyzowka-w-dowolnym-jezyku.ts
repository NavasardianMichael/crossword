import type { Guide } from '../../types'

export const krzyzowkaWDowolnymJezyku: Guide = {
  key: 'any-language',
  slug: 'krzyzowka-w-dowolnym-jezyku',
  title: 'Jak zrobić krzyżówkę w dowolnym języku: od angielskiego i ukraińskiego po kaszubski i japoński',
  shortTitle: 'Krzyżówka w dowolnym języku',
  metaTitle: 'Krzyżówka w dowolnym języku i alfabecie: jak ją zrobić',
  description:
    'Zrób krzyżówkę w dowolnym języku i alfabecie: znaki diakrytyczne, cyrylica, arabski, hindi albo gruziński, litera po literze. Wydrukuj ją lub udostępnij online.',
  searchTerms: [
    'krzyżówka w dowolnym języku',
    'krzyżówka po angielsku',
    'krzyżówka po ukraińsku',
    'krzyżówka po niemiecku',
    'generator krzyżówek w innym języku',
    'krzyżówka po kaszubsku',
    'krzyżówka cyrylicą',
    'krzyzowka po angielsku',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Większość generatorów krzyżówek zakłada angielski alfabet: dwadzieścia sześć liter, bez ogonków, od lewej do prawej. Kto pisze po polsku, zna to z doświadczenia – „ł” zamienia się w „l”, „ż” w „z”, a krzyżówka po ukraińsku czy po gruzińsku w ogóle nie wchodzi w grę.',
    '[Kreator krzyżówek](/custom) działa odwrotnie. Wybierasz język krzyżówki, dowolny, a słowa są dzielone na kratki tak, jak zapisuje je ten język. Ten poradnik wyjaśnia, co to oznacza dla znaków diakrytycznych, alfabetów, pisma od prawej do lewej i wpisywania liter, i jak uzyskać czysty efekt w twoim języku.',
  ],
  sections: [
    {
      id: 'wybierz-jezyk',
      heading: 'Wybierz język krzyżówki',
      blocks: [
        {
          kind: 'p',
          text: 'W kreatorze **Język krzyżówki** jest na samym początku i nie zależy od języka strony. Trzydzieści trzy języki strony stoją na górze listy, a pod nimi ponad sto kolejnych, od tureckiego i litewskiego po amharski i khmerski. Język, którego nie ma na liście, wybierzesz, wpisując jego kod – na przykład csb dla kaszubskiego.',
        },
        {
          kind: 'p',
          text: 'Język decyduje o trzech rzeczach: jak słowo dzieli się na kratki, jak wyglądają litery (wielkie, jeśli język je ma) i w którą stronę czyta się krzyżówkę. Wybierz go, zanim wpiszesz słowa, żeby sprawdzanie mówiło tym samym językiem co twoja lista.',
        },
      ],
    },
    {
      id: 'litery-i-kratki',
      heading: 'Jedna litera, jedna kratka: znaki diakrytyczne, dwuznaki i pisma',
      blocks: [
        {
          kind: 'p',
          text: 'W językach strony kreator stosuje zasady krzyżówek danego języka. Po polsku „ą”, „ł” i „ż” to osobne litery z własną kratką, a dwuznaki „ch”, „cz” i „sz” zajmują dwie kratki, jak w każdej gazetowej krzyżówce. W hiszpańskim „ñ” jest osobną literą, w rosyjskim „ё” zapisuje się jako „е”, tak jak robią to autorzy krzyżówek, a w ormiańskim „ու” mieści się w jednej kratce.',
        },
        {
          kind: 'p',
          text: 'W każdym innym języku jeden zapisany znak to jedna kratka, razem z akcentami i znakami diakrytycznymi. Kaszubskie „ò”, „ë” czy „ã” zajmuje jedną kratkę, a sylaba w gudżarati albo telugu razem ze znakiem samogłoski to też jedna kratka, tak jak widzi ją czytelnik. Turecki rozróżnia „i” z kropką i bez kropki, a wielkie litery idą według tureckich zasad (i zmienia się w İ). Gruziński, który nie ma wielkich liter, zostaje taki, jak się go pisze.',
        },
        {
          kind: 'list',
          items: [
            '**Długość liczy się w kratkach, nie w naciśnięciach klawiszy.** Słowo z pięciu liter z akcentami to pięć kratek.',
            '**Jedno słowo, same litery.** Spacje, łączniki, apostrofy i cyfry są odrzucane, więc sprawdź wyrazy złożone, zwłaszcza angielskie z łącznikiem.',
            '**Słowa muszą mieć wspólne litery, żeby się skrzyżować.** W językach z wieloma formami liter wybieraj słowa z częstymi literami.',
          ],
        },
      ],
    },
    {
      id: 'od-prawej-do-lewej',
      heading: 'Języki pisane od prawej do lewej',
      blocks: [
        {
          kind: 'p',
          text: 'Arabski, hebrajski, perski, urdu i inne języki pisane od prawej do lewej są tak też układane: słowa poziome zaczynają się z prawej strony, listy haseł biegną w kierunku języka, a wydruk jest lustrzanie odwrócony, żeby do tego pasował. Litery są zapisywane w podstawowej postaci, więc kształty, jakie litery arabskie przybierają w środku słowa, nie mają znaczenia dla diagramu.',
        },
      ],
    },
    {
      id: 'wpisywanie-i-rozwiazywanie',
      heading: 'Wpisywanie słów i rozwiązywanie',
      blocks: [
        {
          kind: 'p',
          text: 'Listę wpiszesz z własnej klawiatury dla danego języka albo wkleisz z dokumentu lub arkusza. Przy rozwiązywaniu opublikowanej krzyżówki w jednym z języków strony ekran dotykowy dostaje klawiaturę z literami tego języka. W każdym innym języku pole wpisywania otwiera własną klawiaturę telefonu lub komputera, razem z metodami wprowadzania, a każdy znak trafia do następnej kratki.',
        },
        {
          kind: 'tip',
          text: 'Na telefonie dodaj klawiaturę danego języka w ustawieniach systemu, zanim zaczniesz rozwiązywać. Japońskie i chińskie metody wprowadzania też działają: zatwierdź znaki, a trafią do diagramu jeden po drugim.',
        },
      ],
    },
    {
      id: 'drukowanie',
      heading: 'Drukowanie w twoim alfabecie',
      blocks: [
        {
          kind: 'p',
          text: 'PDF zawiera czcionki dla pism, których używa, pobierane tylko wtedy, gdy arkusz ich potrzebuje: łacinkę z każdym akcentem, cyrylicę, grekę, pismo ormiańskie, gruzińskie, arabskie i hebrajskie, pisma Indii, tajskie, laotańskie, khmerskie, etiopskie, chińskie, japońskie, koreańskie i inne. Jeśli w krzyżówce są litery pisma, którego wydruk jeszcze nie obsługuje, okno wydruku mówi o tym, zanim zostaną pobrane jakiekolwiek kredyty. Taką krzyżówkę nadal można opublikować i rozwiązywać online.',
        },
        {
          kind: 'p',
          text: 'Tworzenie i poprawianie jest darmowe w każdym języku; każdy wydruk i każda publikacja kosztuje 5 kredytów, a darmowe kredyty, które dostajesz co miesiąc, wystarczają na dwa. Przejście przez kreator krok po kroku opisujemy w poradniku [krzyżówka z własnymi hasłami](/guides/krzyzowka-z-wlasnymi-haslami).',
        },
      ],
    },
    {
      id: 'pomysly',
      heading: 'Pomysły na krzyżówki w innych językach',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Do nauki języka:** odpowiedzi w języku, którego się uczysz, hasła po polsku. [Kreator dla uczących się języków](/custom/learners) od razu to uwzględnia.',
            '**Dla rodziny za granicą:** krzyżówka urodzinowa po angielsku dla wnuków w Londynie albo po ukraińsku dla babci we Lwowie, z hasłami o rodzinie. Zobacz [krzyżówka na prezent](/guides/krzyzowka-na-prezent).',
            '**Dla klasy z uczniami z Ukrainy:** to samo słownictwo w dwóch krzyżówkach, po polsku i po ukraińsku, żeby każdy mógł zacząć od swojego języka.',
            '**Dla języka regionalnego:** krzyżówek po kaszubsku albo po śląsku w druku jest niewiele, więc twoja może być jedną z pierwszych.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'W jakich językach mogę zrobić krzyżówkę?',
      answer:
        'W dowolnym. Trzydzieści trzy języki strony mają własne zasady krzyżówek, a każdy inny język jest dzielony na kratki znak po znaku, tak jak się go pisze.',
    },
    {
      question: 'Czy litery z akcentami zajmują osobne kratki?',
      answer:
        'Litera z akcentem zajmuje jedną kratkę, jak każda inna. W językach strony decydują zasady krzyżówek danego języka: po polsku „ą” to inna litera niż „a”, a po rosyjsku „ё” zapisuje się jako „е”.',
    },
    {
      question: 'Czy mogę zrobić krzyżówkę po arabsku albo po hebrajsku?',
      answer: 'Tak. Języki pisane od prawej do lewej są układane i drukowane od prawej do lewej, a listy haseł biegną w kierunku języka.',
    },
    {
      question: 'Czy hasła mogą być w innym języku niż odpowiedzi?',
      answer:
        'Tak. Tylko odpowiedzi muszą być w języku krzyżówki, hasła mogą być w dowolnym. Tak zwykle wygląda [krzyżówka ze słówkami](/guides/krzyzowka-ze-slowkami) na lekcję języka obcego.',
    },
  ],
  related: ['own-words', 'vocabulary', 'gift'],
}
