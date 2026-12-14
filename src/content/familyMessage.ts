import type { RecipientId, SectionCopy } from './types'

export const FAMILY_MESSAGE_SECTION: SectionCopy = {
  eyebrow: 'Ação prática • Converse hoje',
  title: 'Gerador de Cartão e Mensagem para a Família',
  intro:
    'Digite seu nome, escolha um familiar e gere uma mensagem acolhedora pronta para enviar no WhatsApp declarando sua vontade de ser doador.',
}

export const RECIPIENTS: Record<RecipientId, { label: string; greeting: string; plural: boolean }> = {
  familia: { label: 'Toda a minha família', greeting: 'Oi, família!', plural: true },
  mae: { label: 'Minha mãe', greeting: 'Oi, mãe!', plural: false },
  pai: { label: 'Meu pai', greeting: 'Oi, pai!', plural: false },
  conjuge: { label: 'Meu cônjuge ou companheiro(a)', greeting: 'Oi, meu amor!', plural: false },
  irmaos: { label: 'Meus irmãos', greeting: 'Oi, irmãos!', plural: true },
  filhos: { label: 'Meus filhos', greeting: 'Oi, filhos!', plural: true },
}
