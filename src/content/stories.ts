import type { SectionCopy, Story } from './types'

export const STORIES_SECTION: SectionCopy = {
  eyebrow: 'Humanização & esperança',
  title: 'Relatos — Vidas que Continuam',
  intro:
    'Conheça histórias de pessoas que saíram da fila de espera e da hemodiálise graças ao gesto solidário de famílias doadoras.',
}

export const LETTERS_SECTION: SectionCopy = {
  title: 'Cartas de Gratidão às Famílias Doadoras',
  intro:
    'A legislação brasileira preserva o sigilo entre família doadora e receptor, permitindo o envio de cartas anônimas de agradecimento por meio das Centrais Estaduais de Transplantes.',
}

export const STORIES: Story[] = [
  {
    id: 'helena-costa',
    name: 'Dona Helena Costa',
    ageLabel: '58 anos',
    city: 'João Pessoa - PB',
    organ: 'rim',
    before:
      'Foram 4 anos fazendo hemodiálise 3 vezes por semana, com restrição rígida de água e cansaço intenso após cada sessão.',
    after:
      'Com o transplante renal, saí da máquina e voltei a ter autonomia para passear na orla e brincar com meus netos.',
  },
  {
    id: 'carlos-eduardo',
    name: 'Carlos Eduardo',
    ageLabel: '44 anos',
    city: 'Campina Grande - PB',
    organ: 'rim',
    before:
      'A Doença Renal Crônica me obrigou a interromper minha rotina de trabalho por causa dos horários da diálise.',
    after:
      'Recebi um rim compatível pela fila única do SUS. Hoje tenho saúde, energia e incentivo todas as famílias a conversarem.',
  },
  {
    id: 'lucas-andrade',
    name: 'Lucas Andrade',
    ageLabel: '29 anos',
    city: 'Recife - PE',
    organ: 'coracao',
    before:
      'Ficava exausto ao dar poucos passos dentro de casa e aguardei 11 meses internado por um coração compatível.',
    after: 'Voltei a dar aulas de música e celebro cada dia como um presente de generosidade.',
  },
  {
    id: 'rafael-mendes',
    name: 'Rafael Mendes',
    ageLabel: '34 anos',
    city: 'Natal - RN',
    organ: 'figado',
    before:
      'Uma hepatite aguda grave colocou minha vida em risco em poucos dias; minha família viveu momentos de muita angústia.',
    after: 'O transplante de fígado me devolveu a vida a tempo de acompanhar o crescimento da minha filha.',
  },
  {
    id: 'beatriz-oliveira',
    name: 'Beatriz Oliveira',
    ageLabel: '22 anos',
    city: 'Fortaleza - CE',
    organ: 'cornea',
    before: 'Perdi quase toda a visão por ceratocone avançado e precisei trancar meu curso universitário.',
    after: 'Após o transplante de córnea, voltei a ler, estudar e enxergar nitidamente o rosto de quem eu amo.',
  },
  {
    id: 'mariana-e-pedro',
    name: 'Mariana e Pedro (Irmãos)',
    ageLabel: '31 e 35 anos',
    city: 'João Pessoa - PB',
    organ: 'rim',
    livingDonor: true,
    before: 'Pedro entrou em hemodiálise devido à insuficiência renal crônica e sofria com limitações diárias.',
    after: 'Mariana doou um de seus rins em vida após avaliação médica completa. Hoje ambos vivem com saúde plena.',
  },
]

export const GRATITUDE_LETTERS: { id: string; text: string; author: string; note: string }[] = [
  {
    id: 'receptor-rim',
    text: 'Durante anos dependi de uma máquina de hemodiálise para viver. No momento mais doloroso da perda, a generosidade da família de vocês me devolveu a vida e a liberdade. Carrego esse gesto com gratidão eterna.',
    author: 'Receptor(a) anônimo(a) de Rim • Paraíba',
    note: 'Carta encaminhada via Central Estadual de Transplantes',
  },
  {
    id: 'familia-receptora-coracao',
    text: "Graças ao 'sim' de vocês, nossa filha voltou a sorrir e realizar seus sonhos. O amor que vocês semearam continua batendo forte aqui.",
    author: 'Família de receptora de Coração',
    note: 'Mensagem anônima de agradecimento',
  },
]

export const STORIES_COPY = {
  filterLabel: 'Filtrar por órgão',
  allLabel: 'Todos',
  organLabels: { rim: 'Rim', coracao: 'Coração', figado: 'Fígado', cornea: 'Córnea' },
  livingDonorSuffix: 'doador vivo',
  beforeTitle: 'Como era na fila',
  afterTitle: 'O que o transplante devolveu',
  shownCount: (n: number) => `Mostrando ${n} ${n === 1 ? 'relato' : 'relatos'}`,
  lettersReality:
    'Na vida real, cartas de agradecimento são anônimas e enviadas pela Central Estadual de Transplantes.',
} as const
