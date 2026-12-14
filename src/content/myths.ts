import type { Myth, SectionCopy } from './types'

export const MYTHS_SECTION: SectionCopy = {
  eyebrow: 'Esclarecimento',
  title: 'Mitos e Verdades',
  intro: 'Desmistifique receios sobre velório, comércio de órgãos, atendimento na UTI, religião e doenças prévias.',
}

export const MYTHS: Myth[] = [
  {
    id: 'velorio-caixao-aberto',
    kind: 'mito',
    statement: 'A retirada dos órgãos deforma o corpo e impede o velório com caixão aberto.',
    explanation:
      'A cirurgia de captação é realizada em centro cirúrgico com todos os cuidados estéticos e técnicos. O corpo é reconstituído integralmente, permitindo velório normal com caixão aberto.',
  },
  {
    id: 'dois-rins-dois-pacientes',
    kind: 'verdade',
    statement: 'Um único doador falecido pode salvar dois pacientes renais que fazem hemodiálise.',
    explanation:
      'Cada receptor precisa de apenas um rim saudável para viver bem. Assim, os dois rins de um doador devolvem liberdade a duas pessoas na fila da nefrologia.',
  },
  {
    id: 'medicos-nao-se-esforcam',
    kind: 'mito',
    statement: 'Se eu disser no hospital que sou doador, os médicos não vão se esforçar para salvar minha vida na UTI.',
    explanation:
      'Os médicos da UTI que tratam o paciente e diagnosticam a morte encefálica são totalmente independentes da equipe de transplantes. A prioridade absoluta é sempre salvar a vida do paciente.',
  },
  {
    id: 'comercio-de-orgaos',
    kind: 'mito',
    statement: 'Existe comércio de órgãos ou chance de alguém rico furar a fila no Brasil.',
    // REVISAR (B10): confirmar a fonte de "auditada pelo Ministério Público" ou reescrever.
    explanation:
      'O Sistema Nacional de Transplantes (SNT/SUS) gerencia uma fila única pública e informatizada, auditada pelo Ministério Público, baseada estritamente em compatibilidade biológica e gravidade.',
  },
  {
    id: 'religioes-apoiam',
    kind: 'verdade',
    statement: 'As principais religiões apoiam a doação de órgãos como um ato de amor ao próximo.',
    explanation:
      'Catolicismo, igrejas evangélicas, espiritismo, judaísmo e islamismo reconhecem a doação de órgãos como um gesto nobre de solidariedade e preservação da vida.',
  },
  {
    id: 'hipertensao-diabetes',
    kind: 'mito',
    statement: 'Quem tem hipertensão arterial ou diabetes nunca pode doar nenhum órgão ou tecido.',
    explanation:
      'A avaliação é feita órgão por órgão no momento da doação. Mesmo quando hipertensão ou diabetes afetam os rins, córneas, fígado ou pulmões podem estar saudáveis para transplante.',
  },
]

export const MYTHS_COPY = {
  mito: 'Mito',
  verdade: 'Verdade',
  statementLabel: 'Afirmação',
  correct: 'Você acertou!',
  wrong: 'Não é bem assim',
  revealed: 'Revelado',
  revealAll: 'Revelar todos',
  score: (hits: number, total: number) => `Você acertou ${hits} de ${total}`,
}
