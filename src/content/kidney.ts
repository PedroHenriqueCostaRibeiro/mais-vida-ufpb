import { KIDNEY_QUEUE_PHRASE, STATS } from './stats'
import type { SectionCopy } from './types'

export const KIDNEY_SECTION: SectionCopy = {
  eyebrow: 'Em destaque: o rim',
  title: 'Doença Renal Crônica (DRC) e o Transplante de Rim',
}

export const KIDNEY = {
  ckdParagraphs: [
    'Os rins funcionam como filtros naturais do corpo, limpando toxinas do sangue, controlando a pressão arterial e equilibrando água e sais minerais.',
    'Quando condições como hipertensão e diabetes lesionam os rins de forma progressiva, instala-se a Doença Renal Crônica (DRC). Nos estágios avançados da DRC, os rins perdem a capacidade de filtrar o sangue e o paciente precisa de diálise ou de um transplante.',
    // Fonte do número: BRASIL (Ministério da Saúde) e ABTO — a mesma de STATS.waitingListKidney2025.
    `Segundo o Ministério da Saúde e a ABTO, ao fim de ${STATS.waitingListKidney2025.year}, ${KIDNEY_QUEUE_PHRASE} aguardavam um rim.`,
  ],
  /** Botão "Ouvir" da seção (rótulo da v1, A9). */
  listenLabel: 'Ouvir Nefrologia',
  /** Ilustração do rim-filtro: legenda (figcaption), rótulos do desenho e chave dos símbolos. */
  filter: {
    caption: 'O rim filtra o sangue: retira toxinas e excesso de líquido, que saem pela urina.',
    labels: {
      dirtyBlood: 'Sangue com toxinas',
      cleanBlood: 'Sangue limpo',
      kidney: 'Rim',
      urine: 'Urina',
    },
    legend: { cell: 'Células do sangue', toxin: 'Toxinas', water: 'Excesso de líquido' },
  },
  compatibility: {
    title: 'Como funciona a compatibilidade imunológica?',
    intro:
      'Para que o organismo do receptor aceite o novo rim sem rejeição aguda, a equipe de nefrologia e imunologia realiza três etapas de segurança:',
    steps: [
      {
        short: 'ABO',
        title: 'Tipagem Sanguínea (ABO)',
        text: 'Verifica se o tipo de sangue do doador (A, B, AB ou O) é compatível com o do receptor.',
      },
      {
        short: 'HLA',
        title: 'Sistema HLA (Antígenos Leucocitários Humanos)',
        text: 'Analisa a semelhança genética entre as células do doador e do receptor.',
      },
      {
        short: 'Prova cruzada',
        title: 'Prova Cruzada (Crossmatch)',
        text: 'Teste laboratorial feito antes da cirurgia misturando o soro do receptor com células do doador para garantir que não existem anticorpos prontos para atacar o rim.',
      },
    ],
  },
  comparisonTitle: 'Comparativo: Hemodiálise x Transplante Renal',
  /** Cabeçalhos da tabela de A9: critério + uma coluna por tratamento. */
  comparisonColumns: ['Aspecto da vida', 'Hemodiálise', 'Transplante Renal'],
  comparison: [
    {
      aspect: 'Autonomia e Rotina',
      dialysis: 'Preso a sessões de 4 horas, 3 vezes por semana em clínicas de diálise.',
      transplant: 'O rim funciona 24h por dia, devolvendo liberdade para estudar, trabalhar e viajar.',
    },
    {
      aspect: 'Restrições Hídricas e Alimentares',
      dialysis: 'Controle rigoroso de líquidos (poucos copos de água por dia) e restrição de potássio/fósforo.',
      transplant: 'Alimentação muito mais livre e ingestão normal de água recomendada pelo nefrologista.',
    },
    {
      aspect: 'Qualidade de Vida',
      dialysis: 'Cansaço após sessões, necessidade de fístula arteriovenosa ou cateter.',
      transplant: 'Mais energia física, melhora cardiovascular e bem-estar emocional.',
    },
    {
      aspect: 'Sobrevida a Longo Prazo',
      dialysis: 'Menor sobrevida comparada ao transplante devido ao desgaste cardiovascular contínuo.',
      transplant:
        'Maior expectativa e qualidade de vida, com acompanhamento ambulatorial e imunossupressores gratuitos pelo SUS.',
    },
  ],
}

/** Dias da semana da grade (rótulo curto visível e nome completo para leitores de tela). */
export const WEEK_DAYS = [
  { id: 'seg', short: 'Seg', name: 'segunda-feira', article: 'na' },
  { id: 'ter', short: 'Ter', name: 'terça-feira', article: 'na' },
  { id: 'qua', short: 'Qua', name: 'quarta-feira', article: 'na' },
  { id: 'qui', short: 'Qui', name: 'quinta-feira', article: 'na' },
  { id: 'sex', short: 'Sex', name: 'sexta-feira', article: 'na' },
  { id: 'sab', short: 'Sáb', name: 'sábado', article: 'no' },
  { id: 'dom', short: 'Dom', name: 'domingo', article: 'no' },
] as const

export type WeekDayId = (typeof WEEK_DAYS)[number]['id']

export const DIALYSIS_SCHEDULE = {
  sessionsPerWeek: 3,
  hoursPerSession: 4,
  days: ['seg', 'qua', 'sex'],
} as const satisfies { sessionsPerWeek: number; hoursPerSession: number; days: readonly WeekDayId[] }

/** "na segunda-feira, na quarta-feira e na sexta-feira". */
const sessionDaysPhrase = (() => {
  const parts = DIALYSIS_SCHEDULE.days.map((id) => {
    const day = WEEK_DAYS.find((d) => d.id === id)!
    return `${day.article} ${day.name}`
  })
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} e ${parts[parts.length - 1]}` : parts.join('')
})()

/** Semana com hemodiálise × com transplante (seção do comparativo de A9). */
export const WEEK_COPY = {
  intro:
    'Compare a rotina de quem faz hemodiálise com a de quem recebeu um rim e veja, lado a lado, o que muda na vida.',
  title: 'Como fica a semana',
  toggleLabel: 'Rotina exibida',
  dialysisLabel: 'Com hemodiálise',
  transplantLabel: 'Com transplante',
  dialysisSummary: `${DIALYSIS_SCHEDULE.sessionsPerWeek * DIALYSIS_SCHEDULE.hoursPerSession} horas por semana em sessões de hemodiálise`,
  transplantSummary:
    'Nenhuma hora presa à máquina — o rim trabalha 24\u00a0h por dia; ficam as consultas de acompanhamento.',
  /** Texto dentro de cada bloco da grade. Os \u00a0 impedem a quebra entre o número e "h" ("4 h", "24 h"). */
  sessionLabel: `${DIALYSIS_SCHEDULE.hoursPerSession}\u00a0h`,
  /** Leitura da grade para quem não a vê. */
  dialysisDays: `Sessões de ${DIALYSIS_SCHEDULE.hoursPerSession} horas ${sessionDaysPhrase}.`,
  transplantDays: 'Nenhuma sessão de hemodiálise ao longo da semana.',
  note: 'Rotina ilustrativa: os dias e horários das sessões variam conforme a clínica.',
}
