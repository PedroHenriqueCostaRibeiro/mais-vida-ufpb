import { KIDNEY_QUEUE_PHRASE, STATS } from './stats'
import type { QuizQuestion, SectionCopy } from './types'

export const QUIZ_SECTION: SectionCopy = {
  eyebrow: 'Fixação do aprendizado',
  title: 'Quiz Final Interativo',
  intro: 'Teste seus conhecimentos com 6 perguntas rápidas e receba feedback explicativo imediato a cada resposta.',
}

const kidneyYear = STATS.waitingListKidney2025.year

export const QUIZ: QuizQuestion[] = [
  {
    id: 'morte-encefalica-vs-coma',
    prompt: 'Qual é a diferença essencial entre Morte Encefálica e Coma?',
    options: [
      'São palavras diferentes para a mesma situação médica.',
      'Na morte encefálica não há circulação de sangue no cérebro e o quadro é irreversível; no coma o cérebro ainda tem circulação e pode se recuperar.',
      'No coma o paciente nunca respira sozinho, enquanto na morte encefálica respira sem aparelhos.',
    ],
    correctIndex: 1,
    explanation:
      'Na morte encefálica ocorre a parada total e irreversível das funções cerebrais por ausência de fluxo sanguíneo. No coma o cérebro permanece vivo.',
  },
  {
    id: 'resolucao-cfm',
    prompt: 'O que exige a Resolução CFM nº 2.173/2017 para fechar o diagnóstico de Morte Encefálica?',
    options: [
      'Apenas a assinatura de um médico da equipe de transplante.',
      '2 exames clínicos por médicos diferentes (independentes do transplante), teste de apneia e 1 exame complementar.',
      'Apenas um exame de sangue simples.',
    ],
    correctIndex: 1,
    explanation:
      'A Resolução CFM exige 2 exames clínicos por médicos distintos e não ligados ao transplante, teste de apneia e um exame complementar (Doppler, EEG ou arteriografia).',
  },
  {
    id: 'transplante-renal-no-brasil',
    prompt: 'Na Nefrologia, qual é a importância do transplante renal no Brasil?',
    options: [
      `Ao fim de ${kidneyYear}, ${KIDNEY_QUEUE_PHRASE} aguardavam um rim, e o enxerto renal liberta o paciente das sessões de hemodiálise.`,
      'Cada paciente precisa receber dois rins na cirurgia.',
      'Apenas doadores falecidos podem doar rins.',
    ],
    correctIndex: 0,
    explanation: `Ao fim de ${kidneyYear}, ${KIDNEY_QUEUE_PHRASE} aguardavam um rim. Cada receptor precisa de apenas 1 rim, permitindo que 1 doador falecido salve 2 pacientes renais, além da possibilidade de doação em vida.`,
  },
  {
    id: 'prova-cruzada',
    prompt: 'O que é a prova cruzada (crossmatch) antes do transplante renal?',
    options: [
      'Uma entrevista sobre a profissão do doador.',
      'Um teste laboratorial que mistura o sangue do receptor com células do doador para evitar rejeição imunológica aguda.',
      'Uma corrida beneficente realizada no hospital.',
    ],
    correctIndex: 1,
    explanation:
      'Junto com a tipagem sanguínea ABO e o sistema HLA, a prova cruzada garante segurança imunológica antes da cirurgia.',
  },
  {
    id: 'lei-10211-autorizacao',
    prompt: 'Pela Lei nº 10.211/2001, o que autoriza a doação de órgãos após a morte no Brasil?',
    options: [
      'Ter deixado escrito no RG ou registrado em cartório.',
      'A autorização por escrito da família (cônjuge ou parente até 2º grau).',
      'Pagamento de taxa ao hospital.',
    ],
    correctIndex: 1,
    explanation:
      'Documentos antigos não substituem o consentimento familiar. Por isso conversar com a família em vida é o passo decisivo.',
  },
  {
    id: 'ordem-de-recebimento',
    prompt: 'Como funciona a ordem de recebimento de órgãos no Brasil?',
    options: [
      'Por ordem de chegada em clínicas privadas.',
      'Pela Fila Única informatizada e gratuita do Sistema Nacional de Transplantes (SNT/SUS), baseada em compatibilidade e gravidade.',
      'Por sorteio sem exames laboratoriais.',
    ],
    correctIndex: 1,
    explanation: 'O SNT/SUS garante transparência total, gratuidade e critérios técnicos rigorosos na fila única.',
  },
]

/** A chave é a nota mínima para exibir a mensagem. */
export const QUIZ_RESULT_MESSAGES: Record<number, string> = {
  6: 'Excelente! Você está pronto(a) para conversar com sua família sobre doação.',
  4: 'Muito bem! Você entendeu os pontos principais. Que tal revisar o que faltou?',
  0: 'Vale a pena revisar o conteúdo. Cada leitura ajuda numa conversa mais segura.',
}
