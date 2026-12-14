import type { SectionCopy } from './types'

export const BRAZIL_SECTION: SectionCopy = {
  eyebrow: 'Legislação & transparência SUS',
  title: 'Como Funciona no Brasil e Como Ser Doador',
}

export const BRAZIL_SYSTEM = {
  intro:
    'O Brasil possui o maior programa público de transplantes do mundo, garantindo gratuitamente pelo Sistema Único de Saúde (SUS).',
  items: [
    {
      id: 'snt-sus',
      badge: 'Público e gratuito',
      title: 'SNT / SUS — Sistema Nacional de Transplantes',
      text: 'Coordena toda a captação e distribuição de órgãos no país. Todos os exames, cirurgias e medicamentos imunossupressores pós-transplante são custeados pelo SUS.',
    },
    {
      id: 'fila-unica',
      badge: 'Critério técnico',
      title: 'Transparência — Fila Única Informatizada',
      text: 'Existe apenas uma lista oficial por estado/região. A alocação dos órgãos é auditável e obedece exclusivamente a critérios técnicos: compatibilidade biológica, gravidade clínica e tempo de espera.',
    },
    {
      id: 'lei-10211',
      badge: 'Família decide',
      title: 'Lei nº 10.211/2001 — Autorização da Família',
      text: 'Registros antigos no RG ou em cartório não substituem a autorização da família. A doação só ocorre se o cônjuge ou parente até 2º grau assinar o termo de consentimento.',
    },
  ],
}

export const BRAZIL_LISTEN_LABEL = 'Ouvir como funciona'

/** Texto lido pelo "Ouvir como funciona": título, introdução e os 3 pilares (título e texto). */
export const BRAZIL_SPEECH = [
  `${BRAZIL_SECTION.title}.`,
  BRAZIL_SYSTEM.intro,
  ...BRAZIL_SYSTEM.items.map((item) => `${item.title}. ${item.text}`),
].join(' ')
