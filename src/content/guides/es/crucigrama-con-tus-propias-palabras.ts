import type { Guide } from '../../types'

export const crucigramaConTusPropiasPalabras: Guide = {
  key: 'own-words',
  slug: 'crucigrama-con-tus-propias-palabras',
  title: 'Cómo hacer un crucigrama con tus propias palabras y definiciones',
  shortTitle: 'Un crucigrama con tus propias palabras',
  metaTitle: 'Hacer un crucigrama con tus propias palabras',
  description:
    'Haz tu propio crucigrama con una lista de palabras y pistas: escríbelas o pégalas, arma la cuadrícula, ponle título e imprímelo o compártelo con un enlace.',
  searchTerms: [
    'crucigrama con mis propias palabras',
    'hacer un crucigrama personalizado',
    'crear crucigrama con palabras propias',
    'generador de crucigramas con mis palabras',
    'crucigrama personalizado gratis',
    'hacer crucigrama con lista de palabras',
    'como hacer mi propio crucigrama',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'A veces las palabras tienen que ser tuyas: el vocabulario de la semana, los nombres de toda la familia para la comida de Navidad, los pueblos de un viaje por Asturias, las bromas internas del equipo de la oficina. Un crucigrama hecho con tu propia lista dice algo que ningún crucigrama de quiosco puede decir, y quien lo resuelve nota enseguida que está hecho a su medida.',
    'Esta guía recorre el [creador de crucigramas](/custom) desde la página en blanco hasta el crucigrama terminado: elegir el idioma y el formato, escribir las palabras y las definiciones, armar la cuadrícula, añadir un título y un mensaje, e imprimirlo o compartirlo como una página que otros resuelven en línea. Aquí ninguna IA escribe por ti: las palabras y las pistas son tuyas, y el código solo las encaja.',
  ],
  sections: [
    {
      id: 'antes-de-empezar',
      heading: 'Antes de empezar: una buena lista de palabras',
      blocks: [
        {
          kind: 'p',
          text: 'Un crucigrama vale lo que valen sus palabras, así que dedica un minuto a la lista antes de escribirla. El creador admite **de 5 a 50 palabras**, cada una **de una sola pieza y de 2 a 20 letras**: sin espacios, guiones, apóstrofos ni cifras, porque cada casilla lleva una letra. Una expresión se escribe junta (BUENOSAIRES) o se cambia por una sola palabra.',
        },
        {
          kind: 'list',
          items: [
            '**Mezcla longitudes.** Las palabras largas son la columna vertebral de la cuadrícula y cruzan a muchas otras; las cortas rellenan los huecos.',
            '**Fíjate en las letras.** Las palabras se cruzan en una letra común, así que una palabra llena de letras raras, como KIWI o WHISKY, cuesta de colocar. La A, la E, la O, la R y la S ayudan mucho.',
            '**De 10 a 20 palabras** es un tamaño cómodo para casi cualquier crucigrama: suficiente para que parezca completo y corto para terminarlo de una sentada.',
          ],
        },
        {
          kind: 'tip',
          text: 'En español, la cuadrícula se escribe en mayúsculas y sin tildes, como en los crucigramas del periódico: escribe «camión» y verás CAMION. La ñ, en cambio, conserva su casilla, así que AÑO ocupa tres. Puedes escribir tus palabras con sus tildes sin corregir nada.',
        },
      ],
    },
    {
      id: 'idioma-y-formato',
      heading: 'Paso 1: elige el idioma y el formato',
      blocks: [
        {
          kind: 'p',
          text: 'El **idioma del crucigrama** va aparte del idioma del sitio: desde estas páginas en español puedes preparar un crucigrama en inglés para tu clase o en catalán para tu abuela. Puede ser cualquier idioma, no solo los treinta y tres del sitio, y las letras se cuentan como las escribe cada idioma. Los detalles están en la guía del [crucigrama en cualquier idioma](/guides/crucigrama-en-cualquier-idioma).',
        },
        {
          kind: 'p',
          text: 'Después elige la forma. El **crucigrama clásico** tiene casillas numeradas y las definiciones al lado, en horizontal y vertical, de hasta 120 caracteres cada una. El **autodefinido** mete cada definición en una casilla de la cuadrícula, con una flecha hacia su respuesta: queda vistoso y compacto, pero la definición no puede pasar de 24 caracteres y cada palabra necesita una casilla de definición delante. Si dudas, empieza por el clásico.',
        },
      ],
    },
    {
      id: 'palabras-y-definiciones',
      heading: 'Paso 2: escribe las palabras y las definiciones',
      blocks: [
        {
          kind: 'p',
          text: 'Escribe cada respuesta y su definición en una fila, o trae una lista que ya tengas. **Pegar una lista** acepta un par por línea, separado por un tabulador (lo que sale al copiar desde Excel o Google Sheets), un guion o dos puntos, y te enseña lo que ha entendido antes de añadir nada. **Subir un archivo** lee las dos primeras columnas de un CSV o un Excel y se salta la fila de encabezado si la hay.',
        },
        {
          kind: 'p',
          text: 'Cada fila se comprueba mientras escribes: una palabra con un espacio, una repetida, una definición que falta o que es demasiado larga se marcan al momento. Si una definición contiene su propia respuesta, recibes un aviso, porque la regala.',
        },
        {
          kind: 'compare',
          weak: 'Una fruta (4 letras)',
          strong: 'Se comen doce en Nochevieja, una por campanada (4 letras)',
        },
        {
          kind: 'p',
          text: 'Una buena definición lleva a una sola respuesta. Si caben varias palabras, añade un detalle: un lugar, un uso, un recuerdo que compartas con quien lo va a resolver.',
        },
      ],
    },
    {
      id: 'armar-la-cuadricula',
      heading: 'Paso 3: arma la cuadrícula',
      blocks: [
        {
          kind: 'p',
          text: 'Pulsa **Armar la cuadrícula** y todas las palabras encuentran su sitio; la cuadrícula crece hasta que caben todas. **Mezclar** te da otra disposición tantas veces como quieras, gratis. La vista previa muestra las respuestas escritas, tal como solo las ves tú.',
        },
        {
          kind: 'p',
          text: 'Si una palabra no comparte ninguna letra con las demás, el creador te lo dice antes de armar: añade una palabra que la enlace o cámbiala. Rara vez alguna se resiste aun así; una palabra de enlace, otra mezcla o pasar del autodefinido al clásico suelen arreglarlo.',
        },
      ],
    },
    {
      id: 'toques-finales',
      heading: 'Paso 4: el título y los toques finales',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Título e instrucciones:** de qué va el crucigrama y cómo se resuelve, encima de la cuadrícula.',
            '**Banco de palabras:** todas las respuestas debajo del crucigrama, lo que lo hace mucho más fácil: ideal para niños y principiantes.',
            '**Solucionario:** una última página del PDF con la cuadrícula resuelta.',
            '**Comprobar y revelar:** decides si quien juega en línea puede comprobar letras o revelar palabras (para esa persona siempre es gratis).',
            '**Mensaje al terminar:** aparece en cuanto se pone la última letra, perfecto para un [regalo](/guides/crucigrama-personalizado-regalo).',
          ],
        },
        {
          kind: 'tip',
          text: 'Todo lo que escribes se guarda sobre la marcha, en este navegador y, si inicias sesión, en tu cuenta: puedes cerrar la página y seguir otro día, incluso en otro dispositivo. Los crucigramas que empezaste antes de iniciar sesión pasan a tu cuenta.',
        },
      ],
    },
    {
      id: 'imprimir-o-compartir',
      heading: 'Paso 5: imprímelo o compártelo',
      blocks: [
        {
          kind: 'p',
          text: '**Imprimir** genera un PDF con la cuadrícula vacía, las definiciones y, si los activaste, el banco de palabras y el solucionario. **Publicar** crea una página que cualquiera resuelve en el navegador, en el móvil o en el ordenador, sin cuenta. Recibes un enlace para enviar y ves quién lo terminó y en cuánto tiempo. Si cambias algo después, vuelve a publicar: el enlace sigue siendo el mismo.',
        },
        {
          kind: 'p',
          text: 'Crear, editar y armar cuadrículas es gratis. Cada impresión y cada publicación cuestan 5 créditos, y los 11 créditos gratis de cada mes alcanzan para dos (consulta los [créditos](/credits)). Con la sesión iniciada y el correo verificado, también puedes hacer público un crucigrama publicado: con 10 palabras o más y al menos 3 personas que lo hayan resuelto, entra en la [galería](/custom/gallery) de crucigramas hechos por jugadores.',
        },
      ],
    },
  ],
  faq: [
    {
      question: '¿Es gratis hacer un crucigrama con mis propias palabras?',
      answer:
        'Crear, editar y armar la cuadrícula es gratis, tantas veces como quieras. Imprimir un PDF o publicar una página cuesta 5 créditos cada vez, y los 11 créditos gratis de cada mes alcanzan para dos.',
    },
    {
      question: '¿Cuántas palabras puede tener mi crucigrama?',
      answer: 'De 5 a 50, cada una de una sola palabra de 2 a 20 letras. Entre 10 y 20 palabras va bien para casi todos los crucigramas.',
    },
    {
      question: '¿Puedo usar expresiones o nombres con espacios?',
      answer:
        'Tal cual, no: cada casilla lleva una letra, así que cada respuesta es una sola palabra. Escribe la expresión junta (COSTARICA) y avísalo en la definición, o elige una sola palabra.',
    },
    {
      question: '¿Escribe la IA alguna parte?',
      answer: 'No. Las palabras y las definiciones son tuyas; el código solo las encaja en la cuadrícula. La IA solo escribe los crucigramas ya hechos del resto del sitio.',
    },
  ],
  related: ['make', 'gift', 'vocabulary', 'any-language'],
}
