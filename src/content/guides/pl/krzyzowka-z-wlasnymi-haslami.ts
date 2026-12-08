import type { Guide } from '../../types'

export const krzyzowkaZWlasnymiHaslami: Guide = {
  key: 'own-words',
  slug: 'krzyzowka-z-wlasnymi-haslami',
  title: 'Jak zrobić krzyżówkę z własnymi słowami i hasłami: kreator krok po kroku',
  shortTitle: 'Krzyżówka z własnymi hasłami',
  metaTitle: 'Krzyżówka z własnymi hasłami: kreator krok po kroku',
  description:
    'Zrób krzyżówkę z własnej listy słów i haseł: wpisz je albo wklej, ułóż diagram, dodaj tytuł, a potem wydrukuj PDF lub wyślij link. Układanie jest za darmo.',
  searchTerms: [
    'krzyżówka z własnymi hasłami',
    'generator krzyżówek z własnymi hasłami',
    'krzyżówka z własnych słów',
    'stwórz krzyżówkę z własnymi słowami',
    'kreator krzyżówek',
    'personalizowana krzyżówka',
    'krzyzowka z wlasnymi haslami',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Czasem słowa muszą być twoje: słówka z bieżącego tygodnia, imiona gości na osiemnastce, miejsca z wakacji na Mazurach albo firmowe powiedzonka, które rozumie tylko wasz zespół. Krzyżówka ułożona z własnej listy mówi coś, czego nie powie żadna gotowa łamigłówka z kiosku, a osoba, która ją rozwiązuje, od razu czuje, że powstała specjalnie dla niej.',
    'Ten poradnik prowadzi przez [kreator krzyżówek](/custom) od pustej strony do gotowej krzyżówki: wybór języka i rodzaju, wpisywanie słów i haseł, układanie diagramu, tytuł i wiadomość na koniec, a na końcu wydruk albo strona, którą inni rozwiążą online.',
  ],
  sections: [
    {
      id: 'zanim-zaczniesz',
      heading: 'Zanim zaczniesz: dobra lista słów',
      blocks: [
        {
          kind: 'p',
          text: 'Krzyżówka jest tak dobra jak jej słowa, więc poświęć chwilę liście, zanim ją wpiszesz. Kreator przyjmuje **od 5 do 50 słów**, a każda odpowiedź to **jedno słowo od 2 do 20 liter**: bez spacji, łączników, apostrofów i cyfr, bo w każdej kratce mieści się jedna litera. Wyrażenie zapisz łącznie (ZIELONAGÓRA) albo wybierz zamiast niego jedno słowo.',
        },
        {
          kind: 'list',
          items: [
            '**Mieszaj długości.** Długie słowa są kręgosłupem diagramu i krzyżują się z wieloma innymi, krótkie wypełniają luki.',
            '**Patrz na litery.** Słowa krzyżują się na wspólnej literze, więc wyraz złożony prawie z samych rzadkich liter (jak ŹDŹBŁO) trudno wpasować. Pomagają częste litery: A, I, O, E, Z, N i R.',
            '**Od 10 do 20 słów** to wygodny rozmiar dla większości krzyżówek: dość, żeby wydawała się kompletna, i nie za dużo, żeby skończyć ją za jednym podejściem.',
          ],
        },
        {
          kind: 'tip',
          text: 'Polskie litery zostają sobą: „ą”, „ł” czy „ż” zajmują własną kratkę, tak jak w gazetowych krzyżówkach, a „ch” czy „sz” to dwie kratki. Więcej o tym przeczytasz w poradniku [krzyżówki po polsku](/guides/krzyzowki-po-polsku).',
        },
      ],
    },
    {
      id: 'jezyk-i-rodzaj',
      heading: 'Krok 1: wybierz język i rodzaj krzyżówki',
      blocks: [
        {
          kind: 'p',
          text: '**Język krzyżówki** wybierasz niezależnie od języka strony, więc z polskiej strony zrobisz krzyżówkę po angielsku albo po niemiecku. Może to być dowolny język, nie tylko jeden z trzydziestu trzech, w których działa strona: litery są liczone tak, jak zapisuje je dany język. Szczegóły znajdziesz w poradniku [krzyżówka w dowolnym języku](/guides/krzyzowka-w-dowolnym-jezyku).',
        },
        {
          kind: 'p',
          text: 'Potem wybierz kształt. **Klasyczna krzyżówka** ma ponumerowane kratki, a hasła stoją obok diagramu, poziomo i pionowo; jedno hasło może mieć do 120 znaków. **Krzyżówka szwedzka** ma hasła wpisane w diagram, ze strzałką do odpowiedzi. Wygląda żywo, ale wymaga krótkich haseł, do 24 znaków, i kratki na hasło przed każdym słowem. W razie wątpliwości zacznij od klasycznej.',
        },
      ],
    },
    {
      id: 'slowa-i-hasla',
      heading: 'Krok 2: wpisz słowa i hasła',
      blocks: [
        {
          kind: 'p',
          text: 'Każdą odpowiedź i jej hasło wpisz w osobny wiersz albo przynieś listę, którą już masz. **Wklej listę** przyjmuje jedną parę w wierszu, rozdzieloną tabulatorem (tak kopiuje się z Excela i Arkuszy Google), myślnikiem ze spacjami albo dwukropkiem, i zanim cokolwiek doda, pokazuje, jak zrozumiała tekst. **Wgraj plik** czyta dwie pierwsze kolumny pliku CSV lub Excela i sam rozpoznaje wiersz nagłówka.',
        },
        {
          kind: 'p',
          text: 'Każdy wiersz jest sprawdzany na bieżąco: słowo ze spacją, powtórzone słowo, brak hasła albo za długie hasło od razu zostają oznaczone. Hasło, które zawiera własną odpowiedź, dostaje łagodne ostrzeżenie, bo zdradza całą zagadkę.',
        },
        {
          kind: 'compare',
          weak: 'Owoc (6 liter)',
          strong: 'Owoc, z którego babcia piecze szarlotkę (6 liter)',
        },
        {
          kind: 'p',
          text: 'Dobre hasło prowadzi do jednej odpowiedzi. Jeśli pasuje kilka słów, dodaj szczegół: miejsce, zastosowanie albo wspomnienie, które dzielisz z rozwiązującym.',
        },
      ],
    },
    {
      id: 'uloz-diagram',
      heading: 'Krok 3: ułóż diagram',
      blocks: [
        {
          kind: 'p',
          text: 'Kliknij **Ułóż diagram**, a kreator wpasuje każde słowo; diagram rośnie, aż wszystkie znajdą miejsce. **Przetasuj** daje inny układ – tyle razy, ile chcesz, za darmo. Podgląd pokazuje wpisane odpowiedzi, tak jak widzi je tylko autor.',
        },
        {
          kind: 'p',
          text: 'Jeśli jakieś słowo nie ma ani jednej wspólnej litery z pozostałymi, kreator wskaże je jeszcze przed układaniem: dodaj słowo, które je połączy, albo je zmień. Rzadko zdarza się, że słowa i tak nie da się wpasować. Zwykle pomaga wtedy dodatkowe słowo łączące, przetasowanie albo zamiana krzyżówki szwedzkiej na klasyczną.',
        },
      ],
    },
    {
      id: 'ostatnie-szlify',
      heading: 'Krok 4: tytuł i ostatnie szlify',
      blocks: [
        {
          kind: 'p',
          text: 'W panelu **Tytuł i dodatki** dopracujesz krzyżówkę przed wydrukiem albo publikacją:',
        },
        {
          kind: 'list',
          items: [
            '**Tytuł i instrukcja:** o czym jest krzyżówka i jak ją rozwiązywać, nad diagramem.',
            '**Lista słów:** wszystkie odpowiedzi wypisane pod krzyżówką, co bardzo ją ułatwia – w sam raz dla dzieci i początkujących.',
            '**Rozwiązanie:** ostatnia strona PDF z wypełnionym diagramem.',
            '**Sprawdzanie i odkrywanie liter:** czy osoby rozwiązujące online mogą sprawdzić litery albo odkryć słowo (dla nich zawsze za darmo).',
            '**Wiadomość po rozwiązaniu:** pojawia się w chwili, gdy wpisana zostanie ostatnia litera – idealna do [krzyżówki na prezent](/guides/krzyzowka-na-prezent).',
          ],
        },
        {
          kind: 'tip',
          text: 'Wszystko, co wpisujesz, zapisuje się na bieżąco w przeglądarce, a po zalogowaniu także na koncie. Możesz zamknąć stronę i wrócić później, nawet na innym urządzeniu, a projekty zaczęte przed zalogowaniem same trafią na konto.',
        },
      ],
    },
    {
      id: 'wydrukuj-albo-udostepnij',
      heading: 'Krok 5: wydrukuj albo udostępnij',
      blocks: [
        {
          kind: 'p',
          text: '**Drukuj** tworzy PDF z pustym diagramem, hasłami oraz, jeśli są włączone, listą słów i rozwiązaniem. **Opublikuj** tworzy stronę, którą każdy rozwiąże w przeglądarce, na telefonie albo na komputerze, bez zakładania konta. Dostajesz link do wysłania i widzisz, kto rozwiązał krzyżówkę i w jakim czasie. Jeśli później coś zmienisz i opublikujesz ponownie, link zostaje ten sam.',
        },
        {
          kind: 'p',
          text: 'Tworzenie, poprawianie i układanie diagramu jest bezpłatne. Każdy wydruk i każda publikacja kosztuje 5 kredytów, a 11 darmowych kredytów, które dostajesz co miesiąc, wystarcza na dwa (zobacz [kredyty](/credits)). Po zalogowaniu i potwierdzeniu adresu e-mail możesz też upublicznić opublikowaną krzyżówkę: gdy ma co najmniej 10 słów i 3 osoby, które ją rozwiązały, trafia do [galerii](/custom/gallery) krzyżówek od graczy.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Czy zrobienie krzyżówki z własnymi słowami jest darmowe?',
      answer:
        'Tworzenie, poprawianie i układanie diagramu jest darmowe, ile razy chcesz. Wydruk PDF albo publikacja strony kosztuje za każdym razem 5 kredytów, a darmowe kredyty, które dostajesz co miesiąc, wystarczają na dwa.',
    },
    {
      question: 'Ile słów może mieć moja krzyżówka?',
      answer: 'Od 5 do 50, a każde to jedno słowo od 2 do 20 liter. Większości krzyżówek najlepiej służy od 10 do 20 słów.',
    },
    {
      question: 'Czy mogę użyć wyrażeń albo nazw ze spacją?',
      answer:
        'Nie w tej postaci: w kratce mieści się jedna litera, więc odpowiedź to jedno słowo. Zapisz wyrażenie łącznie (NOWYSĄCZ) i zaznacz to w haśle albo wybierz pojedyncze słowo.',
    },
    {
      question: 'Czy coś z tego pisze AI?',
      answer:
        'Nie. Słowa i hasła są twoje, a kod tylko wpasowuje je w diagram. AI pisze wyłącznie gotowe krzyżówki w innych częściach strony, opisane w poradniku [jak zrobić krzyżówkę](/guides/jak-zrobic-krzyzowke).',
    },
  ],
  related: ['make', 'gift', 'vocabulary', 'any-language'],
}
