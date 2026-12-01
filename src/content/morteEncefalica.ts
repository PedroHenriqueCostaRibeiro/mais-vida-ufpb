export type EstadoComparado = {
  id: 'morte-encefalica' | 'coma' | 'estado-vegetativo'
  nome: string
  resumo: string
  respostas: Record<CriterioId, { curta: string; texto: string }>
}

export type CriterioId = 'funciona' | 'respira' | 'recupera' | 'morte'

export const morteEncefalica = {
  eyebrow: 'Entenda',
  titulo: 'O que é morte encefálica',
  intro:
    'É a parada completa e irreversível de todas as funções do encéfalo (o cérebro mais o tronco encefálico, que controla a respiração). Médica e legalmente, morte encefálica é a morte da pessoa.',

  pontos: [
    'O encéfalo não volta a funcionar. Não existe tratamento que reverta a morte encefálica.',
    'O diagnóstico segue regras nacionais, com exames repetidos por médicos diferentes.',
    'Ela é diferente do coma e do estado vegetativo — nesses casos, a pessoa está viva.',
  ],

  comparador: {
    titulo: 'Compare três situações diferentes',
    rotuloAbas: 'Escolha uma situação para comparar',
    criterios: [
      { id: 'funciona', pergunta: 'O encéfalo funciona?' },
      { id: 'respira', pergunta: 'Respira sozinho?' },
      { id: 'recupera', pergunta: 'Pode se recuperar?' },
      { id: 'morte', pergunta: 'É morte?' },
    ] satisfies { id: CriterioId; pergunta: string }[],
    estados: [
      {
        id: 'morte-encefalica',
        nome: 'Morte encefálica',
        resumo: 'Todas as funções do encéfalo pararam de forma definitiva. A pessoa morreu.',
        respostas: {
          funciona: { curta: 'Não', texto: 'Nenhuma função do cérebro nem do tronco encefálico.' },
          respira: { curta: 'Não', texto: 'Só há movimento de ar por causa do aparelho.' },
          recupera: { curta: 'Não', texto: 'É irreversível. Não há tratamento que traga o encéfalo de volta.' },
          morte: { curta: 'Sim', texto: 'É a morte, do ponto de vista médico e legal.' },
        },
      },
      {
        id: 'coma',
        nome: 'Coma',
        resumo: 'A pessoa está viva, mas inconsciente. O encéfalo ainda funciona, de forma reduzida.',
        respostas: {
          funciona: { curta: 'Sim, em parte', texto: 'Há atividade, mas muito diminuída.' },
          respira: { curta: 'Às vezes', texto: 'Depende da causa e da gravidade. Pode precisar de aparelho.' },
          recupera: { curta: 'Pode', texto: 'Muitas pessoas acordam. Depende da causa e do tratamento.' },
          morte: { curta: 'Não', texto: 'A pessoa está viva.' },
        },
      },
      {
        id: 'estado-vegetativo',
        nome: 'Estado vegetativo',
        resumo: 'A pessoa está viva. Pode abrir os olhos e dormir e acordar, mas sem sinais de consciência.',
        respostas: {
          funciona: { curta: 'Em parte', texto: 'O tronco encefálico funciona; a consciência, não.' },
          respira: { curta: 'Sim', texto: 'Em geral, respira sem aparelho.' },
          recupera: { curta: 'Às vezes', texto: 'Em alguns casos há melhora. Depende da causa e do tempo.' },
          morte: { curta: 'Não', texto: 'A pessoa está viva.' },
        },
      },
    ] satisfies EstadoComparado[],
  },

  coracao: {
    titulo: 'Por que o coração ainda bate?',
    texto:
      'O coração tem um “marcapasso” próprio. Com aparelhos que mantêm o oxigênio e a pressão, ele pode continuar batendo por um tempo. Mas o encéfalo parou de forma irreversível: a pessoa já morreu. Sem os aparelhos, o coração também para.',
  },
}
