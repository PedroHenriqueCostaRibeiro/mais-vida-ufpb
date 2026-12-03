import type { DonatableId, SectionCopy } from './types'

export const ORGANS_SECTION: SectionCopy = {
  title: 'Doação de Órgãos e Saúde Renal',
  intro:
    'Conheça os órgãos e tecidos que podem ser doados, a diferença entre doador vivo e falecido e o impacto decisivo do transplante na Nefrologia.',
}

export const ORGAN_GROUP_LABELS = {
  orgao: 'Órgãos (até 8 vidas salvas)',
  tecido: 'Tecidos (dezenas de vidas)',
} as const

export const ORGANS: { id: DonatableId; name: string; kind: 'orgao' | 'tecido'; benefit: string }[] = [
  { id: 'rins', name: 'Rins', kind: 'orgao', benefit: 'beneficiam 2 pessoas' },
  { id: 'figado', name: 'Fígado', kind: 'orgao', benefit: 'pode ser dividido' },
  { id: 'coracao', name: 'Coração', kind: 'orgao', benefit: 'beneficia 1 pessoa' },
  { id: 'pulmoes', name: 'Pulmões', kind: 'orgao', benefit: 'beneficiam 2 pessoas' },
  { id: 'pancreas', name: 'Pâncreas', kind: 'orgao', benefit: 'beneficia 1 pessoa' },
  { id: 'intestino', name: 'Intestino', kind: 'orgao', benefit: 'beneficia 1 pessoa' },
  { id: 'corneas', name: 'Córneas', kind: 'tecido', benefit: 'devolvem a visão' },
  { id: 'pele', name: 'Pele', kind: 'tecido', benefit: 'para vítimas de queimaduras' },
  { id: 'ossos', name: 'Ossos', kind: 'tecido', benefit: 'para reconstruções ortopédicas' },
  { id: 'valvas', name: 'Valvas cardíacas', kind: 'tecido', benefit: 'fazem parte das dezenas de vidas beneficiadas por tecidos' },
]

export const LIVES_PER_DONOR = ['Rim', 'Rim', 'Fígado', 'Coração', 'Pulmão', 'Pulmão', 'Pâncreas', 'Intestino'] as const

export const DONOR_TYPES = {
  living: {
    label: 'Doador vivo',
    title: 'Doador Vivo',
    // REVISAR (B9): a doação de medula óssea não segue a regra de parentesco até o 4º grau (REDOME).
    text: 'Pessoa adulta e saudável que concorda em doar um dos rins, parte do fígado ou medula óssea para cônjuge ou parentes até 4º grau (para não parentes, exige autorização judicial). Como temos dois rins e apenas um basta para filtrar o sangue, o doador vivo leva uma vida normal.',
    highlight: 'Um rim basta para filtrar o sangue',
  },
  deceased: {
    label: 'Doador falecido',
    title: 'Doador Falecido (Morte Encefálica)',
    text: 'Paciente com diagnóstico confirmado de morte encefálica cuja família autorizou a doação. Permite captar múltiplos órgãos (coração, pulmões, fígado, rins, pâncreas, intestino) e tecidos, salvando até 8 pessoas.',
    highlight: `Até ${LIVES_PER_DONOR.length} vidas salvas por um único doador`,
  },
} as const

/** Seletor "O que pode ser doado?" (A8). Os nomes das abas são rótulos curtos. */
export const DONATABLE_COPY = {
  title: 'O que pode ser doado?',
  livesBadge: `Um doador falecido pode ajudar até ${LIVES_PER_DONOR.length} pessoas`,
  tabsLabel: 'Tipo de doação',
  tabs: { orgao: 'Órgãos', tecido: 'Tecidos' },
  kind: { orgao: 'Órgão', tecido: 'Tecido' },
  benefitLabel: 'Como ajuda',
} as const

export const DONOR_TYPES_SECTION: SectionCopy = {
  title: 'Doador vivo ou doador falecido?',
  intro: 'A doação pode acontecer em vida ou após o falecimento. Escolha um tipo de doador para saber mais.',
}
