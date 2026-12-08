import type { Guide } from '../../types'

export const motsCroisesDansToutesLesLangues: Guide = {
  key: 'any-language',
  slug: 'mots-croises-dans-toutes-les-langues',
  title: 'Des mots croisés dans toutes les langues : de l’anglais et du corse à l’arabe et au japonais',
  shortTitle: 'Des mots croisés dans toutes les langues',
  metaTitle: 'Créer des mots croisés dans toutes les langues',
  description:
    'Créez des mots croisés dans n’importe quelle langue et tout alphabet : accents, cyrillique, arabe ou japonais, case par case. À imprimer ou à partager.',
  searchTerms: [
    'mots croisés en anglais',
    'créer des mots croisés en anglais',
    'mots croisés en langue étrangère',
    'mots croisés multilingues',
    'mots croisés en arabe',
    'mots croisés en espagnol à imprimer',
    'mots croisés avec accents',
    'générateur de mots croisés toutes langues',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'La plupart des générateurs de mots croisés pensent en anglais : vingt-six lettres, pas d’accents, de gauche à droite. Dès qu’on écrit dans une autre langue, on se heurte vite à leurs limites, d’un ñ qui manque à un alphabet qui n’est pas reconnu du tout.',
    'Le [créateur de mots croisés](/custom) fait l’inverse. Vous choisissez la langue de la grille, n’importe laquelle, et les mots sont découpés en cases comme cette langue les écrit. Ce guide explique ce que cela change pour les accents, les alphabets, les écritures de droite à gauche et la saisie, et comment obtenir une grille nette dans votre langue.',
  ],
  sections: [
    {
      id: 'choisir-la-langue',
      heading: 'Choisir la langue de la grille',
      blocks: [
        {
          kind: 'p',
          text: 'Dans le créateur, la **langue de la grille** vient en premier et se règle à part de la langue du site. Les trente-trois langues du site sont en haut de la liste ; en dessous viennent une centaine d’autres, nommées, du turc et du géorgien à l’amharique et au khmer, et vous pouvez taper le code de toute autre langue que votre navigateur connaît.',
        },
        {
          kind: 'p',
          text: 'La langue décide de trois choses : la façon dont un mot est découpé en cases, l’affichage des lettres (en majuscules quand la langue en a) et le sens de lecture de la grille. Choisissez-la avant de taper les mots, pour que les vérifications parlent la même langue que votre liste.',
        },
      ],
    },
    {
      id: 'lettres-et-cases',
      heading: 'Une lettre, une case : accents, ligatures et alphabets',
      blocks: [
        {
          kind: 'p',
          text: 'Pour les langues du site, le créateur suit les règles des mots croisés de chaque langue. En français, la grille s’écrit sans accents ni cédille, comme dans les journaux : ÉTÉ devient ETE et FRANÇAIS devient FRANCAIS, mais le œ garde sa case, si bien que CŒUR tient en quatre cases. En espagnol, le ñ est une lettre à part entière ; en russe, le ё s’écrit е, comme le font les verbicrucistes russes ; en arménien, ու n’occupe qu’une case.',
        },
        {
          kind: 'p',
          text: 'Pour toute autre langue, chaque caractère écrit occupe une case, accents et signes compris. En corse ou en occitan, une lettre accentuée garde son accent et reste une seule case ; en wolof, le ñ et le ë aussi. Une syllabe du gujarati ou du télougou avec son signe de voyelle forme une seule case, comme le lecteur la voit ; le turc distingue le i avec point et le i sans point, et les majuscules suivent les règles turques (i devient İ). Le géorgien, qui n’a pas de majuscules, s’affiche tel qu’il s’écrit.',
        },
        {
          kind: 'list',
          items: [
            '**Les longueurs se comptent en cases, pas en touches.** Un mot de cinq lettres avec des accents fait cinq cases.',
            '**Un seul mot, des lettres seulement.** Espaces, traits d’union, apostrophes et chiffres sont refusés : vérifiez les mots composés.',
            '**Les mots doivent partager des lettres pour se croiser.** Dans une langue riche en formes de lettres, préférez des mots aux lettres courantes pour aider la grille.',
          ],
        },
      ],
    },
    {
      id: 'droite-a-gauche',
      heading: 'Les langues qui s’écrivent de droite à gauche',
      blocks: [
        {
          kind: 'p',
          text: 'L’arabe, l’hébreu, le persan, l’ourdou et les autres langues écrites de droite à gauche sont mis en page de droite à gauche : les mots horizontaux partent de la droite, les listes de définitions se lisent dans le sens de la langue, et la feuille imprimée est inversée en miroir. Les lettres sont gardées sous leur forme de base, si bien que les formes que prennent les lettres arabes au milieu d’un mot ne comptent pas pour la grille. Pratique pour un cours d’arabe, ou pour une grille destinée à la famille restée au Maghreb.',
        },
      ],
    },
    {
      id: 'saisir-et-resoudre',
      heading: 'Taper les mots, puis résoudre la grille',
      blocks: [
        {
          kind: 'p',
          text: 'Pour saisir la liste, utilisez le clavier de la langue sur votre appareil, ou collez les mots depuis un document ou un tableur. Pour résoudre une grille publiée dans l’une des langues du site, les écrans tactiles affichent un clavier avec les lettres de cette langue. Pour toute autre langue, un champ de saisie ouvre le clavier du téléphone ou de l’ordinateur, méthodes de saisie comprises, et chaque caractère va dans la case suivante.',
        },
        {
          kind: 'tip',
          text: 'Sur un téléphone, ajoutez le clavier de la langue dans les réglages avant de jouer. Les méthodes de saisie du japonais et du chinois fonctionnent aussi : validez les caractères, et ils entrent dans la grille un par un.',
        },
      ],
    },
    {
      id: 'imprimer',
      heading: 'Imprimer dans votre alphabet',
      blocks: [
        {
          kind: 'p',
          text: 'Le PDF embarque les polices des écritures qu’il utilise, chargées seulement quand une feuille en a besoin : l’alphabet latin avec tous ses accents, le cyrillique, le grec, l’arménien, le géorgien, l’arabe, l’hébreu, les écritures de l’Inde, le thaï, le lao, le khmer, l’éthiopien, le chinois, le japonais, le coréen et d’autres encore. Si une grille contient des lettres d’une écriture que l’impression ne sait pas encore tracer, la fenêtre d’impression le dit avant tout paiement ; une telle grille peut quand même être publiée et résolue en ligne.',
        },
        {
          kind: 'p',
          text: 'Créer et modifier est gratuit dans toutes les langues ; chaque impression et chaque publication coûtent 5 crédits, et les 11 crédits offerts chaque mois en couvrent deux. La marche à suivre complète est dans [comment créer des mots croisés avec ses propres mots](/guides/mots-croises-avec-ses-propres-mots).',
        },
      ],
    },
    {
      id: 'idees',
      heading: 'Des idées de grilles dans d’autres langues',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Pour apprendre une langue** : les réponses dans la langue étudiée, les définitions en français. Le [créateur pour apprendre une langue](/custom/learners) part de cette idée.',
            '**Pour la famille à l’étranger** : une grille d’anniversaire dans la langue de vos grands-parents, en portugais, en arabe ou en polonais, avec des définitions sur la famille. Voir les [mots croisés personnalisés en cadeau](/guides/mots-croises-personnalises-cadeau).',
            '**Pour un club ou une classe** : le vocabulaire d’un cours d’anglais, d’allemand ou de coréen, imprimé pour la séance suivante. Notre guide des [mots croisés de vocabulaire](/guides/mots-croises-vocabulaire) donne des idées d’activités.',
            '**Pour une langue régionale** : le corse, le basque ou le créole ont peu de grilles imprimées ; la vôtre sera peut-être l’une des premières.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Dans quelles langues peut-on créer des mots croisés ?',
      answer:
        'Dans toutes. Les trente-trois langues du site suivent leurs propres règles de mots croisés, et toute autre langue est découpée en cases caractère par caractère, comme elle s’écrit.',
    },
    {
      question: 'Les lettres accentuées comptent-elles pour une case à part ?',
      answer:
        'Une lettre accentuée occupe une case, comme toute lettre. Pour les langues du site, ce sont leurs règles qui décident : en français, l’accent disparaît dans la grille (É devient E) et le œ garde sa case.',
    },
    {
      question: 'Peut-on faire des mots croisés en arabe ou en hébreu ?',
      answer: 'Oui. Les langues écrites de droite à gauche sont mises en page et imprimées de droite à gauche, avec les listes de définitions dans le sens de la langue.',
    },
    {
      question: 'Les définitions peuvent-elles être dans une autre langue que les réponses ?',
      answer:
        'Oui. Seules les réponses doivent être dans la langue de la grille ; les définitions peuvent être dans n’importe quelle langue. C’est la formule habituelle des [mots croisés de vocabulaire](/guides/mots-croises-vocabulaire).',
    },
  ],
  related: ['own-words', 'vocabulary', 'gift'],
}
