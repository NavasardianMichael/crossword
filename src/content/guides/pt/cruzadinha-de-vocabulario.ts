import type { Guide } from '../../types'

export const cruzadinhaDeVocabulario: Guide = {
  key: 'vocabulary',
  slug: 'cruzadinha-de-vocabulario',
  title: 'Cruzadinha de vocabulário para a sala de aula: como fazer com a sua própria lista de palavras',
  shortTitle: 'Cruzadinha de vocabulário para a aula',
  metaTitle: 'Cruzadinha de vocabulário com a sua lista de palavras',
  description:
    'Transforme o vocabulário da unidade numa cruzadinha: dicas que fazem lembrar cada palavra, atividade para imprimir com gabarito ou um link para resolver online.',
  searchTerms: [
    'cruzadinha de vocabulário',
    'cruzadinha com lista de palavras',
    'atividade cruzadinha para imprimir',
    'cruzadinha com gabarito',
    'fazer cruzadinha para alunos',
    'cruzadinha de inglês',
    'cruzadinha ortográfica',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Uma lista de vocabulário sozinha pede ao aluno que reconheça as palavras. Uma cruzadinha pede que ele se lembre de cada uma a partir do significado e a escreva letra por letra, enquanto as palavras que se cruzam vão conferindo o trabalho. Por isso uma cruzadinha feita com as palavras que você realmente ensinou é uma das atividades mais úteis que dá para levar para a sala.',
    'Este guia explica como transformar a lista de uma unidade numa cruzadinha com o [criador de palavras cruzadas para professores](/custom/teachers): que palavras escolher, como escrever dicas que ensinam e como usar o resultado na aula, no papel ou online. Serve também para quem acompanha a lição de casa dos filhos ou estuda sozinho.',
  ],
  sections: [
    {
      id: 'escolher-as-palavras',
      heading: 'Escolha as palavras',
      blocks: [
        {
          kind: 'p',
          text: 'Pegue as palavras de uma unidade, de um texto ou de uma semana de aulas, para que a cruzadinha revise um assunto só. **De dez a vinte palavras** cabem bem numa aula; o criador aceita de 5 a 50. Cada resposta precisa ser uma palavra só, feita de letras, então um termo composto como «ciclo da água» ou «guarda-roupa» pede outra forma: uma palavra simples, ou as palavras juntas (GUARDAROUPA), com a dica avisando.',
        },
        {
          kind: 'list',
          items: [
            '**Deixe as palavras-chave longas.** As palavras longas cruzam com muitas outras e seguram a grade.',
            '**Inclua algumas palavras curtas e fáceis** para quem lê com mais dificuldade conseguir começar.',
            '**Listas de ortografia também funcionam:** a dica pode ser uma frase com uma lacuna, e a resposta é a palavra que se treina, com S, SS, Ç ou X.',
          ],
        },
        {
          kind: 'tip',
          text: 'Na grade em português, os acentos e a cedilha somem, como nas cruzadinhas de revista. Para treinar acentuação, peça que os alunos copiem as respostas acentuadas no caderno depois de resolver.',
        },
      ],
    },
    {
      id: 'dicas-que-ensinam',
      heading: 'Escreva dicas que ensinam',
      blocks: [
        {
          kind: 'p',
          text: 'A dica decide o que a cruzadinha treina. Uma definição treina o significado; uma frase com lacuna treina o uso no contexto; uma tradução treina uma língua estrangeira; um sinônimo ou um antônimo amplia o vocabulário em volta da palavra. Misturar os tipos deixa a atividade mais interessante.',
        },
        {
          kind: 'compare',
          weak: 'Tempo (5 letras)',
          strong: 'Água que cai das nuvens em gotas (5 letras)',
        },
        {
          kind: 'clues',
          items: [
            { clue: 'A água vira vapor quando o sol a esquenta', answer: 'evaporação' },
            { clue: 'Guarda a maior parte da água da Terra', answer: 'oceano' },
            { clue: 'O vapor esfria e forma gotinhas: é a ___', answer: 'condensação' },
            { clue: 'Gelo virando água num dia quente', answer: 'derretimento' },
            { clue: 'Cai das nuvens em forma de bolinhas de gelo', answer: 'granizo' },
          ],
        },
        {
          kind: 'tip',
          text: 'Escreva a dica do jeito que você explicou a palavra na aula. Assim o aluno se lembra da sua explicação, não da do dicionário, e a cruzadinha serve também para conferir o que a turma entendeu.',
        },
      ],
    },
    {
      id: 'fazer-a-cruzadinha',
      heading: 'Faça a cruzadinha em poucos minutos',
      blocks: [
        {
          kind: 'list',
          ordered: true,
          items: [
            'Abra o [criador para professores](/custom/teachers): ele já começa com palavras cruzadas clássicas, o gabarito e o banco de palavras ligados, e conferir e revelar desligados para quem resolve.',
            'Cole a lista, uma palavra e a sua dica por linha, direto de uma planilha ou de um documento, ou envie um arquivo CSV ou do Excel.',
            'Clique em **Montar a grade** e depois em **Embaralhar** até gostar da disposição.',
            'Coloque um título («Unidade 4: o ciclo da água») e uma linha de instruções.',
            'Imprima o PDF, ou publique e compartilhe o link.',
          ],
        },
        {
          kind: 'p',
          text: 'Desligue o **banco de palavras** para uma versão mais difícil: aí o aluno precisa produzir cada palavra de memória. Deixe ligado para as turmas menores e para quem precisa de apoio, e a tarefa vira associar significado e palavra, em vez de lembrar do zero.',
        },
      ],
    },
    {
      id: 'papel-ou-online',
      heading: 'No papel ou online',
      blocks: [
        {
          kind: 'p',
          text: 'O **PDF** traz a grade vazia e as dicas na primeira página e, com o gabarito ligado, a grade resolvida numa última página para a correção. Sai bem em preto e branco na copiadora da escola. Todas as cópias são iguais, então dá para corrigir junto com a turma, na lousa.',
        },
        {
          kind: 'p',
          text: 'Uma **página publicada** serve para a lição de casa e para as aulas a distância: os alunos abrem o link no celular ou no computador, sem conta, e digitam direto na grade. Você vê quem resolveu e quanto tempo levou. Se editar a lista e publicar de novo, o link continua o mesmo e os alunos começam a versão nova.',
        },
      ],
    },
    {
      id: 'atividades',
      heading: 'Ideias de atividades com cruzadinhas de vocabulário',
      blocks: [
        {
          kind: 'list',
          items: [
            '**Antes de um texto novo:** distribua a cruzadinha com o banco de palavras ligado, para a turma conhecer as palavras-chave primeiro.',
            '**Revisão para a prova:** as mesmas palavras, banco de palavras desligado.',
            '**Alunos autores:** dê a cada dupla uma lista de dez palavras e peça que escrevam as dicas e montem a cruzadinha para outra dupla.',
            '**Aulas de inglês ou espanhol:** respostas na língua estudada e dicas em português, ou o contrário numa versão mais difícil. Veja o [criador para quem aprende idiomas](/custom/learners).',
          ],
        },
        {
          kind: 'p',
          text: 'Criar e editar é grátis; cada impressão ou página publicada custa 5 créditos, e os créditos grátis de todo mês cobrem duas. Para grades prontas sobre um tema, escritas para você, veja [palavras cruzadas para crianças e para a sala de aula](/guides/palavras-cruzadas-para-criancas).',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'Posso fazer uma cruzadinha com a minha própria lista de vocabulário?',
      answer:
        'Sim. Cole ou envie a lista com uma dica para cada palavra, e o criador encaixa todas na grade. Você pode imprimir com gabarito ou compartilhar por link.',
    },
    {
      question: 'A cruzadinha para imprimir vem com gabarito?',
      answer: 'Sim, quando o gabarito está ligado: o PDF termina com uma página com a grade resolvida. Na página para professores ele já vem ligado.',
    },
    {
      question: 'Os alunos precisam de conta para resolver?',
      answer: 'Não. Quem tem o link resolve no navegador, de graça. Você decide se eles podem conferir e revelar letras.',
    },
    {
      question: 'Dá para fazer uma cruzadinha para a aula de inglês?',
      answer:
        'Sim, em qualquer idioma e alfabeto. As respostas ficam no idioma da grade, e as dicas podem estar em qualquer idioma, como o português dos alunos. Veja [palavras cruzadas em qualquer idioma](/guides/palavras-cruzadas-em-qualquer-idioma).',
    },
  ],
  related: ['teachers', 'own-words', 'any-language'],
}
