import type { Guide } from '../../types'

export const crucigramaDeVocabulario: Guide = {
  key: 'vocabulary',
  slug: 'crucigrama-de-vocabulario',
  title: 'Crucigramas de vocabulario para clase: hazlos con tu propia lista de palabras',
  shortTitle: 'Crucigramas de vocabulario para clase',
  metaTitle: 'Crucigrama de vocabulario con tu lista de palabras',
  description:
    'Convierte el vocabulario de una unidad en un crucigrama: pistas que hacen recordar cada palabra, una ficha para imprimir con solucionario o un enlace en línea.',
  searchTerms: [
    'crucigrama de vocabulario',
    'hacer crucigramas para alumnos',
    'crucigrama con lista de palabras',
    'crucigrama de ortografía',
    'crucigrama ELE vocabulario',
    'ficha crucigrama para imprimir con soluciones',
    'crucigrama para primaria personalizado',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Una lista de vocabulario, por sí sola, pide a los alumnos que reconozcan palabras. Un crucigrama les pide que recuerden cada una a partir de su significado y que la escriban letra a letra, mientras las palabras que se cruzan van comprobando su trabajo. Por eso un crucigrama hecho con las palabras que de verdad has dado en clase es una de las fichas más útiles que puedes repartir.',
    'Esta guía explica cómo convertir la lista de una unidad en un crucigrama con el [creador para docentes](/custom/teachers): qué palabras elegir, cómo escribir pistas que enseñen y cómo usarlo en clase, en papel o en línea. Sirve igual a las familias que repasan las palabras de la semana y a los profesores de ELE.',
  ],
  sections: [
    {
      id: 'elegir-las-palabras',
      heading: 'Elige las palabras',
      blocks: [
        {
          kind: 'p',
          text: 'Toma las palabras de una unidad, de un texto o de una semana de clases, para que el crucigrama repase un solo tema. **De diez a veinte palabras** caben bien en una sesión; el creador admite de 5 a 50. Cada respuesta tiene que ser una sola palabra, solo con letras: una expresión como «sin embargo» o un término de dos palabras necesita otra forma (una sola palabra, o las dos juntas, avisando en la pista).',
        },
        {
          kind: 'list',
          items: [
            '**Que las palabras clave sean largas.** Las palabras largas cruzan con muchas otras y sostienen la cuadrícula.',
            '**Añade algunas palabras cortas y fáciles** para que quien lee con más dificultad tenga por dónde empezar.',
            '**Las listas de ortografía también sirven:** la pista puede ser una frase con un hueco y la respuesta, la palabra que hay que escribir. La cuadrícula va sin tildes, como en el periódico, pero para practicar la b y la v, la h o la ll y la y funciona de maravilla, y la ñ conserva su casilla.',
          ],
        },
      ],
    },
    {
      id: 'pistas-que-ensenan',
      heading: 'Escribe pistas que enseñen',
      blocks: [
        {
          kind: 'p',
          text: 'Tu pista decide qué practica el crucigrama. Una definición practica el significado; una frase con un hueco, el uso en contexto; una traducción, una lengua extranjera; un sinónimo o un antónimo amplía el vocabulario alrededor de la palabra. Mezclar los tipos hace el crucigrama más entretenido.',
        },
        {
          kind: 'compare',
          weak: 'Fenómeno del tiempo (13 letras)',
          strong: 'Lluvia, nieve o granizo que cae de las nubes (13 letras)',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'El agua se convierte en vapor con el calor del sol', answer: 'evaporación' },
            { clue: 'Guarda la mayor parte del agua de la Tierra', answer: 'océano' },
            { clue: 'El ciclo del ___ mueve el agua por todo el planeta', answer: 'agua' },
            { clue: 'El hielo vuelve a ser líquido: es la ___', answer: 'fusión' },
          ],
        },
        {
          kind: 'tip',
          text: 'Escribe la pista como explicaste la palabra en clase. Así los alumnos recuerdan tu explicación, no la del diccionario, y el crucigrama sirve también para comprobar qué han entendido.',
        },
      ],
    },
    {
      id: 'hacerlo',
      heading: 'Hazlo en unos minutos',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Abre el [creador para docentes](/custom/teachers): empieza con un crucigrama clásico, con el solucionario y el banco de palabras activados, y sin comprobar ni revelar para quien lo resuelve.',
            'Pega tu lista, una palabra y su pista por línea, directamente desde una hoja de cálculo o un documento, o sube un archivo CSV o Excel.',
            'Pulsa **Armar la cuadrícula** y luego **Mezclar** hasta que te guste la disposición.',
            'Añade un título («Unidad 4: el ciclo del agua») y una línea de instrucciones.',
            'Imprime el PDF, o publícalo y comparte el enlace.',
          ],
        },
        {
          kind: 'p',
          text: 'Desactiva el **banco de palabras** para una versión más difícil: así tienen que sacar cada palabra de memoria. Déjalo activado para los cursos más pequeños y para quien necesite apoyo, de modo que la tarea sea relacionar significado y palabra en vez de recordar desde cero.',
        },
      ],
    },
    {
      id: 'papel-o-en-linea',
      heading: 'En papel o en línea',
      blocks: [
        {
          kind: 'p',
          text: 'El **PDF** trae la cuadrícula vacía y las pistas en la primera página y, con el solucionario activado, la cuadrícula resuelta en una última página para corregir. Sale bien en blanco y negro en la fotocopiadora del colegio. Todas las copias son iguales, así que se puede corregir en común en la pizarra.',
        },
        {
          kind: 'p',
          text: 'Una **página publicada** sirve para las tareas de casa y las clases a distancia: los alumnos abren el enlace en el móvil o en el ordenador, sin cuenta, y escriben directamente en la cuadrícula. Tú ves quién lo resolvió y cuánto tardó. Si cambias la lista y vuelves a publicar, el enlace no cambia y los alumnos empiezan la versión nueva.',
        },
      ],
    },
    {
      id: 'ideas',
      heading: 'Ideas para usar crucigramas de vocabulario',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Antes de leer:** reparte el crucigrama con el banco de palabras antes de un texto nuevo, para que los alumnos conozcan primero las palabras clave.',
            '**Repaso antes del examen:** las mismas palabras, sin banco.',
            '**Alumnos que crean crucigramas:** da a cada pareja diez palabras y pídele que escriba las pistas y haga el crucigrama para otra pareja.',
            '**Clases de idiomas y ELE:** respuestas en el idioma que se aprende y pistas en la lengua de los alumnos, o al revés para una versión más difícil. Mira el [creador para aprender idiomas](/custom/learners).',
          ],
        },
        {
          kind: 'p',
          text: 'Crear y editar es gratis; cada impresión o página publicada cuesta 5 créditos, y los 11 créditos gratis de cada mes alcanzan para dos. Si prefieres crucigramas escritos para ti sobre un tema, consulta la guía de [crucigramas para niños y para clase](/guides/crucigramas-para-ninos).',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Puedo hacer un crucigrama con mi propia lista de vocabulario?',
      answer:
        'Sí. Pega o sube la lista con una pista para cada palabra y el creador encaja todas las palabras en la cuadrícula. Puedes imprimirlo con solucionario o compartirlo con un enlace.',
    },
    {
      question: '¿El crucigrama para imprimir trae las soluciones?',
      answer: 'Sí, si el solucionario está activado: el PDF termina con una página con la cuadrícula resuelta. En la página para docentes viene activado de entrada.',
    },
    {
      question: '¿Los alumnos necesitan una cuenta?',
      answer: 'No. Cualquiera con el enlace lo resuelve en el navegador, gratis. Tú decides si pueden comprobar y revelar letras.',
    },
    {
      question: '¿Puedo hacer un crucigrama para una clase de idiomas?',
      answer:
        'Sí, en cualquier idioma y alfabeto. Las respuestas van en el idioma del crucigrama y las pistas pueden estar en el idioma que quieras, por ejemplo en español.',
    },
  ],
  related: ['teachers', 'own-words', 'any-language'],
}
