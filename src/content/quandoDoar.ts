import type { Bloco, Link } from './types'

export const quandoDoar = {
  eyebrow: 'Entenda',
  titulo: 'Quando um órgão pode ser doado?',
  intro:
    'Em duas situações: em vida, quando uma pessoa saudável decide doar, ou depois que a morte é confirmada por médicos, seguindo regras nacionais.',

  garantia: {
    titulo: 'Na doação após a morte, os órgãos só são retirados depois que a morte é confirmada',
    texto:
      'Na doação depois da morte, a lei exige que a morte seja confirmada antes (Lei 9.434/1997, art. 3º). Os médicos que fazem o diagnóstico não fazem parte da equipe de transplante. A família é informada em cada etapa e pode chamar um médico de sua confiança.',
    link: { rotulo: 'Veja como a morte é confirmada', href: '#diagnostico' } satisfies Link,
  },

  situacoes: [
    {
      id: 'em-vida',
      titulo: 'Em vida',
      texto:
        'Uma pessoa viva e saudável pode doar um rim, parte do fígado, parte do pulmão ou medula óssea. A doação pode ser para cônjuge, companheiro(a) ou parentes até o 4º grau. Para outras pessoas, só com autorização judicial (a medula óssea é exceção). Antes, o doador passa por uma avaliação médica completa.',
    },
    {
      id: 'apos-morte-encefalica',
      titulo: 'Depois da morte encefálica',
      texto:
        'Quando todo o encéfalo para de forma definitiva, a pessoa morreu, mesmo que o coração ainda bata com a ajuda de aparelhos. É nessa situação que órgãos como rins, fígado e coração podem ser doados.',
    },
    {
      id: 'apos-parada-cardiaca',
      titulo: 'Depois que o coração para',
      texto: 'Quando a morte acontece pela parada do coração, alguns tecidos, como as córneas, ainda podem ser doados.',
    },
  ] satisfies Bloco[],
}
