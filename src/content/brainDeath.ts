import type { SectionCopy } from './types'

/**
 * Abertura de "Quando um órgão pode ser doado?": responde ao medo de ter os órgãos retirados em vida.
 * REVISAR (feedback 2026-12): texto novo, aguarda a equipe. Pergunta para a equipe: vale citar que
 * tecidos como as córneas também podem ser doados após a parada do coração? A abertura fala só de órgãos.
 */
export const DONATION_SAFEGUARDS: {
  eyebrow: string
  title: string
  intro: string
  listenLabel: string
  items: { title: string; text: string }[]
} = {
  eyebrow: 'Antes de tudo',
  title: 'A doação só acontece depois da morte confirmada',
  intro:
    'É comum ter medo de que os órgãos sejam retirados de alguém ainda vivo. Isso não acontece: a lei e o Conselho Federal de Medicina exigem várias garantias antes de qualquer conversa sobre doação.',
  listenLabel: 'Ouvir garantias',
  items: [
    {
      title: 'A equipe da UTI faz tudo para salvar a vida',
      text: 'O objetivo do tratamento é sempre a recuperação do paciente. Os médicos que cuidam dele não fazem parte da equipe de transplante.',
    },
    {
      title: 'A morte é confirmada por dois médicos diferentes',
      text: 'Eles fazem exames clínicos separados, um teste de apneia e um exame complementar, seguindo o protocolo do CFM.',
    },
    {
      title: 'Morte encefálica não é coma',
      text: 'No coma, o cérebro ainda funciona e pode haver recuperação. Na morte encefálica, todas as funções do encéfalo pararam de forma definitiva: é a morte da pessoa.',
    },
    {
      title: 'Nada acontece sem a família',
      text: 'Depois da confirmação, a família é informada e só então ouve o pedido de doação. Sem a autorização dela, não há doação.',
    },
  ],
}

/** Texto lido pelo "Ouvir garantias": título, introdução e as 4 garantias (título e texto). */
export const DONATION_SAFEGUARDS_SPEECH = [
  `${DONATION_SAFEGUARDS.title}.`,
  DONATION_SAFEGUARDS.intro,
  ...DONATION_SAFEGUARDS.items.map((item) => `${item.title}. ${item.text}`),
].join(' ')

export const BRAIN_DEATH_SECTION: SectionCopy = {
  eyebrow: 'Conceitos fundamentais',
  title: 'O que é Morte Encefálica?',
}

/** Definição (A6) em trechos, para destacar os termos-chave em negrito sem HTML. */
const DEFINITION_SEGMENTS: { text: string; strong?: boolean }[] = [
  { text: 'É a ' },
  { text: 'parada completa e irreversível', strong: true },
  { text: ' (definitiva, que não tem volta) de todas as funções do ' },
  { text: 'encéfalo', strong: true },
  {
    text: ' (conjunto formado pelo cérebro e pelo tronco encefálico, estrutura que controla a respiração e os reflexos vitais).',
  },
]

export const BRAIN_DEATH = {
  definitionSegments: DEFINITION_SEGMENTS,
  /** Texto simples (usado pelo botão Ouvir), derivado dos trechos. */
  definition: DEFINITION_SEGMENTS.map((segment) => segment.text).join(''),
  activityLines: [
    { id: 'me', label: 'Morte encefálica: sem atividade' },
    { id: 'coma', label: 'Coma: atividade reduzida' },
    { id: 'evp', label: 'Estado vegetativo: ciclos de sono e vigília' },
  ] as { id: 'me' | 'coma' | 'evp'; label: string }[],
  activityCaption: 'Ilustração estilizada, não é um exame real.',
  activityTitle: 'Como a atividade cerebral se compara',
  comparisonTitle: 'Morte encefálica, coma e estado vegetativo: qual é a diferença?',
  comparisonNote: 'Na tabela, a coluna da Morte Encefálica (Óbito) está destacada.',
  listenLabel: 'Ouvir definição',
  comparison: {
    columns: ['Critério médico', 'Morte Encefálica (Óbito)', 'Coma', 'Estado Vegetativo Persistente'],
    rows: [
      {
        criterion: 'Circulação sanguínea no cérebro',
        values: [
          'Ausente (zero fluxo de sangue cerebral)',
          'Presente (o cérebro recebe sangue)',
          'Presente (o cérebro recebe sangue)',
        ],
      },
      {
        criterion: 'Atividade elétrica cerebral',
        values: [
          'Inexistente (silêncio elétrico total)',
          'Presente, porém reduzida',
          'Presente (mantém ciclos de sono e vigília)',
        ],
      },
      {
        criterion: 'Respiração espontânea',
        values: [
          'Ausente (depende totalmente do aparelho ventilador)',
          'Pode respirar sozinho ou precisar de suporte',
          'Respira sozinho sem ajuda de aparelhos',
        ],
      },
      {
        criterion: 'Possibilidade de recuperação',
        values: [
          'Nenhuma (quadro irreversível)',
          'Sim, pode acordar e recuperar funções',
          'Variável conforme a extensão da lesão',
        ],
      },
    ] as { criterion: string; values: [string, string, string] }[],
  },
  prerequisitesHeading: 'Requisitos obrigatórios antes mesmo de iniciar o protocolo de Morte Encefálica',
  prerequisites: [
    {
      title: 'Causa Conhecida',
      text: 'Comprovação de lesão cerebral grave e irreversível (como AVC extenso ou traumatismo craniano).',
    },
    {
      title: 'Tempo de Observação',
      text: 'Mínimo de 6 horas de tratamento e observação na UTI (no mínimo 24 horas quando a causa for falta de oxigênio no cérebro).',
    },
    {
      title: 'Sem Sedativos',
      text: 'Ausência total de medicamentos sedativos, anestésicos ou bloqueadores neuromusculares que mascarem o exame.',
    },
    {
      title: 'Corpo Estabilizado',
      text: 'Temperatura corporal acima de 35°C (sem hipotermia), oxigenação adequada e pressão arterial estável.',
    },
  ],
}
