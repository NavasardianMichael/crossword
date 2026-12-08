import type { Guide } from '../../types'

export const makeACrosswordWithYourOwnWords: Guide = {
  key: 'own-words',
  slug: 'make-a-crossword-with-your-own-words',
  title: 'How to make a crossword with your own words and clues',
  shortTitle: 'A crossword with your own words',
  metaTitle: 'Make a Crossword With Your Own Words: Step by Step',
  description:
    'Make your own crossword from a list of words and clues: type or paste them, build the grid, add a title, then print a PDF or share a link. Free to make.',
  searchTerms: [
    'make your own crossword',
    'crossword with my own words',
    'custom crossword maker',
    'create a crossword with your own clues',
    'crossword puzzle maker free',
    'personalized crossword',
    'crossword from word list',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Sometimes the words have to be yours: this week’s vocabulary, the names of everyone at a party, the places from a trip, the in-jokes of a team. A crossword built from your own list says something no ready-made puzzle can, and the person solving it knows it was made for them.',
    'This guide walks through the [crossword maker](/custom) from an empty page to a finished puzzle: choosing the language and the format, entering words and clues, building the grid, adding a title and a message, and then printing it or sharing it as a page others solve online.',
  ],
  sections: [
    {
      id: 'before-you-start',
      heading: 'Before you start: a good word list',
      blocks: [
        {
          kind: 'p',
          text: 'A crossword is only as good as its words, so spend a minute on the list before you type it in. The maker takes **5 to 50 words**, each **one word of 2 to 20 letters**: no spaces, hyphens, apostrophes or digits, because every square holds one letter. Join a phrase into one word (ICECREAM) or choose a single word instead.',
        },
        {
          kind: 'list',
          items: [
            '**Mix the lengths.** Long words give the grid a backbone and cross many others; short ones fill the gaps.',
            '**Watch the letters.** Words cross on a shared letter, so a word with rare letters only (like JAZZ) is hard to place. Common letters such as E, A, R and S help.',
            '**10 to 20 words** is a comfortable size for most puzzles: enough to feel complete, quick enough to finish in one sitting.',
          ],
        },
      ],
    },
    {
      id: 'language-and-format',
      heading: 'Step 1: Choose the language and the format',
      blocks: [
        {
          kind: 'p',
          text: 'The **puzzle language** is separate from the site’s language, so you can make a German crossword from an English page. It can be any language at all, not only the site’s thirty-three: letters are counted the way the language writes them. See [crosswords in any language](/guides/crossword-in-any-language) for the details.',
        },
        {
          kind: 'p',
          text: 'Then pick the shape. A **classic crossword** has numbered squares with the clues listed beside the grid, Across and Down. A **scanword** puts every clue inside the grid, with an arrow to its answer; it looks lively but needs short clues of up to 24 characters, and a clue square in front of each word. When in doubt, start with the classic.',
        },
      ],
    },
    {
      id: 'words-and-clues',
      heading: 'Step 2: Enter your words and clues',
      blocks: [
        {
          kind: 'p',
          text: 'Type each answer and its clue into a row, or bring a list you already have. **Paste** takes one pair per line, separated by a tab (as copied from Excel or Google Sheets), a dash or a colon, and shows what it understood before adding anything. **Upload** reads the first two columns of a CSV or Excel file and skips a header row.',
        },
        {
          kind: 'p',
          text: 'Each row is checked as you type: a word with a space, a duplicate, a missing clue or a clue that is too long is flagged at once. A clue that contains its own answer gets a gentle warning, since it gives the game away.',
        },
        {
          kind: 'compare',
          weak: 'A fruit (5 letters)',
          strong: 'The fruit that kept the doctor away (5 letters)',
        },
        {
          kind: 'p',
          text: 'A good clue points to one answer only. If several words would fit, add a detail: a place, a use, a memory you share with the solver.',
        },
      ],
    },
    {
      id: 'build-the-grid',
      heading: 'Step 3: Build the grid',
      blocks: [
        {
          kind: 'p',
          text: 'Press **Build the grid** and every word is fitted in; the grid grows until all of them have a place. Press **Shuffle** for another arrangement as often as you like, free. The preview shows the answers filled in, as only the maker sees them.',
        },
        {
          kind: 'p',
          text: 'If a word shares no letter with any other, the maker names it before building: add a word that links it, or change it. Rarely, a word still cannot be placed; adding a linking word, shuffling or switching a scanword to the classic format usually solves it.',
        },
      ],
    },
    {
      id: 'finishing-touches',
      heading: 'Step 4: Add a title and the finishing touches',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Title and instructions:** what the puzzle is about and how to solve it, shown above the grid.',
            '**Word bank:** lists every answer under the puzzle, which makes it much easier: right for children and beginners.',
            '**Answer key:** adds a last page with the solved grid to the PDF.',
            '**Check and reveal:** whether people solving it online may check letters or reveal words (always free for them).',
            '**Message when solved:** appears the moment the last letter is in, perfect for a [gift](/guides/crossword-gift).',
          ],
        },
        {
          kind: 'tip',
          text: 'Everything you type is saved as you go, in this browser and, once you sign in, in your account, so you can close the page and come back to it later, even on another device.',
        },
      ],
    },
    {
      id: 'print-or-share',
      heading: 'Step 5: Print it or share it',
      blocks: [
        {
          kind: 'p',
          text: '**Print** makes a PDF with the empty grid, the clues and, if you turned them on, the word bank and the answer key. **Publish** makes a page anyone solves in the browser, on a phone or a computer, without an account. You get a link to send, and you see who solved it and how fast. Change the puzzle later and publish again: the link stays the same.',
        },
        {
          kind: 'p',
          text: 'Making, editing and building grids are free. Each print and each publish costs 5 credits, and the free credits every month cover two (see [credits](/credits)). Signed in, you can also make a published crossword public, so it can join the [gallery](/custom/gallery) of crosswords made by players.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Is it free to make a crossword with my own words?',
      answer:
        'Making, editing and building the grid are free, as often as you like. Printing a PDF or publishing a page costs 5 credits each time, and the free credits you get every month cover two.',
    },
    {
      question: 'How many words can my crossword have?',
      answer: 'From 5 to 50, each one word of 2 to 20 letters. Between 10 and 20 words suits most puzzles.',
    },
    {
      question: 'Can I use phrases or names with a space?',
      answer: 'Not as they are: each square holds one letter, so an answer is one word. Write a phrase as one word (NEWYORK) and say so in the clue, or pick a single word.',
    },
    {
      question: 'Does AI write any of it?',
      answer: 'No. The words and clues are yours; code only fits them into the grid. AI writes only the ready-made puzzles on the rest of the site.',
    },
  ],
  related: ['make', 'gift', 'vocabulary', 'any-language'],
}
