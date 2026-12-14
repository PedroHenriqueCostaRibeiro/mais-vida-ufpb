import type { SectionCopy } from './types'

export const VALIDATION_SECTION: SectionCopy = {
  eyebrow: 'Plano de validação',
  title: 'Como vamos avaliar este recurso',
  intro:
    'Antes da versão final, o material passa por duas avaliações. Ainda não há resultados.',
}

export const VALIDATION_KINDS = [
  {
    title: 'Validação de conteúdo',
    text: 'Juízes especialistas avaliam se as informações estão corretas, completas e adequadas ao tema.',
  },
  {
    title: 'Validação semântica',
    text: 'Pacientes e cuidadores avaliam se o texto, as imagens e a organização são claros e fáceis de entender.',
  },
] as const

export const VALIDATION_INSTRUMENTS_INTRO =
  'Como referência, estão previstos os instrumentos abaixo.'

export const VALIDATION_FORM = {
  cta: 'Participar da avaliação',
  soon: 'Formulário de avaliação em breve.',
}

export const METHOD_INSTRUMENTS = [
  'IVCES (Instrumento de Validação de Conteúdo Educativo em Saúde, REBEn)',
  'Guia de Avaliação da Qualidade de Recursos Educacionais Abertos (REA) da Fiocruz',
] as const
