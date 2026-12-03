import type { Bloco, Link } from './types'

export const comoSerDoador = {
  eyebrow: 'No Brasil',
  titulo: 'Como funciona no Brasil e como ser doador',
  intro:
    'O Brasil tem um dos maiores sistemas públicos de transplante do mundo. Pelo SUS, o processo é gratuito e segue regras claras.',

  comoFuncionaTitulo: 'Como funciona',
  blocos: [
    {
      id: 'snt-sus',
      titulo: 'Público e gratuito',
      texto:
        'O Sistema Nacional de Transplantes (SNT), do SUS, coordena a doação e a distribuição dos órgãos no país. Exames, cirurgia e remédios depois do transplante são pagos pelo SUS.',
    },
    {
      id: 'fila-unica',
      titulo: 'Fila única',
      texto:
        'Quem recebe é definido pela lista única do Sistema Nacional de Transplantes, pelo SUS. Contam a compatibilidade, a gravidade e o tempo de espera. Ninguém compra nem escolhe lugar na fila. Os critérios são técnicos e podem ser auditados.',
    },
    {
      id: 'quem-autoriza',
      titulo: 'Quem autoriza',
      texto:
        'Depois da morte, a doação só acontece com autorização da família: cônjuge, companheiro(a) ou parente maior de idade até o 2º grau (pais, filhos, irmãos, avós ou netos), com 2 testemunhas. Desde 2001, anotações no RG ou na CNH não valem mais. (Lei 9.434/1997, art. 4º, com a redação da Lei 10.211/2001; Decreto 9.175/2017, art. 20)',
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
  ] satisfies Bloco[],

  passosTitulo: 'Como ser doador',
  passos: [
    {
      id: 'decida',
      titulo: 'Decida com calma',
      texto: 'Informe-se e pense no que faz sentido para você. Não doar também é uma escolha legítima.',
    },
    {
      id: 'conte',
      titulo: 'Conte à sua família',
      texto: 'É a família que autoriza a doação. Quando ela sabe o que você quer, a decisão fica mais leve.',
      link: { rotulo: 'Montar minha mensagem', href: '#familia' },
    },
    {
      id: 'registre',
      titulo: 'Se quiser, registre sua vontade',
      texto: 'A AEDO registra sua vontade em cartório, de graça. O termo abaixo é um modelo para imprimir e mostrar à família.',
    },
  ] satisfies (Bloco & { link?: Link })[],

  aedo: {
    titulo: 'AEDO: registre sua vontade',
    subtitulo: 'Autorização Eletrônica de Doação de Órgãos',
    itens: [
      'É gratuita.',
      'Feita em aedo.org.br ou no aplicativo e-Notariado, numa videochamada com um tabelião.',
      'Pode ser desfeita a qualquer momento.',
      'Não substitui a família: ela continua sendo ouvida. Por isso, a conversa ainda é essencial.',
    ],
    norma: 'Provimento CNJ nº 164/2024',
    link: { rotulo: 'Conhecer a AEDO', href: 'https://www.aedo.org.br' },
    linkAviso: '(site externo, abre em nova janela)',
  },
}
