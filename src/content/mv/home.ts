import { formatNumber, formatPercent } from '../../lib/mv/format'
import { LIVES_PER_DONOR } from './organs'
import { STATS } from './stats'
import type { SectionCopy, StatId } from './types'

export const HERO = {
  badge: 'Informação segura, humana e acessível',
  title: 'Uma decisão em vida pode transformar até 8 vidas.',
  titleHighlight: 'transformar até 8 vidas.',
  // REVISAR (feedback 2026-12):
  subtitle:
    'Entenda como funciona o transplante, quando um órgão pode ser doado e por que conversar com a família faz diferença — especialmente para os milhares de pacientes que esperam um rim.',
  numbers: [
    { value: 'Até 8', label: 'vidas por doador falecido' },
    // O valor vem de STATS (CountUp no hero).
    { label: 'pessoas esperam um rim', statId: 'waitingListKidney2025' as StatId },
    { value: 'Família', label: 'A família autoriza a doação' },
  ],
} as const

/** Chamada do hero (rótulo + rota). "Ouvir" lê o SITE_SUMMARY (o da barra se chama "Ouvir resumo"). */
export const HERO_ACTIONS = {
  primary: { label: 'Começar', to: '#transplantes' },
  listen: 'Ouvir',
} as const

/** Constelação das 8 vidas (ilustração do hero). */
export const LIVES_CONSTELLATION = {
  caption: 'Um único doador falecido pode beneficiar até 8 pessoas.',
  label: `Ilustração: oito pessoas ao redor de um coração, cada uma beneficiada por um órgão do mesmo doador — ${LIVES_PER_DONOR.slice(0, -1).join(', ')} e ${LIVES_PER_DONOR.at(-1)}.`,
} as const

/** Faixa "Realização", logo abaixo do hero: os criadores (nomes de TEAM, em team.ts). */
export const CREATORS_STRIP = {
  title: 'Realização',
  subtitle: 'Acadêmicos de Medicina • UFPB',
} as const

/** "O que é um transplante?": explicação geral logo antes dos números. */
export const TRANSPLANT_INTRO: {
  eyebrow: string
  title: string
  intro: string
  cards: { id: 'quem-precisa' | 'de-onde-vem' | 'quem-paga'; title: string; text: string }[]
  link: { label: string; to: string }
} = {
  eyebrow: 'Para começar',
  title: 'O que é um transplante?',
  // REVISAR (feedback 2026-12):
  intro: 'Transplante é a cirurgia que substitui um órgão ou tecido que parou de funcionar por um saudável, vindo de um doador.',
  cards: [
    {
      id: 'quem-precisa',
      title: 'Quem precisa',
      // REVISAR (feedback 2026-12):
      text: 'Pessoas cujos rins, fígado, coração, pulmões ou outros órgãos deixaram de funcionar por causa de uma doença. Para muitas delas, o transplante é o melhor tratamento — às vezes, o único.',
    },
    {
      id: 'de-onde-vem',
      title: 'De onde vêm os órgãos',
      // REVISAR (feedback 2026-12):
      text: 'De doadores vivos, que podem doar um rim ou parte do fígado, ou de doadores falecidos, depois que a morte é confirmada e a família autoriza.',
    },
    {
      id: 'quem-paga',
      title: 'Quem paga',
      // REVISAR (feedback 2026-12):
      text: 'No Brasil, o SUS cobre todo o processo — exames, cirurgia e os remédios depois do transplante.',
    },
  ],
  link: { label: 'Entenda os transplantes', to: '#transplantes' },
}

export const IMPACT_SECTION: SectionCopy = {
  eyebrow: 'O cenário em números',
  title: 'Por trás de cada número, uma pessoa esperando',
  intro: 'Os dados oficiais mais recentes mostram o tamanho da fila — e por que cada doação faz diferença.',
}

/** Contadores da faixa escura, na ordem de exibição. */
export const IMPACT_STATS: StatId[] = [
  'waitingListTotal2025',
  'waitingListKidney2025',
  'dialysisPatients2025',
  'transplantsSolidOrgans2025',
]

export const FUNNEL_SECTION: SectionCopy = {
  eyebrow: 'Funil da doação',
  title: `Para onde vão os potenciais doadores (${STATS.potentialDonors2024.year})`,
  intro: `Em ${STATS.potentialDonors2024.year}, ${formatNumber(STATS.potentialDonors2024.value)} potenciais doadores foram notificados no Brasil. Veja quantos chegaram a doar — e onde o caminho se interrompeu.`,
}

/** Escala das barras do funil: cada barra cheia equivale aos potenciais doadores notificados. */
export const FUNNEL_SCALE = {
  label: `Barra cheia = ${formatNumber(STATS.potentialDonors2024.value)} potenciais doadores notificados`,
  source: `Fonte: ${STATS.potentialDonors2024.source}`,
} as const

/**
 * Barras do funil. A frase completa é "{valor} {label} ({percentual} {baseLabel})",
 * com o percentual calculado sobre `base`; a largura da barra é sempre valor / potentialDonors2024.
 */
export const FUNNEL_ITEMS: {
  statId: StatId
  shortLabel: string
  label: string
  base: StatId
  baseLabel: string
}[] = [
  {
    statId: 'familyInterviews2024',
    shortLabel: 'Entrevistas familiares',
    label: 'entrevistas familiares',
    base: 'potentialDonors2024',
    baseLabel: 'dos notificados',
  },
  {
    statId: 'familyRefusals2024',
    shortLabel: 'Recusas familiares',
    label: 'recusas familiares',
    base: 'familyInterviews2024',
    baseLabel: 'das entrevistas',
  },
  {
    statId: 'effectiveDonors2024',
    shortLabel: 'Doadores efetivos',
    label: 'doadores efetivos',
    base: 'potentialDonors2024',
    baseLabel: 'dos notificados',
  },
  {
    statId: 'medicalContraindications2024',
    shortLabel: 'Contraindicações médicas',
    label: 'contraindicações médicas',
    base: 'potentialDonors2024',
    baseLabel: 'dos notificados',
  },
  {
    statId: 'cardiacArrestLosses2024',
    shortLabel: 'Perdas por parada cardíaca',
    label: 'perdas por parada cardíaca',
    base: 'potentialDonors2024',
    baseLabel: 'dos notificados',
  },
]

/** Proporção de recusas em palavras ("Quase metade" entre 40% e 50%); fora dessa faixa, o percentual arredondado. */
function refusalShareInWords(ratio: number): string {
  return ratio >= 0.4 && ratio < 0.5 ? 'Quase metade' : formatPercent(ratio, 0)
}

export const REFUSAL_CALLOUT = {
  eyebrow: 'Recusa familiar',
  text: `${refusalShareInWords(STATS.familyRefusals2024.value / STATS.familyInterviews2024.value)} das famílias entrevistadas disse não em ${STATS.familyRefusals2024.year}. Quando a vontade é conhecida, a decisão fica mais leve.`,
  buttonLabel: 'Avisar minha família',
} as const

/**
 * "O que muda depois do transplante": o antes e o depois de relatos escolhidos por `id` em STORIES
 * (stories.ts). São ilustrativos: o aviso DISCLAIMERS.storiesLabel aparece junto.
 */
export const LIFE_IMPACT = {
  eyebrow: 'Vidas transformadas',
  title: 'O que muda depois do transplante',
  // REVISAR (feedback 2026-12):
  intro: 'O transplante devolve rotina, trabalho e tempo com quem a gente ama. Veja o antes e o depois de algumas histórias.',
  storyIds: ['helena-costa', 'lucas-andrade', 'beatriz-oliveira'],
  beforeLabel: 'Antes',
  afterLabel: 'Depois',
  link: { label: 'Ler os relatos', to: '#relatos' },
} as const

export const STORYBOARD_SECTION: SectionCopy = {
  eyebrow: 'Vídeo-roteiro',
  title: 'A trilha em quatro capítulos',
  // REVISAR (feedback 2026-12):
  intro:
    'Um resumo com legenda e narração opcional: o que é um transplante, quando um órgão pode ser doado, a fila do rim e o papel da família.',
}

export const STORYBOARD_PLAYER = {
  librasNote: 'Tradução em Libras: use o botão do VLibras no canto da tela.',
} as const

export const JOURNEY_SECTION: SectionCopy = {
  eyebrow: 'A trilha',
  title: 'Sete passos para decidir com informação',
  intro:
    'Cada etapa é curta e leva à seguinte. Comece pelo começo ou vá direto ao que mais importa para você agora.',
}
