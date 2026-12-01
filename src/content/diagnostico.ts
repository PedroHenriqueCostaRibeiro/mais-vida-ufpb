import type { Etapa } from './types'

export const diagnostico = {
  eyebrow: 'Passo a passo',
  titulo: 'Como é feito o diagnóstico',
  intro:
    'O diagnóstico de morte encefálica segue a Resolução CFM nº 2.173/2017 e é igual em todo o país. Ele é feito sempre que há suspeita — com ou sem doação.',

  etapas: [
    {
      id: 'pre-requisitos',
      titulo: 'Pré-requisitos',
      resumo: 'Antes de tudo, a equipe confirma que o quadro é claro e que nada pode confundir os exames.',
      detalhes: [
        'A causa da lesão é conhecida e irreversível (por exemplo, um trauma grave na cabeça ou um AVC extenso).',
        'Não há fatores que confundam o exame, como efeito de remédios sedativos.',
        'Temperatura do corpo acima de 35 °C.',
        'Oxigenação do sangue (saturação) acima de 94%.',
        'Pressão arterial adequada.',
      ],
    },
    {
      id: 'observacao',
      titulo: 'Tempo de observação',
      resumo: 'A pessoa fica em tratamento e observação no hospital antes de começarem os exames.',
      detalhes: [
        'No mínimo 6 horas de tratamento e observação.',
        'No mínimo 24 horas quando a causa foi uma parada cardíaca ou falta de oxigênio no cérebro (encefalopatia hipóxico-isquêmica).',
      ],
    },
    {
      id: 'exames-clinicos',
      titulo: 'Dois exames clínicos',
      resumo: 'Dois médicos diferentes examinam a pessoa, em momentos diferentes.',
      detalhes: [
        'Os médicos são capacitados para esse diagnóstico, e nenhum deles faz parte da equipe de transplante.',
        'Eles confirmam que não há nenhuma resposta a estímulos e nenhum reflexo do tronco encefálico.',
        'Em quem tem mais de 2 anos, o intervalo mínimo entre os dois exames é de 1 hora. Em bebês, o intervalo é maior (12 a 24 horas, conforme a idade).',
      ],
    },
    {
      id: 'apneia',
      titulo: 'Teste de apneia',
      resumo: 'Verifica se o corpo tenta respirar sozinho. É feito uma vez.',
      detalhes: [
        'O aparelho de respirar é pausado por alguns minutos, com oxigênio garantido.',
        'Se não houver nenhum movimento de respiração, o teste mostra que o tronco encefálico não funciona.',
      ],
    },
    {
      id: 'exame-complementar',
      titulo: 'Exame complementar',
      resumo: 'Um exame mostra que não há circulação de sangue ou atividade elétrica no encéfalo.',
      detalhes: [
        'Pode ser angiografia cerebral, eletroencefalograma (EEG), Doppler transcraniano ou cintilografia.',
        'A escolha depende do caso e do que o hospital tem disponível.',
      ],
    },
  ] satisfies Etapa[],

  destaqueFamilia: {
    titulo: 'A família acompanha cada etapa',
    texto:
      'A família é informada em cada etapa e pode pedir que um médico de sua confiança acompanhe o diagnóstico. A doação só é conversada depois que o diagnóstico termina e é comunicado à família.',
  },

  rotuloEtapa: 'Etapa',
}
