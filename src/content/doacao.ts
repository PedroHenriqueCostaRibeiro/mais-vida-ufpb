import type { Bloco } from './types'

export const doacao = {
  eyebrow: 'Como funciona',
  titulo: 'Doação de órgãos',
  intro:
    'Depois da morte encefálica, órgãos e tecidos de uma pessoa podem ajudar outras a viver mais e melhor. Veja como o processo protege todos os envolvidos.',

  blocos: [
    {
      id: 'quem-autoriza',
      titulo: 'Quem autoriza',
      texto:
        'Depois da morte, a doação só acontece com autorização da família: cônjuge, companheiro(a) ou parente maior de idade até o 2º grau (pais, filhos, irmãos, avós ou netos), com 2 testemunhas. (Lei 9.434/1997, art. 4º; Decreto 9.175/2017, art. 20)',
    },
    {
      id: 'fila-unica',
      titulo: 'Fila única',
      texto:
        'Quem recebe é definido pela lista única do Sistema Nacional de Transplantes, pelo SUS. Contam a compatibilidade, a gravidade e o tempo de espera. Ninguém compra nem escolhe lugar na fila.',
    },
    {
      id: 'sigilo',
      titulo: 'Sigilo',
      texto: 'A família doadora e as pessoas que recebem os órgãos não conhecem a identidade umas das outras.',
    },
    {
      id: 'cuidado-corpo',
      titulo: 'Cuidado com o corpo',
      texto:
        'A retirada é uma cirurgia feita com todo o cuidado. O corpo é recomposto e entregue à família, e o velório acontece normalmente.',
    },
    {
      id: 'sem-custo',
      titulo: 'Sem custo',
      texto: 'A família não paga nada pela doação. Também não recebe pagamento: doar é um gesto voluntário e gratuito.',
    },
    {
      id: 'doacao-em-vida',
      titulo: 'Doação em vida',
      texto:
        'Uma pessoa viva e saudável pode doar um rim, parte do fígado, parte do pulmão ou medula óssea. A doação pode ser para cônjuge, companheiro(a) ou parentes até o 4º grau. Para outras pessoas, só com autorização judicial (a medula óssea é exceção). Antes, o doador passa por uma avaliação médica completa.',
    },
  ] satisfies Bloco[],
}
