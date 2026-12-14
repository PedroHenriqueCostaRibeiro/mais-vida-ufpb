import type { Institution } from './types'

export const SITE = {
  name: 'Mais Vida',
  title: 'Mais Vida — Doação de órgãos e transplante renal',
  tagline: 'Informação segura, humana e acessível',
  url: '',
  validationFormUrl: '',
  vlibrasScript: 'https://vlibras.gov.br/app/vlibras-plugin.js',
} as const

// REVISAR (feedback 2026-12):
export const SITE_SUMMARY =
  'Mais Vida é um portal educativo da Universidade Federal da Paraíba e da Sociedade Paraibana de Nefrologia. Aqui você entende o que é um transplante, quando um órgão pode ser doado, como funciona a doação no Brasil e por que o transplante de rim muda vidas. No Brasil, quem autoriza a doação é a família. Por isso, converse hoje com quem você ama.'

export const CREDITS = [
  'Universidade Federal da Paraíba (UFPB)',
  'Disciplina de Nefrologia (CCM/UFPB)',
  'Sociedade Paraibana de Nefrologia',
] as const

/**
 * Instituições da faixa do topo (todas as páginas), na ordem de exibição. Para trocar o nome curto por
 * um logo, importe o arquivo de src/assets/logos/ e use-o em `logo` (veja "Logos" no README).
 */
export const INSTITUTIONS: Institution[] = [
  { name: 'Universidade Federal da Paraíba', shortName: 'UFPB' },
  { name: 'Disciplina de Nefrologia (CCM/UFPB)', shortName: 'Nefrologia UFPB' },
  { name: 'Sociedade Paraibana de Nefrologia', shortName: 'SBN-PB' },
]

/** Faixa institucional acima do menu. `shortText` aparece no celular; `text`, da largura `sm` em diante. */
export const INSTITUTIONAL_STRIP = {
  label: 'Instituições responsáveis',
  text: 'Universidade Federal da Paraíba em associação com a Sociedade Paraibana de Nefrologia',
  shortText: 'UFPB em associação com a SBN-PB',
} as const

export const DISCLAIMERS = {
  consentNotice:
    'Este é um modelo educativo para registrar e comunicar sua vontade à família. Ele não substitui a autorização que a família assina no hospital, que é o que a lei exige.',
  storiesLabel:
    'Histórias ilustrativas, baseadas em situações comuns na fila de transplante. Nomes e detalhes são fictícios.',
  medical: 'Conteúdo educativo. Não substitui a orientação da sua equipe de saúde.',
  /** Formulários (termo e mensagem): o que a pessoa digita. */
  privacy: 'O que você digita aqui fica só neste aparelho: nada é enviado.',
  /** Rodapé: o site como um todo, inclusive o VLibras. */
  privacySite:
    'O que você digita nos formulários não sai deste aparelho. O site guarda só o tamanho de letra escolhido. O tradutor VLibras, do gov.br, guarda as próprias preferências e, quando você o usa, envia o texto escolhido para tradução.',
} as const
