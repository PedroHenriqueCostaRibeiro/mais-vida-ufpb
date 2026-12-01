import type { Bloco } from './types'

export type ItemDoavel = {
  id: 'rins' | 'figado' | 'coracao' | 'pulmoes' | 'pancreas' | 'intestino' | 'corneas' | 'pele' | 'ossos' | 'valvas'
  nome: string
  descricao: string
}

export const doacao = {
  eyebrow: 'Como funciona',
  titulo: 'Doação de órgãos',
  intro:
    'Depois da morte encefálica, órgãos e tecidos de uma pessoa podem ajudar outras a viver mais e melhor. Veja o que pode ser doado e como o processo protege todos os envolvidos.',

  orgaosTitulo: 'Órgãos',
  orgaos: [
    { id: 'rins', nome: 'Rins', descricao: 'Tiram a pessoa da diálise.' },
    { id: 'figado', nome: 'Fígado', descricao: 'Pode ser dividido entre duas pessoas.' },
    { id: 'coracao', nome: 'Coração', descricao: 'Para quem tem insuficiência grave.' },
    { id: 'pulmoes', nome: 'Pulmões', descricao: 'Para doenças pulmonares graves.' },
    { id: 'pancreas', nome: 'Pâncreas', descricao: 'Em geral, junto com o rim.' },
    { id: 'intestino', nome: 'Intestino', descricao: 'Mais raro, em casos específicos.' },
  ] satisfies ItemDoavel[],

  tecidosTitulo: 'Tecidos',
  tecidos: [
    { id: 'corneas', nome: 'Córneas', descricao: 'Devolvem a visão.' },
    { id: 'pele', nome: 'Pele', descricao: 'Ajuda no tratamento de grandes queimaduras.' },
    { id: 'ossos', nome: 'Ossos', descricao: 'Usados em cirurgias de reconstrução.' },
    { id: 'valvas', nome: 'Valvas cardíacas', descricao: 'Substituem valvas do coração doentes.' },
  ] satisfies ItemDoavel[],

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
