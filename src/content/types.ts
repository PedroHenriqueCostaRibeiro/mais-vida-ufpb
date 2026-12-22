/** Bloco simples de título + texto. */
export type Bloco = { id: string; titulo: string; texto: string }

export type Link = { rotulo: string; href: string }

export type StatId =
  | 'transplantsSolidOrgans2025'
  | 'effectiveDonorsPmp2025'
  | 'waitingListTotal2025'
  | 'waitingListKidney2025'
  | 'dialysisPatients2025'
  | 'newDialysisPatients2025'
  | 'kidneyTransplants2024'
  | 'potentialDonors2024'
  | 'effectiveDonors2024'
  | 'familyInterviews2024'
  | 'familyRefusals2024'
  | 'medicalContraindications2024'
  | 'cardiacArrestLosses2024'
  | 'kidneyTransplants2025'
  | 'kidneyTransplantsDeceased2025'
  | 'kidneyTransplantsLiving2025'
  | 'familyInterviews2025'
  | 'familyRefusals2025'
  | 'pbEffectiveDonorsPmp2025'
  | 'pbFamilyRefusalRate2025'
  | 'pbKidneyTransplants2025'
  | 'pbKidneyWaitingList2025'

export type Stat = {
  id: StatId
  value: number
  label: string
  year: number
  source: string
  decimals?: number
  /** Sufixo exibido depois do valor (ex.: "%"). */
  suffix?: string
}

export type SectionCopy = { eyebrow?: string; title: string; intro?: string }

export type StoryOrgan = 'rim' | 'coracao' | 'figado' | 'cornea'

/** Matéria publicada de onde saiu um relato ou uma carta. */
export type Fonte = {
  veiculo: string
  /** Mês e ano da publicação, no formato MM/AAAA. */
  data: string
  url: string
}

/** Relato real, resumido pela equipe a partir da matéria em `fonte` (nada de fala inventada). */
export type Story = {
  id: string
  /** Nome como a fonte publicou. */
  name: string
  /** Idade na data da matéria, quando a fonte informa. */
  ageLabel?: string
  city: string
  organ: StoryOrgan
  livingDonor?: boolean
  before: string
  after: string
  fonte: Fonte
}

/** Trecho literal (menos de 15 palavras) de uma carta publicada. */
export type CartaGratidao = {
  id: string
  trecho: string
  autor: string
  contexto: string
  fonte: Fonte
}

export type Myth = { id: string; kind: 'mito' | 'verdade'; statement: string; explanation: string }

export type FaqCategory = 'doacao' | 'transplante-renal'
export type FaqItem = { id: string; category: FaqCategory; question: string; answer: string }

export type QuizQuestion = {
  id: string
  prompt: string
  options: [string, string, string]
  correctIndex: 0 | 1 | 2
  explanation: string
}

export type OrganId = 'rins' | 'coracao' | 'pulmoes' | 'figado' | 'pancreas' | 'corneas' | 'tecidos'
export type DonatableId = Exclude<OrganId, 'tecidos'> | 'intestino' | 'pele' | 'ossos' | 'valvas'
export type RelationshipId = 'titular' | 'conjuge' | 'pai-mae' | 'filho-filha' | 'irmao-irma' | 'avo-avo' | 'neto-neta'
export type RecipientId = 'familia' | 'mae' | 'pai' | 'conjuge' | 'irmaos' | 'filhos'

export type StoryboardChapter = {
  id: string
  label: string
  title: string
  text: string
  caption: string
  durationSec: number
}

export type Reference = { id: string; citation: string; url?: string }
