import type { PerguntaQuiz } from './types'

export const quiz = {
  eyebrow: 'Quiz',
  titulo: 'Teste seu conhecimento',
  intro: '8 perguntas rápidas. Sem pressão: ao final, você vê o que acertou e por quê.',

  progresso: '{atual} de {total}',
  proxima: 'Próxima',
  verResultado: 'Ver resultado',
  acertou: 'Resposta certa!',
  errou: 'Não foi dessa vez.',
  placar: 'Você acertou {acertos} de {total}',
  refazer: 'Refazer',
  ctaFamilia: { rotulo: 'Converse com sua família', href: '#familia' },

  // Faixas de resultado usadas por faixaResultado (src/lib/quiz.ts).
  faixas: {
    alta: {
      titulo: 'Mandou bem!',
      texto: 'Você já sabe muito sobre o tema. Que tal levar essa conversa para a sua família?',
    },
    media: {
      titulo: 'Quase lá!',
      texto: 'Você já tem uma boa base. Reveja as explicações e as seções do site para tirar as últimas dúvidas.',
    },
    baixa: {
      titulo: 'Bora revisar?',
      texto: 'Tudo bem: o tema é cheio de mitos. Percorra as seções do site e tente de novo.',
    },
  },

  perguntas: [
    {
      id: 'coma',
      enunciado: 'Morte encefálica é o mesmo que coma?',
      opcoes: ['Sim, são a mesma coisa', 'Não: no coma a pessoa está viva', 'Depende do hospital'],
      correta: 1,
      explicacao:
        'No coma, a pessoa está viva e pode se recuperar. Na morte encefálica, o encéfalo parou de forma irreversível: é a morte.',
    },
    {
      id: 'quem-autoriza',
      enunciado: 'No Brasil, quem autoriza a doação de órgãos depois da morte?',
      opcoes: ['A família', 'O que está escrito no RG', 'O médico do hospital'],
      correta: 0,
      explicacao:
        'A autorização é do cônjuge, companheiro(a) ou parente maior de idade até o 2º grau, com 2 testemunhas. Por isso conversar antes é tão importante.',
    },
    {
      id: 'exames',
      enunciado: 'Quantos exames clínicos são feitos para diagnosticar a morte encefálica?',
      opcoes: ['Um só', 'Nenhum: basta um exame de imagem', 'Dois, por médicos diferentes'],
      correta: 2,
      explicacao:
        'São dois exames clínicos, feitos por médicos diferentes e capacitados, além do teste de apneia e de um exame complementar.',
    },
    {
      id: 'equipe',
      enunciado: 'A equipe de transplante participa do diagnóstico?',
      opcoes: ['Sim, sempre', 'Não, nunca', 'Só se a família pedir'],
      correta: 1,
      explicacao:
        'Os médicos que fazem o diagnóstico não podem ser da equipe de transplante. Isso protege o paciente e a família.',
    },
    {
      id: 'custo',
      enunciado: 'A família paga alguma coisa pela doação?',
      opcoes: ['Não, nada', 'Sim, a cirurgia', 'Só o transporte do corpo'],
      correta: 0,
      explicacao: 'A família não paga nada. E também não recebe pagamento: doar é um gesto voluntário e gratuito.',
    },
    {
      id: 'um-rim',
      enunciado: 'Uma pessoa pode viver bem com um rim só?',
      opcoes: ['Não', 'Só por poucos anos', 'Sim, com acompanhamento médico'],
      correta: 2,
      explicacao:
        'Sim. Quem doa um rim em vida passa por avaliação completa antes e mantém acompanhamento médico depois.',
    },
    {
      id: 'corpo',
      enunciado: 'Depois da doação, o que acontece com o corpo?',
      opcoes: ['Fica deformado', 'É recomposto e o velório é normal', 'Não pode ser velado'],
      correta: 1,
      explicacao: 'A retirada é uma cirurgia feita com cuidado. O corpo é recomposto e o velório acontece normalmente.',
    },
    {
      id: 'aedo',
      enunciado: 'O que é a AEDO?',
      opcoes: [
        'Uma autorização eletrônica e gratuita que registra sua vontade',
        'Um cadastro que dispensa a família',
        'Uma taxa para entrar na fila',
      ],
      correta: 0,
      explicacao:
        'A AEDO registra sua vontade de forma gratuita e pode ser desfeita a qualquer momento. Ela não substitui a família, que continua sendo ouvida.',
    },
  ] satisfies PerguntaQuiz[],
}
