import type { Guide } from '../../types'

export const motsCroisesAvecSesPropresMots: Guide = {
  key: 'own-words',
  slug: 'mots-croises-avec-ses-propres-mots',
  title: 'Créer des mots croisés avec vos propres mots et vos propres définitions',
  shortTitle: 'Des mots croisés avec vos propres mots',
  metaTitle: 'Créer des mots croisés avec ses propres mots',
  description:
    'Faites vos mots croisés avec votre liste de mots et de définitions : saisissez-les ou collez-les, construisez la grille, puis imprimez-la ou partagez un lien.',
  searchTerms: [
    'créer des mots croisés avec ses propres mots',
    'faire ses propres mots croisés',
    'mots croisés avec mes mots',
    'créer une grille de mots croisés personnalisée',
    'générateur de mots croisés avec ses définitions',
    'mots croisés à partir d’une liste de mots',
    'creer mots croises gratuit',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Il y a des grilles qui ne peuvent venir que de vous : les mots de la semaine en classe, les prénoms de toute la famille pour le repas de Noël, les étapes d’un voyage en Bretagne, les blagues qui ne font rire que votre équipe au bureau. Une grille faite de vos propres mots dit quelque chose qu’aucune grille toute faite ne dira jamais, et celui qui la résout sent tout de suite qu’elle a été pensée pour lui.',
    'Ce guide suit le [créateur de mots croisés](/custom) de la page blanche à la grille terminée : choisir la langue et le format, saisir les mots et les définitions, construire la grille, ajouter un titre et un message, puis l’imprimer ou la partager sous forme de page que d’autres résolvent en ligne. Ici, aucune intelligence artificielle n’écrit à votre place : les mots et les définitions sont les vôtres, le code se contente de les assembler.',
  ],
  sections: [
    {
      id: 'avant-de-commencer',
      heading: 'Avant de commencer : une bonne liste de mots',
      blocks: [
        {
          kind: 'p',
          text: 'Une grille ne vaut que par ses mots : prenez une minute pour soigner la liste avant de la saisir. Le créateur accepte **de 5 à 50 mots**, chacun **d’un seul tenant, de 2 à 20 lettres** : ni espace, ni trait d’union, ni apostrophe, ni chiffre, puisque chaque case reçoit une lettre. « Arc-en-ciel » s’écrira ARCENCIEL et « aujourd’hui » AUJOURDHUI ; sinon, choisissez un autre mot.',
        },
        {
          kind: 'list',
          items: [
            '**Variez les longueurs.** Les mots longs forment la colonne vertébrale de la grille et en croisent beaucoup d’autres ; les mots courts comblent les trous.',
            '**Pensez aux lettres.** Deux mots se croisent sur une lettre commune : un mot fait de lettres rares, comme KIWI ou WHISKY, se place mal. Les E, A, I, R, S et T sont vos alliés.',
            '**De 10 à 20 mots** font une grille confortable : assez pour paraître complète, assez courte pour se finir d’une traite.',
          ],
        },
        {
          kind: 'tip',
          text: 'En français, la grille s’écrit en majuscules, sans accents ni cédille, comme dans les journaux : tapez « été » et vous lirez ETE. Seul le œ garde une case à lui, si bien que CŒUR tient en quatre cases. Vous pouvez donc saisir vos mots avec leurs accents, sans rien corriger.',
        },
      ],
    },
    {
      id: 'langue-et-format',
      heading: 'Étape 1 : choisir la langue et le format',
      blocks: [
        {
          kind: 'p',
          text: 'La **langue de la grille** se choisit à part de celle du site : depuis ces pages en français, vous pouvez très bien préparer une grille en anglais pour un cours ou en italien pour une amie de Turin. Toutes les langues sont possibles, pas seulement les trente-trois du site, et les lettres sont comptées comme la langue les écrit. Le détail est dans notre guide des [mots croisés dans toutes les langues](/guides/mots-croises-dans-toutes-les-langues).',
        },
        {
          kind: 'p',
          text: 'Choisissez ensuite la forme. Les **mots croisés** classiques ont des cases numérotées et les définitions à côté de la grille, en Horizontal et en Vertical, jusqu’à 120 caractères chacune. Les **mots fléchés** logent chaque définition dans une case de la grille, avec une flèche vers la réponse : c’est vivant et compact, mais la définition ne doit pas dépasser 24 caractères, et chaque mot a besoin d’une case de définition devant lui. Dans le doute, commencez par les mots croisés.',
        },
      ],
    },
    {
      id: 'mots-et-definitions',
      heading: 'Étape 2 : saisir les mots et les définitions',
      blocks: [
        {
          kind: 'p',
          text: 'Tapez chaque réponse et sa définition sur une ligne, ou reprenez une liste que vous avez déjà. **Coller une liste** accepte une paire par ligne, séparée par une tabulation (c’est ce que donne un copier-coller depuis Excel ou Google Sheets), un tiret ou deux-points, et vous montre ce qu’il a compris avant d’ajouter quoi que ce soit. **Importer un fichier** lit les deux premières colonnes d’un fichier CSV ou Excel et repère tout seul une ligne d’en-tête.',
        },
        {
          kind: 'p',
          text: 'Chaque ligne est vérifiée pendant la saisie : un mot avec une espace, un doublon, une définition manquante ou trop longue est signalé aussitôt. Une définition qui contient sa propre réponse reçoit un avertissement, puisqu’elle vend la mèche.',
        },
        {
          kind: 'compare',
          weak: 'Un fruit (5 lettres)',
          strong: 'Le fruit qui endort Blanche-Neige (5 lettres)',
        },
        {
          kind: 'p',
          text: 'Une bonne définition ne mène qu’à une réponse. Si plusieurs mots conviennent, ajoutez un détail : un lieu, un usage, un souvenir que vous partagez avec celui qui résoudra la grille.',
        },
      ],
    },
    {
      id: 'construire-la-grille',
      heading: 'Étape 3 : construire la grille',
      blocks: [
        {
          kind: 'p',
          text: 'Appuyez sur **Construire la grille** : chaque mot trouve sa place, et la grille s’agrandit jusqu’à ce que tous y tiennent. **Mélanger** propose une autre disposition, autant de fois que vous voulez, gratuitement. L’aperçu montre les réponses remplies, telles que vous seul les voyez.',
        },
        {
          kind: 'p',
          text: 'Si un mot ne partage aucune lettre avec les autres, le créateur le nomme avant de construire : ajoutez un mot qui fasse le lien, ou remplacez-le. Il arrive, rarement, qu’un mot refuse quand même de se placer ; un mot de liaison, un nouveau mélange ou le passage des mots fléchés aux mots croisés règlent presque toujours le problème.',
        },
      ],
    },
    {
      id: 'finitions',
      heading: 'Étape 4 : le titre et les finitions',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Titre et consigne** : le sujet de la grille et la façon de la résoudre, affichés au-dessus.',
            '**Liste des mots** : toutes les réponses listées sous la grille, ce qui la rend bien plus facile. Idéal pour les enfants et les débutants.',
            '**Corrigé** : une dernière page du PDF avec la grille résolue.',
            '**Vérifier et révéler** : vous décidez si ceux qui jouent en ligne peuvent vérifier des lettres ou révéler des mots (c’est toujours gratuit pour eux).',
            '**Message de fin** : quelques lignes qui s’affichent dès que la dernière lettre est posée, parfait pour un [cadeau](/guides/mots-croises-personnalises-cadeau).',
          ],
        },
        {
          kind: 'tip',
          text: 'Tout ce que vous tapez est enregistré au fil de la saisie, dans ce navigateur et, une fois connecté, dans votre compte : vous pouvez fermer la page et reprendre plus tard, même sur un autre appareil. Les grilles commencées avant la connexion rejoignent votre compte.',
        },
      ],
    },
    {
      id: 'imprimer-ou-partager',
      heading: 'Étape 5 : imprimer ou partager',
      blocks: [
        {
          kind: 'p',
          text: '**Imprimer** produit un PDF avec la grille vide, les définitions et, si vous les avez activés, la liste des mots et le corrigé. **Publier** crée une page que n’importe qui résout dans son navigateur, sur téléphone ou sur ordinateur, sans compte. Vous recevez un lien à envoyer, et vous voyez qui a terminé et en combien de temps. Vous corrigez la grille plus tard ? Publiez de nouveau : le lien reste le même.',
        },
        {
          kind: 'p',
          text: 'Créer, modifier et construire des grilles est gratuit. Chaque impression et chaque publication coûtent 5 crédits, et les 11 crédits offerts chaque mois en couvrent deux (voir la [page des crédits](/credits)). Connecté avec une adresse e-mail vérifiée, vous pouvez aussi rendre publique une grille publiée : avec au moins 10 mots et 3 joueurs, elle rejoint la [galerie](/custom/gallery) des grilles créées par les joueurs.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Créer des mots croisés avec ses propres mots, c’est gratuit ?',
      answer:
        'La création, les modifications et la construction de la grille sont gratuites, autant de fois que vous le voulez. Imprimer un PDF ou publier une page coûte 5 crédits à chaque fois, et les 11 crédits offerts chaque mois couvrent deux impressions ou publications.',
    },
    {
      question: 'Combien de mots peut contenir ma grille ?',
      answer: 'De 5 à 50, chacun d’un seul mot de 2 à 20 lettres. Entre 10 et 20 mots, la plupart des grilles sont bien équilibrées.',
    },
    {
      question: 'Puis-je utiliser des expressions ou des mots composés ?',
      answer:
        'Pas tels quels : chaque case reçoit une lettre, donc une réponse tient en un mot. Écrivez l’expression d’un bloc (POMMEDETERRE) en le signalant dans la définition, ou choisissez un mot simple.',
    },
    {
      question: 'L’intelligence artificielle écrit-elle une partie de la grille ?',
      answer: 'Non. Les mots et les définitions sont les vôtres ; le code ne fait que les placer dans la grille. L’IA n’écrit que les grilles toutes faites du reste du site.',
    },
  ],
  related: ['make', 'gift', 'vocabulary', 'any-language'],
}
