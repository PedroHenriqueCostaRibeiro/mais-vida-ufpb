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

/** `label`: menu, "Próximo passo" e cartões da trilha. `title` (opcional): h1 e `<title>`, quando diferente do rótulo. */
export type RouteItem = { path: string; label: string; title?: string; description: string }

export type StoryOrgan = 'rim' | 'coracao' | 'figado' | 'cornea'

export type Story = {
  id: string
  name: string
  ageLabel: string
  city: string
  organ: StoryOrgan
  livingDonor?: boolean
  before: string
  after: string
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
export type RelationshipId =
  | 'titular'
  | 'conjuge'
  | 'pai-mae'
  | 'filho-filha'
  | 'irmao-irma'
  | 'avo-avo'
  | 'neto-neta'
export type RecipientId = 'familia' | 'mae' | 'pai' | 'conjuge' | 'irmaos' | 'filhos'

export type StoryboardChapter = {
  id: string
  label: string
  title: string
  text: string
  caption: string
  durationSec: number
}

/** Instituição responsável. `logo`: arquivo importado de src/assets/logos/; sem ele, aparece o `shortName` em texto. */
export type Institution = { name: string; shortName: string; logo?: string }

export type Reference = { id: string; citation: string; url?: string }
