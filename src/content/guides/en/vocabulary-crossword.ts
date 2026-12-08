import type { Guide } from '../../types'

export const vocabularyCrossword: Guide = {
  key: 'vocabulary',
  slug: 'vocabulary-crossword',
  title: 'Vocabulary crosswords for class: make one from your own word list',
  shortTitle: 'Vocabulary crosswords for class',
  metaTitle: 'Vocabulary Crossword Maker: From Your Own Word List',
  description:
    'Turn a unit’s vocabulary list into a crossword: clues that make students recall each word, a printable worksheet with an answer key, or a link to solve online.',
  searchTerms: [
    'vocabulary crossword',
    'vocabulary crossword maker',
    'spelling words crossword',
    'crossword from word list',
    'esl vocabulary crossword',
    'make a crossword for students',
    'printable vocabulary crossword with answer key',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'A vocabulary list on its own asks students to recognise words. A crossword asks them to recall each one from its meaning and to spell it letter by letter, with the crossing words checking their work as they go. That is why a crossword built from the words you actually taught is one of the most useful worksheets you can hand out.',
    'This guide explains how to turn a unit’s list into a crossword with the [crossword maker for teachers](/custom/teachers): which words to choose, how to write clues that teach, and how to use the result in class, on paper or online.',
  ],
  sections: [
    {
      id: 'choose-the-words',
      heading: 'Choose the words',
      blocks: [
        {
          kind: 'p',
          text: 'Take the words from one unit, one text or one week of lessons, so the puzzle reviews a single topic. **Ten to twenty words** fit comfortably in one lesson; the maker accepts 5 to 50. Each answer must be one word of letters only, so a phrasal verb or a two-word term needs another form (a single word, or the two words written together, with the clue saying so).',
        },
        {
          kind: 'list',
          items: [
            '**Keep the key words long.** Long words cross many others and hold the grid together.',
            '**Add a few short, easy words** to give weaker readers a way in.',
            '**Spelling lists work too:** the clue can be a sentence with a gap, and the answer is the word to spell.',
          ],
        },
      ],
    },
    {
      id: 'clues-that-teach',
      heading: 'Write clues that teach',
      blocks: [
        {
          kind: 'p',
          text: 'Your clue decides what the puzzle practises. A definition practises meaning; a sentence with a gap practises use in context; a translation practises a foreign language; a synonym or an opposite stretches the vocabulary around the word. Mixing the types keeps a puzzle interesting.',
        },
        {
          kind: 'compare',
          weak: 'Weather (13 letters)',
          strong: 'Rain, snow, sleet or hail falling from the clouds (13 letters)',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'Water turning into gas as the sun warms it', answer: 'evaporation' },
            { clue: 'Holds most of the Earth’s water', answer: 'ocean' },
            { clue: 'The ___ cycle moves water around the planet', answer: 'water' },
            { clue: 'Opposite of freezing (in a puddle on a warm day)', answer: 'melting' },
          ],
        },
        {
          kind: 'tip',
          text: 'Write the clue the way you explained the word in class. Students then recall your explanation, not a dictionary’s, and the puzzle doubles as a check of what they understood.',
        },
      ],
    },
    {
      id: 'make-it',
      heading: 'Make the crossword in a few minutes',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Open the [maker for teachers](/custom/teachers): it starts with a classic crossword, the answer key and the word bank on, and check and reveal off for solvers.',
            'Paste your list, one word and its clue per line, straight from a spreadsheet or a document, or upload a CSV or Excel file.',
            'Press **Build the grid**, then **Shuffle** until you like the layout.',
            'Add a title (‘Unit 4: the water cycle’) and a line of instructions.',
            'Print the PDF, or publish it and share the link.',
          ],
        },
        {
          kind: 'p',
          text: 'Turn the **word bank** off for a harder version: students then have to produce each word from memory. Keep it on for younger classes and for students who need support, so the task is matching meaning to word rather than recall from nothing.',
        },
      ],
    },
    {
      id: 'in-class-or-online',
      heading: 'On paper or online',
      blocks: [
        {
          kind: 'p',
          text: 'The **PDF** has the empty grid and the clues on the first page and, with the answer key on, the solved grid on a last page for marking. It prints well in black and white on a school photocopier. Every copy is the same, so you can go through the answers together.',
        },
        {
          kind: 'p',
          text: 'A **published page** works for homework and remote lessons: students open the link on a phone or a computer, without an account, and type straight into the grid. You see who solved it and how long it took. If you edit the list and publish again, the link stays the same and students start the new version.',
        },
      ],
    },
    {
      id: 'activities',
      heading: 'Ideas for using vocabulary crosswords',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Pre-teaching:** hand out the puzzle with the word bank on before a new text, so students meet the key words first.',
            '**Review before a test:** the same words, word bank off.',
            '**Students as setters:** give pairs a list of ten words and ask them to write the clues and make the crossword for another pair.',
            '**Language classes:** answers in the language being learnt, clues in the students’ own language, or the other way round for a harder version. See the [maker for language learners](/custom/learners).',
          ],
        },
        {
          kind: 'p',
          text: 'Making and editing are free; a print or a published page costs 5 credits each time, and the free credits every month cover two. For crosswords written for you on a topic instead, see [crosswords for teachers](/guides/crosswords-for-teachers).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Can I make a crossword from my own vocabulary list?',
      answer:
        'Yes. Paste or upload the list with a clue for each word, and the maker fits every word into the grid. You can print it with an answer key or share it as a link.',
    },
    {
      question: 'Does the printable crossword come with an answer key?',
      answer: 'Yes, when the answer key is on: the PDF then ends with a page showing the solved grid. On the teachers’ page it is on from the start.',
    },
    {
      question: 'Can students solve it without an account?',
      answer: 'Yes. Anyone with the link solves it in the browser, free. You decide whether they may check and reveal letters.',
    },
    {
      question: 'Can I make a crossword for a foreign language class?',
      answer: 'Yes, in any language and alphabet. The answers are in the puzzle’s language, and the clues can be in any language, such as the students’ own.',
    },
  ],
  related: ['teachers', 'own-words', 'any-language'],
}
