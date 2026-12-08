import type { Guide } from '../../types'

export const crosswordInAnyLanguage: Guide = {
  key: 'any-language',
  slug: 'crossword-in-any-language',
  title: 'How to make a crossword in any language, from Turkish and Georgian to Japanese',
  shortTitle: 'A crossword in any language',
  metaTitle: 'Make a Crossword in Any Language, Any Alphabet',
  description:
    'Make a crossword in any language and alphabet: accents, Cyrillic, Arabic, Hindi or Georgian, laid out letter by letter. Print it or share it online.',
  searchTerms: [
    'crossword in any language',
    'make a crossword in spanish',
    'crossword maker other languages',
    'multilingual crossword maker',
    'crossword in turkish',
    'foreign language crossword',
    'crossword with accents',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Most crossword makers assume the English alphabet: twenty-six letters, no accents, left to right. Anyone who writes in another language soon finds the limits, from a missing ñ or ß to a script that is not supported at all.',
    'The [crossword maker](/custom) works the other way round. You choose the puzzle’s language, any language, and the words are split into squares the way that language writes them. This guide explains what that means for accents, alphabets, right-to-left scripts and typing, and how to get a clean result in your language.',
  ],
  sections: [
    {
      id: 'choose-the-language',
      heading: 'Choose the puzzle’s language',
      blocks: [
        {
          kind: 'p',
          text: 'In the maker, **Puzzle language** comes first and is separate from the language of the site. The site’s thirty-three languages are at the top of the list; below them come a hundred more by name, from Turkish and Georgian to Amharic and Khmer, and you can type the code of any other language your browser knows.',
        },
        {
          kind: 'p',
          text: 'The language decides three things: how a word is cut into squares, how letters are shown (capitals where the language has them), and which way the puzzle reads. Pick it before you type the words, so the checks speak the same language as your list.',
        },
      ],
    },
    {
      id: 'letters-and-squares',
      heading: 'One letter, one square: accents, digraphs and scripts',
      blocks: [
        {
          kind: 'p',
          text: 'For the site’s own languages the maker follows each language’s crossword rules. In Spanish ñ is a letter of its own; in Russian ё is written as е, as crossword setters do; in Armenian ու takes a single square. Accents stay where the language keeps them in grids.',
        },
        {
          kind: 'p',
          text: 'For any other language, each written character is one square, marks and accents included. A Gujarati or Telugu syllable with its vowel sign is one square, as readers see it; Turkish keeps its dotted and dotless i apart, and capitals follow Turkish rules (i becomes İ). Georgian, which has no capitals, is shown as it is written.',
        },
        {
          kind: 'list',
          items: [
            '**Lengths count squares, not keystrokes.** A word of five letters with accents is five squares.',
            '**One word, letters only.** Spaces, hyphens, apostrophes and digits are refused, so check compound words.',
            '**Words must share letters to cross.** In a language with many letter forms, choose words with common letters to help the grid.',
          ],
        },
      ],
    },
    {
      id: 'right-to-left',
      heading: 'Right-to-left languages',
      blocks: [
        {
          kind: 'p',
          text: 'Arabic, Hebrew, Persian, Urdu and other right-to-left languages are laid out right to left: across words start at the right, the clue lists read in the language’s direction, and the printed sheet is mirrored to match. Letters are stored in their basic form, so the shapes Arabic letters take inside a word do not matter to the grid.',
        },
      ],
    },
    {
      id: 'typing-and-solving',
      heading: 'Typing the words, and solving',
      blocks: [
        {
          kind: 'p',
          text: 'To enter the list, use your own keyboard for the language, or paste the words from a document or a spreadsheet. To solve a published puzzle in one of the site’s languages, touch screens get an on-screen keyboard with that language’s letters. For any other language, a typing field opens the phone’s or computer’s own keyboard, input methods included, and each character goes into the next square.',
        },
        {
          kind: 'tip',
          text: 'On a phone, add the language’s keyboard in the system settings before you solve. Japanese and Chinese input methods work too: confirm the characters, and they go into the grid one by one.',
        },
      ],
    },
    {
      id: 'printing',
      heading: 'Printing in your alphabet',
      blocks: [
        {
          kind: 'p',
          text: 'The PDF carries the fonts for the scripts it uses, fetched only when a sheet needs them: Latin with every accent, Cyrillic, Greek, Armenian, Georgian, Arabic, Hebrew, the scripts of India, Thai, Lao, Khmer, Ethiopic, Chinese, Japanese, Korean and more. If a puzzle contains letters of a script the printer cannot draw yet, the print dialog says so before anything is charged; such a puzzle can still be published and solved online.',
        },
        {
          kind: 'p',
          text: 'Making and editing are free in every language; each print and each publish costs 5 credits, and the free credits every month cover two. The step-by-step walk through the maker is in [how to make a crossword with your own words](/guides/make-a-crossword-with-your-own-words).',
        },
      ],
    },
    {
      id: 'ideas',
      heading: 'Ideas for crosswords in other languages',
      blocks: [
        {
          kind: 'list',
          items: [
            '**For learners:** answers in the language being learnt, clues in your own. The [maker for language learners](/custom/learners) starts with that in mind.',
            '**For family abroad:** a birthday crossword in your grandparents’ language, with clues about the family. See [a crossword as a gift](/guides/crossword-gift).',
            '**For a club or a class:** vocabulary from a course in Swahili, Turkish or Korean, printed for the next lesson.',
            '**For a language with few puzzles:** many languages have no crossword tradition at all in print; your puzzle may be one of the first.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Which languages can I make a crossword in?',
      answer:
        'Any language. The site’s thirty-three languages follow their own crossword rules, and any other language is split into squares character by character, as it is written.',
    },
    {
      question: 'Do accents and special letters count as separate squares?',
      answer: 'A letter with an accent takes one square, like any letter. In the site’s languages, the language’s own crossword rules decide; for example, ё is written as е in Russian.',
    },
    {
      question: 'Can I make a crossword in Arabic or Hebrew?',
      answer: 'Yes. Right-to-left languages are laid out and printed right to left, with the clue lists in the language’s direction.',
    },
    {
      question: 'Can the clues be in another language than the answers?',
      answer: 'Yes. Only the answers must be in the puzzle’s language; the clues can be in any language. That is the usual setup for a vocabulary crossword.',
    },
  ],
  related: ['own-words', 'vocabulary', 'gift'],
}
