export const quemSomos = {
  eyebrow: 'Sobre o projeto',
  titulo: 'Quem somos',
  intro:
    'O Mais Vida é um recurso de educação em saúde feito por acadêmicos de Medicina da Universidade Federal da Paraíba (UFPB), na Disciplina de Nefrologia do Centro de Ciências Médicas (CCM), em parceria com a SBN – Regional Paraíba (SBN-PB).',

  objetivo:
    'Nosso objetivo é informar com clareza e respeito, para que cada pessoa decida com calma e conte sua vontade à família — seja ela qual for.',

  parceirosTitulo: 'Realização',
  parceiros: [
    { id: 'ufpb', nome: 'Universidade Federal da Paraíba (UFPB)', papel: 'Disciplina de Nefrologia · CCM' },
    { id: 'sbn-pb', nome: 'SBN – Regional Paraíba (SBN-PB)', papel: 'Parceria' },
  ],

  equipeTitulo: 'Equipe',
  orientador: { papel: 'Professor(a) orientador(a)', nome: 'Nome a confirmar' },
  alunos: {
    papel: 'Acadêmicos de Medicina',
    nomes: [
      'Nome a confirmar',
      'Nome a confirmar',
      'Nome a confirmar',
      'Nome a confirmar',
      'Nome a confirmar',
      'Nome a confirmar',
    ],
  },
  contato: { rotulo: 'Contato do projeto', texto: 'A confirmar com a equipe' },

  creditosFotos:
    'Fotos da abertura: Vitaly Gariev e aw (@wwwawphoto), via Unsplash, sob a Licença da Unsplash. As histórias usam iniciais no lugar de fotos.',

  avaliacao: {
    titulo: 'Avaliação piloto',
    intro: 'Este site está em teste. Conte o que achou: sua nota fica salva só neste aparelho.',
    pergunta: 'Este conteúdo ajudou você a entender o tema?',
    estrela: '{n} de 5 estrelas',
    obrigado: 'Obrigado! Você deu {n} de 5 estrelas.',
    semNota: 'Toque numa estrela para avaliar.',
  },

  depoimentosRotulo: 'Avaliação piloto · comentários ilustrativos',
  depoimentosAviso: 'Exemplos do tipo de retorno esperado no teste com o público; serão trocados pelos comentários reais.',
  depoimentos: [
    {
      id: 'd1',
      texto: 'Eu achava que coma e morte encefálica eram a mesma coisa. A comparação deixou tudo claro.',
      autor: 'Participante, 34 anos',
    },
    {
      id: 'd2',
      texto: 'Usei a mensagem pronta para falar com minha mãe. Foi mais fácil do que eu imaginava.',
      autor: 'Participante, 27 anos',
    },
    {
      id: 'd3',
      texto: 'Gostei de o site dizer que não doar também é uma escolha. Me senti respeitada.',
      autor: 'Participante, 51 anos',
    },
  ],

  validacao: {
    titulo: 'Plano de validação',
    intro: 'Antes de ser usado em larga escala, o material passará por validação científica em três etapas:',
    etapas: [
      {
        id: 'conteudo',
        titulo: 'Validação de conteúdo',
        texto:
          'Juízes especialistas (nefrologistas, intensivistas e enfermeiros de OPO) avaliam o material com o instrumento IVCES. Meta: índice de validade de conteúdo (IVC) de pelo menos 0,78 por item.',
      },
      {
        id: 'semantica',
        titulo: 'Validação semântica',
        texto: 'Pessoas do público-alvo leigo avaliam se o texto é claro, compreensível e respeitoso.',
      },
      {
        id: 'ajustes',
        titulo: 'Ajustes',
        texto: 'As sugestões das duas etapas são incorporadas antes da versão final.',
      },
    ],
  },
}
