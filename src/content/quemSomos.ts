import { equipe } from './equipe'

export const quemSomos = {
  eyebrow: 'Sobre o projeto',
  titulo: 'Quem somos',
  intro:
    `O Mais Vida é um recurso de educação em saúde feito por acadêmicos de Medicina da Universidade Federal da Paraíba (UFPB), na Disciplina de Nefrologia do Centro de Ciências Médicas (CCM), em parceria com a ${equipe.parceiro}.`,

  objetivo:
    'Nosso objetivo é informar com clareza e respeito, para que cada pessoa decida com calma e conte sua vontade à família — seja ela qual for.',

  parceirosTitulo: 'Realização',
  parceiros: [
    { id: 'ufpb', nome: 'Universidade Federal da Paraíba (UFPB)', papel: 'Disciplina de Nefrologia · CCM' },
    { id: 'sbn-pb', nome: equipe.parceiro, papel: 'Parceria' },
  ],

  equipeTitulo: 'Equipe',
  orientador: { papel: 'Professor(a) orientador(a)', pendente: 'A confirmar' },
  alunos: { papel: 'Acadêmicos de Medicina' },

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
