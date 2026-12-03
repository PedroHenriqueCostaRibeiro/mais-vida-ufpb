import type { Link } from './types'
import { equipe } from './equipe'
import { HERO, HERO_ACTIONS } from './mv/home'
import { CREDITS, DISCLAIMERS } from './mv/site'

// Título do hero em duas linhas: o trecho anterior ao destaque e o destaque (HERO.titleHighlight).
const DESTAQUE_INICIO = HERO.title.indexOf(HERO.titleHighlight)

// Textos gerais: barra, menu, hero, acessibilidade, créditos e rodapé.
export const site = {
  nome: 'Mais Vida',
  descricao:
    `Site educativo sobre transplante, doação de órgãos e morte encefálica, com foco no rim, feito por acadêmicos de Medicina da UFPB com a ${equipe.parceiro}.`,

  pularConteudo: 'Pular para o conteúdo',

  faixa: {
    selo: 'Portal educativo · Mais Vida',
    instituicao: 'Universidade Federal da Paraíba',
    emParceria: 'em parceria com',
    local: 'Disciplina de Nefrologia · Centro de Ciências Médicas (CCM/UFPB) — João Pessoa, Paraíba',
    rotuloLogos: 'Logos das instituições',
    criadores: 'Criadores do projeto',
    vinculo: 'Acadêmicos de Medicina · UFPB',
    orientacao: 'Orientação',
  },

  menu: {
    rotuloNav: 'Navegação principal',
    links: [
      { rotulo: 'Transplantes', href: '#transplantes' },
      { rotulo: 'Rim', href: '#rim' },
      { rotulo: 'Doação', href: '#processo-doacao' },
      { rotulo: 'Relatos', href: '#relatos' },
      { rotulo: 'Dúvidas', href: '#duvidas' },
      { rotulo: 'Quiz', href: '#quiz' },
      { rotulo: 'Sobre', href: '#sobre' },
    ] satisfies Link[],
    cta: { rotulo: 'Fazer o quiz', href: '#quiz' } satisfies Link,
    abrir: 'Abrir menu',
    fechar: 'Fechar menu',
    inicio: 'Mais Vida — voltar ao início',
  },

  hero: {
    selo: HERO.badge,
    titulo: [HERO.title.slice(0, DESTAQUE_INICIO).trim(), HERO.titleHighlight] as const,
    subtitulo: HERO.subtitle,
    cta: { rotulo: HERO_ACTIONS.primary.label, href: HERO_ACTIONS.primary.to } satisfies Link,
    ouvir: HERO_ACTIONS.listen,
    numeros: HERO.numbers,
    rotuloNumeros: 'Números do cenário',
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
    ouvirResumo: 'Ouvir resumo',
  },

  rodape: {
    marca: 'Mais Vida',
    creditos: CREDITS,
    linksTitulo: 'Neste site',
    links: [
      { rotulo: 'Início', href: '#inicio' },
      { rotulo: 'Transplantes', href: '#transplantes' },
      { rotulo: 'Rim', href: '#rim' },
      { rotulo: 'Processo de doação', href: '#processo-doacao' },
      { rotulo: 'Relatos', href: '#relatos' },
      { rotulo: 'Dúvidas', href: '#duvidas' },
      { rotulo: 'Quiz', href: '#quiz' },
      { rotulo: 'Sobre', href: '#sobre' },
      { rotulo: 'Referências', href: '#referencias' },
    ] satisfies Link[],
    contatosTitulo: 'Onde buscar informação oficial',
    contatos: [
      {
        nome: 'Central Estadual de Transplantes da Paraíba (SES-PB)',
        detalhes: ['(83) 3225-6409', 'transplante@ses.pb.gov.br'],
      },
      { nome: 'Disque Saúde', detalhes: ['136'] },
    ],
    avisos: [DISCLAIMERS.medical, DISCLAIMERS.privacy],
    revisao: 'Última revisão: 03/12/2026',
    voltarTopo: 'Voltar ao topo',
  },
}
