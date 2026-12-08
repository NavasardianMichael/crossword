import type { Guide } from '../../types'

export const crucigramaEnCualquierIdioma: Guide = {
  key: 'any-language',
  slug: 'crucigrama-en-cualquier-idioma',
  title: 'Cómo hacer un crucigrama en cualquier idioma, del inglés y el catalán al árabe o el japonés',
  shortTitle: 'Un crucigrama en cualquier idioma',
  metaTitle: 'Hacer un crucigrama en cualquier idioma y alfabeto',
  description:
    'Haz un crucigrama en cualquier idioma y alfabeto: tildes, cirílico, árabe, japonés o georgiano, casilla a casilla. Imprímelo o compártelo para jugar en línea.',
  searchTerms: [
    'crucigrama en inglés',
    'hacer un crucigrama en inglés',
    'crucigrama en otro idioma',
    'crucigrama multilingüe',
    'crucigrama en catalán',
    'crucigrama en francés para imprimir',
    'crucigrama con tildes',
    'generador de crucigramas en varios idiomas',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'La mayoría de los generadores de crucigramas piensan en inglés: veintiséis letras, sin tildes, de izquierda a derecha. Quien escribe en otro idioma choca enseguida con sus límites, desde una ñ que no existe hasta un alfabeto que directamente no se admite.',
    'El [creador de crucigramas](/custom) funciona al revés. Eliges el idioma del crucigrama, el que sea, y las palabras se dividen en casillas como las escribe ese idioma. Esta guía explica qué significa eso para las tildes, los alfabetos, las escrituras de derecha a izquierda y la forma de teclear, y cómo conseguir un resultado limpio en tu idioma.',
  ],
  sections: [
    {
      id: 'elegir-el-idioma',
      heading: 'Elige el idioma del crucigrama',
      blocks: [
        {
          kind: 'p',
          text: 'En el creador, el **idioma del crucigrama** va primero y es independiente del idioma del sitio. Los treinta y tres idiomas del sitio están arriba de la lista; debajo vienen un centenar más por su nombre, del turco y el georgiano al amárico y el jemer, y puedes escribir el código de cualquier otro idioma que conozca tu navegador.',
        },
        {
          kind: 'p',
          text: 'El idioma decide tres cosas: cómo se corta una palabra en casillas, cómo se muestran las letras (en mayúsculas cuando el idioma las tiene) y en qué dirección se lee el crucigrama. Elígelo antes de escribir las palabras, para que las comprobaciones hablen el mismo idioma que tu lista.',
        },
      ],
    },
    {
      id: 'letras-y-casillas',
      heading: 'Una letra, una casilla: tildes, eñes y alfabetos',
      blocks: [
        {
          kind: 'p',
          text: 'En los idiomas del sitio, el creador sigue las reglas de crucigrama de cada idioma. En español, la cuadrícula va sin tildes ni diéresis, como en el periódico (CAMIÓN se escribe CAMION y PINGÜINO, PINGUINO), pero la ñ es una letra propia con su casilla. En ruso, la ё se escribe е, como hacen los autores de crucigramas rusos; en armenio, ու ocupa una sola casilla.',
        },
        {
          kind: 'p',
          text: 'En cualquier otro idioma, cada carácter escrito ocupa una casilla, con sus tildes y signos. En catalán o en gallego, una vocal con tilde la conserva y sigue siendo una sola casilla, igual que la ç catalana. Una sílaba del guyaratí o del telugu con su signo vocálico es una casilla, tal como la ve quien lee; el turco distingue la i con punto de la i sin punto, y las mayúsculas siguen las reglas turcas (la i pasa a ser İ). El georgiano, que no tiene mayúsculas, se muestra tal como se escribe.',
        },
        {
          kind: 'list',
          items: [
            '**Las longitudes cuentan casillas, no pulsaciones.** Una palabra de cinco letras con tildes son cinco casillas.',
            '**Una palabra, solo letras.** Se rechazan espacios, guiones, apóstrofos y cifras, así que revisa las palabras compuestas.',
            '**Las palabras tienen que compartir letras para cruzarse.** En un idioma con muchas formas de letra, elige palabras con letras frecuentes para ayudar a la cuadrícula.',
          ],
        },
      ],
    },
    {
      id: 'derecha-a-izquierda',
      heading: 'Idiomas de derecha a izquierda',
      blocks: [
        {
          kind: 'p',
          text: 'El árabe, el hebreo, el persa, el urdu y los demás idiomas que se escriben de derecha a izquierda se maquetan de derecha a izquierda: las palabras horizontales empiezan por la derecha, las listas de pistas se leen en la dirección del idioma y la hoja impresa sale en espejo. Las letras se guardan en su forma básica, así que las formas que toman las letras árabes dentro de una palabra no afectan a la cuadrícula.',
        },
      ],
    },
    {
      id: 'escribir-y-resolver',
      heading: 'Escribir las palabras y resolver',
      blocks: [
        {
          kind: 'p',
          text: 'Para introducir la lista, usa el teclado del idioma en tu dispositivo o pega las palabras desde un documento o una hoja de cálculo. Para resolver un crucigrama publicado en uno de los idiomas del sitio, las pantallas táctiles muestran un teclado en pantalla con las letras de ese idioma. En cualquier otro idioma, un campo de texto abre el teclado del propio móvil u ordenador, con sus métodos de entrada, y cada carácter va a la casilla siguiente.',
        },
        {
          kind: 'tip',
          text: 'En el móvil, añade el teclado del idioma en los ajustes antes de jugar. Los métodos de entrada del japonés y del chino también funcionan: confirma los caracteres y entran en la cuadrícula uno a uno.',
        },
      ],
    },
    {
      id: 'imprimir',
      heading: 'Imprimir en tu alfabeto',
      blocks: [
        {
          kind: 'p',
          text: 'El PDF lleva las fuentes de las escrituras que usa, descargadas solo cuando una hoja las necesita: el alfabeto latino con todas sus tildes, el cirílico, el griego, el armenio, el georgiano, el árabe, el hebreo, las escrituras de la India, el tailandés, el lao, el jemer, el etíope, el chino, el japonés, el coreano y más. Si un crucigrama contiene letras de una escritura que la impresión todavía no sabe dibujar, el cuadro de impresión lo avisa antes de cobrar nada; ese crucigrama se puede publicar igualmente y resolver en línea.',
        },
        {
          kind: 'p',
          text: 'Crear y editar es gratis en cualquier idioma; cada impresión y cada publicación cuestan 5 créditos, y los 11 créditos gratis de cada mes alcanzan para dos. El recorrido completo, paso a paso, está en [cómo hacer un crucigrama con tus propias palabras](/guides/crucigrama-con-tus-propias-palabras).',
        },
      ],
    },
    {
      id: 'ideas',
      heading: 'Ideas de crucigramas en otros idiomas',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Para aprender idiomas:** respuestas en el idioma que estudias y pistas en español. El [creador para aprender idiomas](/custom/learners) parte de esa idea.',
            '**Para la familia en otro país:** un crucigrama de cumpleaños en el idioma de tus abuelos, en italiano, en gallego o en alemán, con pistas sobre la familia. Mira [un crucigrama personalizado de regalo](/guides/crucigrama-personalizado-regalo).',
            '**Para una academia o una clase:** el vocabulario de un curso de inglés, francés o coreano, impreso para la siguiente sesión. La guía de [crucigramas de vocabulario](/guides/crucigrama-de-vocabulario) tiene ideas para el aula.',
            '**Para lenguas con pocos crucigramas:** el asturiano o el aragonés tienen poca tradición de crucigramas impresos; el tuyo puede ser de los primeros.',
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿En qué idiomas puedo hacer un crucigrama?',
      answer:
        'En cualquiera. Los treinta y tres idiomas del sitio siguen sus propias reglas de crucigrama, y cualquier otro idioma se divide en casillas carácter a carácter, tal como se escribe.',
    },
    {
      question: '¿Las letras con tilde ocupan una casilla aparte?',
      answer:
        'Una letra con tilde ocupa una casilla, como cualquier letra. En los idiomas del sitio deciden sus propias reglas: en español la tilde no se escribe en la cuadrícula y la ñ tiene su casilla; en ruso, la ё se escribe е.',
    },
    {
      question: '¿Puedo hacer un crucigrama en árabe o en hebreo?',
      answer: 'Sí. Los idiomas de derecha a izquierda se maquetan e imprimen de derecha a izquierda, con las listas de pistas en la dirección del idioma.',
    },
    {
      question: '¿Las pistas pueden estar en otro idioma que las respuestas?',
      answer:
        'Sí. Solo las respuestas tienen que estar en el idioma del crucigrama; las pistas pueden ir en cualquier idioma. Es lo habitual en un [crucigrama de vocabulario](/guides/crucigrama-de-vocabulario).',
    },
  ],
  related: ['own-words', 'vocabulary', 'gift'],
}
