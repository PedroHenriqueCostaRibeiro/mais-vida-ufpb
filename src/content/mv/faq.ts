import { KIDNEY_QUEUE_PHRASE, STATS } from './stats'
import type { FaqItem, SectionCopy } from './types'

export const FAQ_SECTION: SectionCopy = {
  eyebrow: 'Perguntas frequentes',
  title: 'Tira-Dúvidas Interativo',
  intro: 'Pesquise uma dúvida específica ou clique nas perguntas abaixo para ler e ouvir as respostas.',
}

export const FAQ_SEARCH_PLACEHOLDER = 'Digite uma palavra-chave (ex: velório, rim, hipertensão, religião, cartório)...'

export const FAQ: FaqItem[] = [
  {
    id: 'registro-cartorio-rg',
    category: 'doacao',
    question: 'Preciso registrar em cartório ou no RG que desejo ser doador de órgãos?',
    answer:
      'Não. Pela Lei nº 10.211/2001, documentos antigos ou registros em cartório não têm validade legal para autorizar a doação no Brasil. Quem autoriza é exclusivamente a família (cônjuge ou parente até 2º grau) após o diagnóstico de morte encefálica.',
  },
  {
    id: 'rim-mais-necessario',
    category: 'doacao',
    question: 'Por que o rim é o órgão mais necessário na fila de transplantes?',
    answer: `Porque doenças muito frequentes, como hipertensão arterial e diabetes, podem evoluir para Doença Renal Crônica avançada. Ao fim de ${STATS.waitingListKidney2025.year}, ${KIDNEY_QUEUE_PHRASE} aguardavam um rim para sair da hemodiálise e recuperar sua qualidade de vida.`,
  },
  {
    id: 'despesas-hospitalares',
    category: 'doacao',
    question: 'A família paga alguma despesa hospitalar pela captação ou transplante?',
    answer:
      'Zero. Todo o processo de diagnóstico de morte encefálica, captação dos órgãos, cirurgia de transplante e fornecimento contínuo de medicamentos imunossupressores é gratuito pelo Sistema Único de Saúde (SUS).',
  },
  {
    id: 'corpo-do-doador',
    category: 'doacao',
    question: 'Como fica o corpo do doador após a cirurgia de retirada dos órgãos?',
    answer:
      'A cirurgia ocorre em centro cirúrgico respeitando rigorosamente a dignidade do doador. Todas as incisões são fechadas com técnica cirúrgica adequada e o corpo é entregue recomposto à família para o velório normal.',
  },
  {
    id: 'vontade-desconhecida',
    category: 'doacao',
    question: 'O que acontece se a família não souber qual era a vontade do paciente?',
    answer:
      'Na dúvida ou no impacto do luto, muitas famílias acabam dizendo "não" por insegurança. Quando o paciente já conversou em vida sobre esse desejo, a família se sente segura e acolhida para respeitar sua vontade.',
  },
  {
    id: 'por-que-transplantar',
    category: 'transplante-renal',
    question: 'Por que fazer um transplante de rim?',
    answer:
      'Para quem tem doença renal crônica avançada e é elegível, o transplante é a forma preferencial de terapia renal substitutiva: em geral oferece mais autonomia, mais qualidade de vida e maior sobrevida do que permanecer em diálise.',
  },
  {
    id: 'viver-com-um-rim',
    category: 'transplante-renal',
    question: 'Dá para viver bem com um rim só?',
    answer:
      'Sim. Um único rim saudável filtra o sangue de forma adequada. Por isso o receptor recebe apenas um rim e o doador vivo, depois de uma avaliação criteriosa, segue com vida normal e acompanhamento médico periódico.',
  },
  {
    id: 'quem-pode-doar-em-vida',
    category: 'transplante-renal',
    question: 'Quem pode ser doador vivo de rim no Brasil?',
    answer:
      'Pela Lei nº 9.434/1997, uma pessoa juridicamente capaz pode doar para cônjuge ou parentes consanguíneos até o 4º grau; para outras pessoas é necessária autorização judicial. Sempre há avaliação médica, psicológica e de compatibilidade, e a doação é sempre gratuita.',
  },
  {
    id: 'exames-antes-do-transplante',
    category: 'transplante-renal',
    question: 'Quais exames são feitos antes do transplante?',
    answer:
      'Tipagem sanguínea (ABO), tipagem HLA e prova cruzada (crossmatch), além de exames para infecções (como HIV e hepatites B e C), exames de imagem e avaliação cardiológica, conforme o protocolo da equipe.',
  },
  {
    id: 'duracao-cirurgia-internacao',
    category: 'transplante-renal',
    question: 'Quanto tempo duram a cirurgia e a internação?',
    // REVISAR: validar os valores (3 a 4 h; dias a pouco mais de uma semana) com a equipe.
    answer:
      'A cirurgia costuma durar algumas horas (em geral de 3 a 4 h). A internação costuma ir de alguns dias a pouco mais de uma semana, conforme o caso e o serviço.',
  },
  {
    id: 'dialise-depois-do-transplante',
    category: 'transplante-renal',
    question: 'Depois do transplante ainda é preciso fazer diálise?',
    answer:
      'Na maioria dos casos, não. Às vezes o rim novo demora alguns dias para funcionar bem e a diálise é mantida por um tempo.',
  },
  {
    id: 'rejeicao',
    category: 'transplante-renal',
    question: 'O que é rejeição e como prevenir?',
    answer:
      'Rejeição é quando o sistema imunológico reconhece o rim novo como estranho e o ataca. A principal prevenção é tomar os imunossupressores (fornecidos pelo SUS) todos os dias, nos horários certos, ir às consultas e exames e procurar a equipe ao primeiro sinal de alteração.',
  },
  {
    id: 'acompanhamento-para-sempre',
    category: 'transplante-renal',
    question: 'O acompanhamento é para sempre?',
    answer:
      'Sim. Quem recebe um rim faz acompanhamento por toda a vida, com consultas, exames de sangue e ajustes de medicação. Alimentação com pouco sal, atividade física orientada, controle da pressão e da glicemia e cuidado com infecções ajudam a proteger o rim novo.',
  },
  {
    id: 'limite-de-idade',
    category: 'transplante-renal',
    question: 'Existe limite de idade?',
    answer:
      'Não há uma idade máxima fixa: a indicação depende da avaliação global de saúde feita pela equipe de transplante.',
  },
  {
    id: 'riscos-doador-vivo',
    category: 'transplante-renal',
    question: 'Doar um rim em vida é arriscado?',
    answer:
      'É considerado seguro quando o doador passa por avaliação completa, mas, como toda cirurgia, tem riscos (sangramento, infecção, complicações da anestesia). O doador mantém acompanhamento médico depois da doação.',
  },
]

export const FAQ_COPY = {
  searchLabel: 'Buscar dúvida',
  categoryGroup: 'Categoria das dúvidas',
  categories: { todas: 'Todas', doacao: 'Doação de órgãos', 'transplante-renal': 'Transplante renal' },
  empty: (q: string) => `Nenhuma pergunta encontrada para “${q}”. Tente outra palavra.`,
  count: (n: number) => (n === 1 ? '1 pergunta encontrada' : `${n} perguntas encontradas`),
}
