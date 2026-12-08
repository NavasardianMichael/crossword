import type { Guide } from '../../types'

export const motsCroisesVocabulaire: Guide = {
  key: 'vocabulary',
  slug: 'mots-croises-vocabulaire',
  title: 'Mots croisés de vocabulaire pour la classe : une grille à partir de votre liste de mots',
  shortTitle: 'Mots croisés de vocabulaire en classe',
  metaTitle: 'Mots croisés de vocabulaire avec votre liste de mots',
  description:
    'Transformez le vocabulaire d’une séquence en mots croisés : des définitions qui font retrouver chaque mot, une fiche à imprimer avec corrigé ou un lien.',
  searchTerms: [
    'mots croisés vocabulaire',
    'créer des mots croisés pour ses élèves',
    'mots croisés à partir d’une liste de mots',
    'mots croisés orthographe',
    'mots croisés FLE vocabulaire',
    'fiche mots croisés à imprimer avec corrigé',
    'générateur de mots croisés pour enseignant',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Une liste de vocabulaire, seule, demande aux élèves de reconnaître des mots. Des mots croisés leur demandent de retrouver chacun à partir de son sens, puis de l’écrire lettre par lettre, pendant que les mots qui se croisent vérifient leur travail. C’est pourquoi une grille construite avec les mots que vous avez vraiment étudiés en classe est l’une des fiches les plus utiles que l’on puisse distribuer.',
    'Ce guide explique comment transformer la liste d’une séquence en mots croisés avec le [créateur pour les enseignants](/custom/teachers) : quels mots choisir, comment écrire des définitions qui font apprendre, et comment utiliser la grille en classe, sur papier ou en ligne. Il sert tout autant aux parents qui font réviser les mots de la semaine et aux formateurs de FLE.',
  ],
  sections: [
    {
      id: 'choisir-les-mots',
      heading: 'Choisir les mots',
      blocks: [
        {
          kind: 'p',
          text: 'Prenez les mots d’une seule séquence, d’un texte ou d’une semaine de cours, pour que la grille révise un seul sujet. **De dix à vingt mots** tiennent bien dans une séance ; le créateur en accepte de 5 à 50. Chaque réponse doit être un seul mot, sans espace ni trait d’union : une expression comme « pomme de terre » ou « arc-en-ciel » s’écrit d’un bloc, et la définition le précise.',
        },
        {
          kind: 'list',
          items: [
            '**Gardez les mots clés longs.** Les mots longs en croisent beaucoup d’autres et tiennent la grille.',
            '**Ajoutez quelques mots courts et faciles** pour que les lecteurs plus fragiles trouvent une porte d’entrée.',
            '**Les listes d’orthographe marchent aussi** : la définition peut être une phrase à trou, et la réponse est le mot à orthographier. La grille s’écrit sans accents, comme dans les journaux ; pour travailler les accents, demandez ensuite aux élèves de recopier chaque réponse en minuscules, accents compris.',
          ],
        },
      ],
    },
    {
      id: 'des-definitions-qui-font-apprendre',
      heading: 'Écrire des définitions qui font apprendre',
      blocks: [
        {
          kind: 'p',
          text: 'C’est la définition qui décide de ce que la grille fait travailler. Une définition de dictionnaire travaille le sens ; une phrase à trou travaille l’emploi en contexte ; une traduction travaille une langue étrangère ; un synonyme ou un contraire élargit le vocabulaire autour du mot. Mélanger les types rend la grille plus vivante.',
        },
        {
          kind: 'compare',
          weak: 'Phénomène météo (13 lettres)',
          strong: 'Pluie, neige ou grêle qui tombe des nuages (13 lettres)',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'L’eau devient vapeur sous la chaleur du soleil', answer: 'évaporation' },
            { clue: 'Il contient la plus grande partie de l’eau de la Terre', answer: 'océan' },
            { clue: 'Le cycle de l’___ fait voyager l’eau autour de la planète', answer: 'eau' },
            { clue: 'La glace redevient liquide : c’est la ___', answer: 'fusion' },
          ],
        },
        {
          kind: 'tip',
          text: 'Écrivez la définition comme vous avez expliqué le mot en classe. Les élèves retrouvent alors votre explication, pas celle du dictionnaire, et la grille devient en même temps un contrôle de ce qu’ils ont compris.',
        },
      ],
    },
    {
      id: 'fabriquer-la-grille',
      heading: 'Fabriquer la grille en quelques minutes',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Ouvrez le [créateur pour les enseignants](/custom/teachers) : il démarre en mots croisés classiques, avec le corrigé et la liste des mots activés, et sans vérification ni révélation pour les élèves.',
            'Collez votre liste, un mot et sa définition par ligne, directement depuis un tableur ou un traitement de texte, ou importez un fichier CSV ou Excel.',
            'Appuyez sur **Construire la grille**, puis sur **Mélanger** jusqu’à ce que la disposition vous plaise.',
            'Ajoutez un titre (« Sciences : le cycle de l’eau ») et une ligne de consigne.',
            'Imprimez le PDF, ou publiez la grille et partagez le lien.',
          ],
        },
        {
          kind: 'p',
          text: 'Désactivez la **liste des mots** pour une version plus difficile : les élèves doivent alors retrouver chaque mot de mémoire. Gardez-la pour les plus jeunes et pour les élèves qui ont besoin d’un appui : il s’agit alors d’associer un sens à un mot, plutôt que de le tirer de rien.',
        },
      ],
    },
    {
      id: 'papier-ou-en-ligne',
      heading: 'Sur papier ou en ligne',
      blocks: [
        {
          kind: 'p',
          text: 'Le **PDF** donne la grille vide et les définitions sur la première page et, avec le corrigé activé, la grille résolue sur une dernière page pour la correction. Il s’imprime proprement en noir et blanc sur la photocopieuse de l’école. Toutes les copies sont identiques : on peut corriger ensemble, au tableau.',
        },
        {
          kind: 'p',
          text: 'Une **page publiée** convient aux devoirs et à l’enseignement à distance : les élèves ouvrent le lien sur un téléphone ou un ordinateur, sans compte, et tapent directement dans la grille. Vous voyez qui a terminé et en combien de temps. Si vous modifiez la liste et publiez de nouveau, le lien ne change pas et les élèves commencent la nouvelle version.',
        },
      ],
    },
    {
      id: 'idees-d-activites',
      heading: 'Des idées pour utiliser les mots croisés de vocabulaire',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Avant la lecture** : distribuez la grille, liste des mots affichée, avant un nouveau texte, pour que les élèves rencontrent d’abord les mots clés.',
            '**Révision avant une évaluation** : les mêmes mots, sans la liste.',
            '**Des élèves verbicrucistes** : donnez dix mots à chaque binôme et demandez-lui d’écrire les définitions puis de fabriquer la grille pour un autre binôme.',
            '**En langue étrangère et en FLE** : les réponses dans la langue étudiée, les définitions en français, ou l’inverse pour une version plus corsée. Voir le [créateur pour apprendre une langue](/custom/learners).',
          ],
        },
        {
          kind: 'p',
          text: 'Créer et modifier est gratuit ; une impression ou une publication coûte 5 crédits à chaque fois, et les 11 crédits offerts chaque mois en couvrent deux. Pour des grilles écrites pour vous sur un thème, lisez plutôt notre guide des [mots croisés pour enfants et pour la classe](/guides/mots-croises-pour-enfants).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Peut-on créer des mots croisés à partir de sa propre liste de vocabulaire ?',
      answer:
        'Oui. Collez ou importez la liste avec une définition pour chaque mot, et le créateur place tous les mots dans la grille. Vous pouvez l’imprimer avec un corrigé ou la partager par lien.',
    },
    {
      question: 'La grille à imprimer est-elle fournie avec un corrigé ?',
      answer:
        'Oui, si le corrigé est activé : le PDF se termine alors par une page avec la grille résolue. Sur la page pour les enseignants, il est activé dès le départ.',
    },
    {
      question: 'Les élèves doivent-ils créer un compte ?',
      answer: 'Non. Toute personne qui a le lien résout la grille dans son navigateur, gratuitement. C’est vous qui décidez si elle peut vérifier et révéler des lettres.',
    },
    {
      question: 'Peut-on faire une grille pour un cours de langue étrangère ?',
      answer:
        'Oui, dans n’importe quelle langue et n’importe quel alphabet. Les réponses sont dans la langue de la grille, et les définitions peuvent être écrites dans la langue de votre choix, en français par exemple.',
    },
  ],
  related: ['teachers', 'own-words', 'any-language'],
}
