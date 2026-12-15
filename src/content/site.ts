import type { Link } from './types'
import { equipe } from './equipe'
import { HERO, HERO_ACTIONS, refusalShareInWords } from './home'
import { CREDITS, DISCLAIMERS } from './geral'
import { STATS, razao } from './stats'
import { formatarVariacao } from '../lib/formatar'

// Título do hero em duas linhas: o trecho anterior ao destaque e o destaque (HERO.titleHighlight).
const DESTAQUE_INICIO = HERO.title.indexOf(HERO.titleHighlight)

// Textos gerais: barra, menu, hero, acessibilidade, créditos e rodapé.
export const site = {
  nome: 'Mais Vida',
  descricao: `Site educativo sobre transplante, doação de órgãos e morte encefálica, com foco no rim, feito por acadêmicos de Medicina da UFPB com a ${equipe.parceiro}.`,

  pularConteudo: 'Pular para o conteúdo',

  instituicoes: {
    eyebrow: 'Realização',
    titulo: 'Instituições responsáveis',
    rotuloLogos: 'Logos das instituições',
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
    titulo: [HERO.title.slice(0, DESTAQUE_INICIO).trim(), HERO.titleHighlight] as const,
    subtitulo: HERO.subtitle,
    cta: { rotulo: HERO_ACTIONS.primary.label, href: HERO_ACTIONS.primary.to } satisfies Link,
    numeros: HERO.numbers,
    rotuloNumeros: 'Números do cenário',
    rotuloPaineis: 'Destaques',
    rotuloPontos: 'Escolher destaque',
    ponto: 'Destaque {n} de {total}',
    painelPessoa: {
      chip: 'Vida que continua',
      alt: 'Mão segurando um modelo anatômico de rim, cortado ao meio para mostrar o interior',
    },
    painelDados: {
      titulo: `Transplantes de rim em ${STATS.kidneyTransplants2025.year}`,
      variacao: `${formatarVariacao(razao('kidneyTransplants2025', 'kidneyTransplants2024') - 1)} vs ${STATS.kidneyTransplants2024.year}`,
      texto: 'recorde no Brasil',
      fonte: `Fonte: ${STATS.kidneyTransplants2025.source}`,
      verMais: 'Ver os números',
    },
    painelFlor: {
      recusaTitulo: 'Recusa familiar',
      recusaTexto: `${refusalShareInWords(razao('familyRefusals2025', 'familyInterviews2025')).toLowerCase()} das famílias disse não em ${STATS.familyRefusals2025.year}`,
      recusaFonte: STATS.familyRefusals2025.source,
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
    ouvirCurto: 'Ouvir',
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
    avisos: [DISCLAIMERS.medical, DISCLAIMERS.privacySite],
    revisao: 'Última revisão: 03/12/2026',
    voltarTopo: 'Voltar ao topo',
  },
}
