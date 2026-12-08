import type { Guide } from '../../types'

export const palavrasCruzadasPersonalizadas: Guide = {
  key: 'own-words',
  slug: 'palavras-cruzadas-personalizadas',
  title: 'Palavras cruzadas personalizadas: como criar uma grade com as suas próprias palavras e dicas',
  shortTitle: 'Palavras cruzadas com as suas palavras',
  metaTitle: 'Palavras cruzadas personalizadas: passo a passo',
  description:
    'Crie palavras cruzadas com as suas próprias palavras e dicas: digite ou cole a lista, monte a grade, imprima em PDF ou mande um link. Montar é grátis.',
  searchTerms: [
    'palavras cruzadas personalizadas',
    'criar palavras cruzadas com minhas palavras',
    'fazer cruzadinha personalizada',
    'cruzadinha com as minhas palavras',
    'gerador de palavras cruzadas com lista de palavras',
    'criar cruzadinha online grátis',
    'montar palavras cruzadas',
  ],
  published: '2026-12-08',
  updated: '2026-12-08',
  intro: [
    'Às vezes as palavras precisam ser suas: o vocabulário da semana, o nome de cada pessoa da festa, as cidades de uma viagem, as piadas internas da firma. Uma cruzadinha montada com a sua própria lista diz algo que nenhuma grade pronta consegue dizer, e quem resolve percebe na hora que ela foi feita para ela.',
    'Este guia acompanha o [criador de palavras cruzadas](/custom) da página em branco até a grade pronta: escolher o idioma e o formato, digitar as palavras e as dicas, montar a grade, colocar título e mensagem e, no fim, imprimir ou publicar uma página que os outros resolvem online.',
  ],
  sections: [
    {
      id: 'antes-de-comecar',
      heading: 'Antes de começar: uma boa lista de palavras',
      blocks: [
        {
          kind: 'p',
          text: 'Uma cruzadinha vale o que valem as suas palavras, então gaste um minuto na lista antes de digitar. O criador aceita **de 5 a 50 palavras**, cada uma **uma palavra só, de 2 a 20 letras**: sem espaços, hífens, apóstrofos ou números, porque cada casa leva uma letra. Junte uma expressão numa palavra só (GUARDACHUVA, RIODEJANEIRO) ou escolha outra palavra.',
        },
        {
          kind: 'list',
          items: [
            '**Misture os tamanhos.** As palavras longas dão estrutura à grade e cruzam com muitas outras; as curtas preenchem os espaços.',
            '**Repare nas letras.** As palavras se cruzam numa letra em comum, e uma palavra cheia de letras raras, como K, W ou Y, é difícil de encaixar. Letras comuns em português, como A, E, O, R e S, ajudam muito.',
            '**De 10 a 20 palavras** é um tamanho confortável para a maioria das grades: o bastante para parecer completa, curta o bastante para terminar de uma vez.',
          ],
        },
        {
          kind: 'tip',
          text: 'Em português, os acentos e a cedilha ficam de fora da grade, como nas cruzadinhas de revista: CORAÇÃO ocupa as mesmas sete casas que CORACAO. Pode digitar as palavras com acento normalmente.',
        },
      ],
    },
    {
      id: 'idioma-e-formato',
      heading: 'Passo 1: escolha o idioma e o formato',
      blocks: [
        {
          kind: 'p',
          text: 'O **idioma da grade** é separado do idioma do site, então dá para fazer uma cruzadinha em inglês ou em espanhol a partir desta página em português. Pode ser qualquer idioma, não só os trinta e três do site: as letras são contadas do jeito que aquele idioma escreve. Os detalhes estão no guia de [palavras cruzadas em qualquer idioma](/guides/palavras-cruzadas-em-qualquer-idioma).',
        },
        {
          kind: 'p',
          text: 'Depois, escolha o formato. Nas **palavras cruzadas clássicas**, as casas são numeradas e as dicas ficam ao lado da grade, em horizontal e vertical, com até 120 caracteres cada. No **autodefinido**, cada dica fica dentro da grade, com uma seta para a resposta: fica mais animado, mas pede dicas curtas, de até 24 caracteres, e uma casa de dica antes de cada palavra. Na dúvida, comece pelas clássicas.',
        },
      ],
    },
    {
      id: 'palavras-e-dicas',
      heading: 'Passo 2: digite as palavras e as dicas',
      blocks: [
        {
          kind: 'p',
          text: 'Escreva cada resposta e a sua dica numa linha, ou traga uma lista que você já tem. **Colar uma lista** aceita um par por linha, separado por tabulação (como sai de uma cópia do Excel ou do Google Planilhas), por um travessão ou hífen entre espaços ou por dois-pontos, e mostra o que entendeu antes de acrescentar qualquer coisa. **Enviar um arquivo** lê as duas primeiras colunas de um CSV ou de uma planilha do Excel e pula a linha de cabeçalho.',
        },
        {
          kind: 'p',
          text: 'Cada linha é conferida enquanto você digita: uma palavra com espaço, uma palavra repetida, uma dica faltando ou longa demais aparece destacada na hora. Uma dica que contém a própria resposta recebe um aviso, porque entrega o jogo.',
        },
        {
          kind: 'compare',
          weak: 'Uma fruta (6 letras)',
          strong: 'Fruta amarela que o macaco descasca (6 letras)',
        },
        {
          kind: 'p',
          text: 'Uma boa dica aponta para uma resposta só. Se várias palavras couberem, acrescente um detalhe: um lugar, um uso, uma lembrança que você divide com quem vai resolver.',
        },
      ],
    },
    {
      id: 'montar-a-grade',
      heading: 'Passo 3: monte a grade',
      blocks: [
        {
          kind: 'p',
          text: 'Clique em **Montar a grade** e todas as palavras são encaixadas; a grade cresce até que cada uma tenha o seu lugar. Clique em **Embaralhar** para ver outra disposição quantas vezes quiser, de graça. A prévia mostra as respostas preenchidas, do jeito que só você vê.',
        },
        {
          kind: 'p',
          text: 'Se uma palavra não tem nenhuma letra em comum com as outras, o criador avisa antes de montar: acrescente uma palavra que faça a ponte ou troque aquela. Raramente uma palavra ainda assim não cabe; uma palavra de ligação a mais, um novo embaralhamento ou a troca do autodefinido pelas clássicas costumam resolver.',
        },
      ],
    },
    {
      id: 'toques-finais',
      heading: 'Passo 4: título e toques finais',
      blocks: [
        {
          kind: 'p',
          text: 'Em **Título e extras** você acerta os detalhes que transformam uma grade numa atividade ou num presente:',
        },
        {
          kind: 'list',
          items: [
            '**Título e instruções:** sobre o que é a grade e como resolver, mostrados acima dela.',
            '**Banco de palavras:** lista todas as respostas embaixo da grade, o que facilita bastante. Ideal para crianças e iniciantes.',
            '**Gabarito:** acrescenta ao PDF uma última página com a grade resolvida.',
            '**Conferir e revelar:** se quem resolve online pode conferir letras ou revelar palavras (sempre de graça para quem joga).',
            '**Mensagem ao terminar:** aparece assim que a última letra entra, perfeita para um [presente](/guides/palavras-cruzadas-de-presente).',
          ],
        },
        {
          kind: 'tip',
          text: 'Tudo o que você digita fica salvo enquanto você trabalha, neste navegador e, depois de entrar na sua conta, também na conta. Dá para fechar a página e continuar outro dia, até em outro aparelho.',
        },
      ],
    },
    {
      id: 'imprimir-ou-compartilhar',
      heading: 'Passo 5: imprima ou compartilhe',
      blocks: [
        {
          kind: 'p',
          text: '**Imprimir** gera um PDF com a grade vazia, as dicas e, se você ligou, o banco de palavras e o gabarito. **Publicar** cria uma página que qualquer pessoa resolve no navegador, no celular ou no computador, sem conta. Você recebe um link para mandar no WhatsApp ou por e-mail e vê quem resolveu e em quanto tempo. Se mudar a grade depois e publicar de novo, o link continua o mesmo.',
        },
        {
          kind: 'p',
          text: 'Criar, editar e montar a grade é grátis. Cada impressão e cada publicação custam 5 créditos, e os créditos grátis de todo mês cobrem duas (veja [créditos](/credits)). Com a conta conectada e o e-mail confirmado, você ainda pode deixar uma grade publicada pública, e ela pode entrar na [galeria](/custom/gallery) de palavras cruzadas feitas por jogadores.',
        },
      ],
    },
  ],
  faq: [
    {
      question: 'É grátis criar palavras cruzadas com as minhas palavras?',
      answer:
        'Criar, editar e montar a grade é grátis, quantas vezes quiser. Imprimir um PDF ou publicar uma página custa 5 créditos cada vez, e os 11 créditos grátis de todo mês cobrem duas.',
    },
    {
      question: 'Quantas palavras a minha cruzadinha pode ter?',
      answer: 'De 5 a 50, cada uma uma palavra só, de 2 a 20 letras. Entre 10 e 20 palavras serve para a maioria das grades.',
    },
    {
      question: 'Posso usar expressões ou nomes com espaço ou hífen?',
      answer:
        'Do jeito que estão, não: cada casa leva uma letra, então a resposta é uma palavra só. Escreva a expressão junta (GUARDACHUVA, SAOPAULO) e avise na dica, ou escolha uma palavra simples.',
    },
    {
      question: 'Alguma parte é escrita por IA?',
      answer:
        'Não. As palavras e as dicas são suas; o código só as encaixa na grade. A IA escreve apenas as grades prontas do resto do site, como as do guia [como criar palavras cruzadas](/guides/criar-palavras-cruzadas).',
    },
  ],
  related: ['make', 'gift', 'vocabulary', 'any-language'],
}
