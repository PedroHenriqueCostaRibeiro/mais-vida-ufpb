import type { Stat, StatId } from './types'
import { formatarNumero, formatarPercentual } from '../lib/formatar'

/** Valores de todos os números, para os rótulos que citam um percentual entre eles. */
type Values = Record<StatId, number>

/** Rótulo fixo ou montado a partir dos valores (R16: percentual calculado, nunca escrito à mão). */
type StatInput = Omit<Stat, 'id' | 'label'> & { label: string | ((v: Values) => string) }

const raw = {
  transplantsSolidOrgans2025: {
    value: 9938,
    label: 'transplantes de órgãos sólidos no Brasil em 2025',
    year: 2025,
    source: 'BRASIL, 2026',
  },
  effectiveDonorsPmp2025: {
    value: 20.3,
    decimals: 1,
    label: 'doadores efetivos por milhão de habitantes em 2025',
    year: 2025,
    source: 'RBT/ABTO 2025',
  },
  waitingListTotal2025: {
    value: 73877,
    label: 'pessoas na fila de órgãos e tecidos ao fim de 2025',
    year: 2025,
    source: 'BRASIL, 2026; ABTO, 2026',
  },
  waitingListKidney2025: {
    value: 38925,
    label: (v) =>
      `pessoas aguardando rim (${formatarPercentual(v.waitingListKidney2025 / v.waitingListTotal2025)} da fila) ao fim de 2025`,
    year: 2025,
    source: 'BRASIL, 2026; ABTO, 2026',
  },
  dialysisPatients2025: {
    value: 173408,
    label: 'brasileiros em diálise em 2025',
    year: 2025,
    source: 'SBN, 2026 (Censo de Diálise 2025)',
  },
  newDialysisPatients2025: {
    value: 46608,
    label: 'novos pacientes em diálise em 2025',
    year: 2025,
    source: 'SBN, 2026',
  },
  kidneyTransplants2024: { value: 6325, label: 'transplantes renais em 2024', year: 2024, source: 'RBT/ABTO 2025' },
  potentialDonors2024: {
    value: 15090,
    label: 'potenciais doadores notificados em 2024',
    year: 2024,
    source: 'ABTO, 2025',
  },
  effectiveDonors2024: {
    value: 4088,
    label: (v) => `doadores efetivos em 2024 (${formatarPercentual(v.effectiveDonors2024 / v.potentialDonors2024, 0)})`,
    year: 2024,
    source: 'ABTO, 2025',
  },
  familyInterviews2024: { value: 8915, label: 'entrevistas familiares em 2024', year: 2024, source: 'ABTO, 2025' },
  familyRefusals2024: {
    value: 4083,
    label: (v) =>
      `recusas familiares em 2024 (≈${formatarPercentual(v.familyRefusals2024 / v.familyInterviews2024, 0)} das entrevistas)`,
    year: 2024,
    source: 'ABTO, 2025',
  },
  medicalContraindications2024: {
    value: 2705,
    label: 'contraindicações médicas em 2024',
    year: 2024,
    source: 'ABTO, 2025',
  },
  cardiacArrestLosses2024: {
    value: 932,
    label: 'perdas por parada cardíaca em 2024',
    year: 2024,
    source: 'ABTO, 2025',
  },
  kidneyTransplants2025: {
    value: 6697,
    label: 'transplantes de rim em 2025, recorde no Brasil',
    year: 2025,
    source: 'RBT/ABTO 2025',
  },
  kidneyTransplantsDeceased2025: { value: 5844, label: 'com doador falecido', year: 2025, source: 'RBT/ABTO 2025' },
  kidneyTransplantsLiving2025: { value: 853, label: 'com doador vivo', year: 2025, source: 'RBT/ABTO 2025' },
  familyInterviews2025: { value: 9261, label: 'entrevistas familiares em 2025', year: 2025, source: 'RBT/ABTO 2025' },
  familyRefusals2025: {
    value: 4200,
    label: (v) =>
      `recusas familiares em 2025 (${formatarPercentual(v.familyRefusals2025 / v.familyInterviews2025, 0)} das entrevistas)`,
    year: 2025,
    source: 'RBT/ABTO 2025',
  },
  pbEffectiveDonorsPmp2025: {
    value: 11,
    decimals: 1,
    label: (v) => `doadores por milhão de habitantes (Brasil: ${formatarNumero(v.effectiveDonorsPmp2025, 1)})`,
    year: 2025,
    source: 'RBT/ABTO 2025',
  },
  // Exceção à regra R16: o único percentual digitado, porque só temos o percentual da Paraíba, não as entrevistas
  // e recusas. Quando os números da Paraíba forem conferidos (docs/REVISAO_CONTEUDO.md), trocar pelo cálculo.
  pbFamilyRefusalRate2025: {
    value: 49,
    suffix: '%',
    label: 'de recusa familiar nas entrevistas',
    year: 2025,
    source: 'RBT/ABTO 2025',
  },
  pbKidneyTransplants2025: {
    value: 8,
    label: 'transplantes de rim feitos no estado em 2025',
    year: 2025,
    source: 'RBT/ABTO 2025',
  },
  pbKidneyWaitingList2025: {
    value: 132,
    label: 'pessoas na fila do rim no estado',
    year: 2025,
    source: 'RBT/ABTO, dez/2025',
  },
} satisfies Record<StatId, StatInput>

const entries = Object.entries(raw) as [StatId, StatInput][]
const values = Object.fromEntries(entries.map(([id, s]) => [id, s.value])) as Values

export const STATS = Object.fromEntries(
  entries.map(([id, s]) => [id, { id, ...s, label: typeof s.label === 'function' ? s.label(values) : s.label }]),
) as Record<StatId, Stat>

/** Razão entre dois números de STATS (ex.: recusas / entrevistas). */
export function razao(parte: StatId, todo: StatId): number {
  return STATS[parte].value / STATS[todo].value
}

/** Frase-base montada a partir de STATS: "38.925 pessoas (52,7% da fila de órgãos e tecidos)". */
export const KIDNEY_QUEUE_PHRASE = `${formatarNumero(STATS.waitingListKidney2025.value)} pessoas (${formatarPercentual(
  STATS.waitingListKidney2025.value / STATS.waitingListTotal2025.value,
)} da fila de órgãos e tecidos)`
