import type { Guide } from '../../types'

export const crosswordGift: Guide = {
  key: 'gift',
  slug: 'crossword-gift',
  title: 'A crossword as a gift: how to make a personal puzzle for a birthday or anniversary',
  shortTitle: 'A crossword as a gift',
  metaTitle: 'Personalized Crossword Gift: Make One for a Birthday',
  description:
    'Make a personal crossword for a birthday or an anniversary: clues from shared memories, a hidden message at the end, printed in a card or sent as a link.',
  searchTerms: [
    'personalized crossword',
    'crossword gift',
    'birthday crossword',
    'anniversary crossword puzzle',
    'custom crossword for boyfriend',
    'crossword puzzle about me',
    'wedding crossword',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'A personal crossword is one of those presents that costs little and is remembered for years. Every clue is a small memory: where you met, the nickname nobody else uses, the dish that went wrong on your first holiday. Solving it is like flipping through a photo album, one word at a time.',
    'This guide shows how to plan one, write clues only your person can answer, hide a message that appears when the last letter is in, and hand it over: printed in a card, framed, or sent as a link they open on their phone. You make it with the [crossword maker](/custom/gifts).',
  ],
  sections: [
    {
      id: 'collect-the-words',
      heading: 'Collect the words: memories, names and inside jokes',
      blocks: [
        {
          kind: 'p',
          text: 'Start with a list on paper. Think of the people, places, objects and moments that belong to the two of you, or to the group the puzzle is for. Ten to fifteen words are plenty for a gift: it should take a pleasant quarter of an hour, not an evening.',
        },
        {
          kind: 'list',
          items: [
            '**Places:** the town where you met, the café you always go back to, the beach from the honeymoon.',
            '**Names:** the dog, the car you gave a name, a friend everyone mentions.',
            '**Firsts:** the first film you saw together, the first dish you cooked for each other.',
            '**Habits and jokes:** the word they always mispronounce, the song they sing in the shower.',
          ],
        },
        {
          kind: 'tip',
          text: 'Each answer has to be one word with no spaces. A two-word name can be written as one (NEWYORK), and the clue can say so: ‘Our first trip abroad (two words, written as one)’.',
        },
      ],
    },
    {
      id: 'write-the-clues',
      heading: 'Write clues only they can answer',
      blocks: [
        {
          kind: 'p',
          text: 'The charm of a personal crossword is in the clues. A dictionary-style clue turns a memory into a quiz; a personal one brings the moment back. Write them the way you would talk to the person.',
        },
        {
          kind: 'compare',
          weak: 'A city in Italy (6 letters)',
          strong: 'Where you dropped the gelato on our first holiday (6 letters)',
        },
        {
          kind: 'p',
          text: 'Mix in two or three easy clues so the solver gets going, and keep the hardest memory for a word that crosses several others, so the crossing letters give a hint. If a party of people will solve it, choose memories everyone shares, not private ones.',
        },
      ],
    },
    {
      id: 'the-hidden-message',
      heading: 'Hide a message for the end',
      blocks: [
        {
          kind: 'p',
          text: 'Under **Title and extras**, the field **Message when solved** holds a few lines that appear the moment the puzzle is complete on the shared page. It can be a birthday wish, a proposal, a riddle that leads to the real present (‘Look behind the sofa’), or the start of a treasure hunt with a second puzzle.',
        },
        {
          kind: 'p',
          text: 'The message travels with the page, so anyone who reads the page’s code could find it. Keep it a surprise, not a secret: no passwords or addresses. On paper, there is no message on the sheet; write it inside the card instead, or put it in the answer key.',
        },
      ],
    },
    {
      id: 'scanword-or-classic',
      heading: 'Classic crossword or scanword?',
      blocks: [
        {
          kind: 'p',
          text: 'A **scanword** puts the clues inside the grid with arrows, so the whole puzzle fits on one card and looks playful: a good choice for printing. Its clues must be short (up to 24 characters), which suits names and quick memories. A **classic crossword** lists the clues beside the grid and leaves room for longer, storytelling clues: the better choice when the clues themselves are part of the present.',
        },
      ],
    },
    {
      id: 'hand-it-over',
      heading: 'Print it, frame it or send it',
      blocks: [
        {
          kind: 'list',
          items: [
            '**In a card:** print the PDF, trim it and fold it inside a birthday card. Black and white prints cleanly on any printer.',
            '**In a frame:** print the answer key page too, and frame the solved grid afterwards as a keepsake.',
            '**As a link:** publish the puzzle and send the link. They solve it on their phone wherever they are, and you can see when they finished and how long it took.',
            '**At a party:** share one link with every guest, then see who finished first, or print copies and race on paper.',
          ],
        },
        {
          kind: 'p',
          text: 'Making and editing are free; a print or a published link costs 5 credits each time, and the free credits every month cover two. The puzzle is saved as you type, so you can work on it over several evenings. For a walk through every button, see [how to make a crossword with your own words](/guides/make-a-crossword-with-your-own-words).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'How many words should a gift crossword have?',
      answer: 'Ten to fifteen is a good size: enough memories to make it feel full, quick enough to finish with a smile. The maker accepts 5 to 50.',
    },
    {
      question: 'Can the message at the end be kept secret?',
      answer:
        'It appears only when the puzzle is solved, so it stays a surprise. But it is part of the page, so anyone who looks at the page’s code can read it: leave out anything truly private.',
    },
    {
      question: 'Can I make it in another language?',
      answer:
        'Yes, in any language, whatever the language of this site. Choose it under Puzzle language: a crossword in your partner’s mother tongue makes an even more personal present. See [crosswords in any language](/guides/crossword-in-any-language).',
    },
    {
      question: 'Will the person see who made it?',
      answer: 'Only if you say so in the title or the message. The shared page shows the puzzle, not your name or account.',
    },
  ],
  related: ['own-words', 'any-language', 'make'],
}
