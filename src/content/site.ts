import type { Link } from './types'
import { equipe } from './equipe'

// Textos gerais: barra, menu, hero, acessibilidade, créditos e rodapé.
export const site = {
  nome: 'Mais Vida',
  descricao:
    `Site educativo sobre transplante, doação de órgãos e morte encefálica, com foco no rim, feito por acadêmicos de Medicina da UFPB com a ${equipe.parceiro}.`,

  pularConteudo: 'Pular para o conteúdo',

  anuncio: {
    texto: 'Em 2025, 45% das famílias disseram não à doação. Conversar antes muda isso.',
    link: { rotulo: 'Entenda por quê', href: '#familia' } satisfies Link,
  },

  faixa: {
    equipe: 'Equipe',
    orientacao: 'Orientação',
    emParceria: 'em parceria com',
    verEquipe: 'Ver equipe',
    ocultarEquipe: 'Ocultar equipe',
  },

  menu: {
    rotuloNav: 'Navegação principal',
    links: [
      { rotulo: 'Transplantes', href: '#transplantes' },
      { rotulo: 'Quando doar', href: '#quando-doar' },
      { rotulo: 'Como ser doador', href: '#como-ser-doador' },
      { rotulo: 'Família', href: '#familia' },
      { rotulo: 'Mitos', href: '#mitos' },
      { rotulo: 'Quiz', href: '#quiz' },
    ] satisfies Link[],
    cta: { rotulo: 'Fazer o quiz', href: '#quiz' } satisfies Link,
    abrir: 'Abrir menu',
    fechar: 'Fechar menu',
    inicio: 'Mais Vida — voltar ao início',
  },

  hero: {
    titulo: ['Doar órgãos começa', 'com uma conversa em família'] as const,
    subtitulo: [
      'Informação ética e acessível sobre transplante e doação de órgãos —',
      'para você decidir com calma e contar sua vontade a quem você ama.',
    ] as const,
    cta: { rotulo: 'Converse com sua família', href: '#familia' } satisfies Link,
    secundario: { rotulo: 'O que é um transplante', href: '#transplantes' } satisfies Link,
    rotuloPaineis: 'Destaques',
    rotuloPontos: 'Escolher destaque',
    ponto: 'Destaque {n} de {total}',
    painelPessoa: {
      chip: 'Vida que continua',
      alt: 'Mulher idosa sorrindo, de cardigã rosa, numa sala de estar colorida',
    },
    painelDados: {
      titulo: 'Transplantes de rim em 2025',
      variacao: '+5,9% vs 2024',
      texto: 'recorde no Brasil',
      fonte: 'Fonte: RBT/ABTO 2025',
      verMais: 'Ver os números',
    },
    painelFlor: {
      recusaTitulo: 'Recusa familiar',
      recusaTexto: 'quase metade das famílias disse não em 2025',
      recusaFonte: 'RBT/ABTO 2025',
      vidasTitulo: 'Até 8 vidas',
      vidasTexto: 'podem ser salvas por um único doador',
      vidasFonte: 'ABTO, 2025',
    },
  },

  acessibilidade: {
    rotulo: 'Tamanho do texto',
    diminuir: 'Diminuir fonte',
    aumentar: 'Aumentar fonte',
    progresso: 'Progresso de leitura',
  },

  rodape: {
    marca: 'Mais Vida',
    parceiros: `UFPB · ${equipe.parceiro}`,
    contatosTitulo: 'Onde buscar informação oficial',
    contatos: [
      {
        nome: 'Central Estadual de Transplantes da Paraíba (SES-PB)',
        detalhes: ['(83) 3225-6409', 'transplante@ses.pb.gov.br'],
      },
      { nome: 'Disque Saúde', detalhes: ['136'] },
    ],
    aviso: 'Conteúdo educativo; não substitui orientação profissional.',
    revisao: 'Última revisão: 02/12/2026',
    voltarTopo: 'Voltar ao topo',
  },
}
