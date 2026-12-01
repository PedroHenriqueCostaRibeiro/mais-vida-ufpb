import type { PerguntaFaq } from './types'

export const faq = {
  eyebrow: 'Dúvidas frequentes',
  titulo: 'Perguntas e respostas',
  intro: 'Busque pela sua dúvida. Você pode digitar sem acentos.',
  rotuloBusca: 'Buscar nas perguntas',
  placeholderBusca: 'Ex.: fila, remédio, velório',
  limpar: 'Limpar busca',
  nenhum: 'Nenhuma pergunta encontrada',
  nenhumDica: 'Tente outra palavra ou fale com a Central de Transplantes.',
  resultados: '{n} de {total} perguntas',

  itens: [
    {
      id: 'como-ser-doador',
      pergunta: 'Como faço para ser doador(a) de órgãos?',
      resposta:
        'Converse com sua família e conte a sua vontade: é ela que autoriza a doação. Se quiser, registre também a AEDO, que é gratuita. Não é preciso escrever nada no RG.',
      tags: ['órgão', 'doador', 'AEDO', 'família', 'cadastro'],
    },
    {
      id: 'velorio',
      pergunta: 'A doação atrasa o velório?',
      resposta:
        'A retirada dos órgãos leva algumas horas. A equipe se organiza para entregar o corpo à família o quanto antes, e o velório acontece normalmente.',
      tags: ['órgão', 'corpo', 'enterro', 'velório'],
    },
    {
      id: 'tempo-fila',
      pergunta: 'Quanto tempo se espera na fila por um rim?',
      resposta:
        'Varia muito: depende do tipo sanguíneo, da compatibilidade, da gravidade e da região. Pode levar meses ou anos. A fila é organizada pela Central Estadual de Transplantes.',
      tags: ['rim', 'fila', 'espera', 'transplante'],
    },
    {
      id: 'duracao-rim',
      pergunta: 'Quanto tempo dura um rim transplantado?',
      resposta:
        'Varia de pessoa para pessoa. Muitos funcionam por mais de 10 anos, e o rim de doador vivo costuma durar mais. Tomar os remédios e ir às consultas faz diferença.',
      tags: ['rim', 'transplante', 'duração'],
    },
    {
      id: 'rins-antigos',
      pergunta: 'O que acontece com os rins antigos?',
      resposta:
        'Na maioria dos casos, eles ficam no corpo. O rim novo é colocado na parte de baixo da barriga. Os antigos só são retirados em situações específicas.',
      tags: ['rim', 'cirurgia', 'transplante'],
    },
    {
      id: 'remedios',
      pergunta: 'Depois do transplante, vou tomar remédios para sempre?',
      resposta:
        'Sim. Os imunossupressores evitam que o corpo rejeite o órgão novo e são usados enquanto ele funcionar. O SUS fornece esses remédios.',
      tags: ['remédio', 'órgão', 'rejeição', 'imunossupressor'],
    },
    {
      id: 'sus',
      pergunta: 'O transplante é feito pelo SUS?',
      resposta:
        'Sim. O Brasil tem um dos maiores sistemas públicos de transplantes do mundo. A maior parte dos transplantes é feita pelo SUS, incluindo o acompanhamento e os remédios depois.',
      tags: ['SUS', 'custo', 'órgão', 'transplante'],
    },
    {
      id: 'doar-em-vida',
      pergunta: 'Quem pode doar um rim em vida?',
      resposta:
        'Uma pessoa adulta e saudável, depois de uma avaliação médica completa. A doação pode ser para cônjuge, companheiro(a) ou parentes até o 4º grau; para outras pessoas, só com autorização judicial.',
      tags: ['rim', 'doador vivo', 'parente', 'órgão'],
    },
  ] satisfies PerguntaFaq[],
}
