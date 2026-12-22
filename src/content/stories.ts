import type { CartaGratidao, Fonte, SectionCopy, Story } from './types'

// Relatos e cartas reais (pedido do Pedro, 22/12/2026): no lugar das histórias fictícias.
// Regras: fatos conferidos na página de origem em 22/12/2026; o antes e o depois são resumos da
// equipe, na terceira pessoa (nenhuma fala atribuída à pessoa); nome como a fonte publicou; idade na
// data da matéria; veículo, data e link para a matéria completa; nada de fotos copiadas.
// Cuidado com dados de saúde (LGPD): ninguém que era menor de idade na matéria, e nenhum detalhe
// que ajude a identificar um doador falecido (o sigilo entre família doadora e receptor).
// Nas cartas, trecho literal com menos de 15 palavras.

const A_UNIAO_TRANSPLANTADOS: Fonte = {
  veiculo: 'A União',
  data: '05/2022',
  url: 'https://auniao.pb.gov.br/noticias/caderno_paraiba/transplantados-apos-receberem-novos-orgaos-pacientes-relatam-a-mudanca-de-vida-e-a-gratidao-a-familia-do-doador',
}

const DIARIO_CARTAS: Fonte = {
  veiculo: 'Diário do Nordeste',
  data: '12/2019',
  url: 'https://diariodonordeste.verdesmares.com.br/metro/afeto-amor-e-gratidao-compoem-o-especial-cartas-de-presente-1.2191469',
}

export const STORIES_SECTION: SectionCopy = {
  eyebrow: 'Humanização & esperança',
  title: 'Relatos — Vidas que Continuam',
  intro:
    'Histórias reais de pessoas que saíram da fila de espera e da hemodiálise graças ao gesto de famílias doadoras e de doadores vivos.',
}

export const LETTERS_SECTION: SectionCopy = {
  title: 'Cartas de Gratidão às Famílias Doadoras',
  intro:
    'Trechos de cartas que transplantados escreveram ao doador e à família dele, publicadas pelo Diário do Nordeste na série “Cartas de Presente”.',
}

export const STORIES: Story[] = [
  {
    id: 'alex-carneiro',
    name: 'Alex Carneiro',
    ageLabel: '41 anos em 2015',
    city: 'Paraíba',
    organ: 'rim',
    before: 'Passou oito anos fazendo hemodiálise antes de receber um rim novo, em 2009.',
    after:
      'Seis anos depois do transplante, fazia um curso técnico de Edificações, trabalhava e viajava. Segue as orientações médicas, e os exames de rotina mostram boa saúde.',
    fonte: {
      veiculo: 'Jornal da Paraíba',
      data: '02/2015',
      url: 'https://jornaldaparaiba.com.br/cotidiano/vidaurbana/pacientes-transplantados-mostram-que-e-possivel-ter-vida-normal',
    },
  },
  {
    id: 'rafael-pereira',
    name: 'Rafael Pereira de Souza',
    ageLabel: '42 anos em 2026',
    city: 'Fortaleza - CE',
    organ: 'rim',
    livingDonor: true,
    before:
      'Descobriu a doença renal aos 28 anos, já avançada. Foram 14 anos de hemodiálise e cerca de oito na fila. Saiu do Maranhão para se tratar em Fortaleza e passou anos sem conseguir trabalhar.',
    after:
      'Em janeiro de 2026, recebeu um rim da filha mais velha, Eduarda, de 21 anos. Os dois se recuperaram sem complicações, e ele deixou a hemodiálise.',
    fonte: {
      veiculo: 'Diário do Nordeste',
      data: '09/2026',
      url: 'https://diariodonordeste.verdesmares.com.br/ceara/filha-espera-atingir-a-maioridade-doa-rim-e-salva-pai-no-ce-apos-14-anos-de-hemodialise-1.3784693',
    },
  },
  {
    id: 'ramon-fernandes',
    name: 'Ramon Fernandes',
    city: 'João Pessoa - PB',
    organ: 'coracao',
    before:
      'Por mais de quatro anos teve cansaço, pernas inchadas e dificuldade para dormir deitado: só conseguia dormir sentado numa cadeira. Com o coração aumentado, ficou um ano e meio internado à espera.',
    after:
      'Em março de 2024, recebeu o coração de um doador de Campina Grande. Para ele e para a família, o transplante significou esperança.',
    fonte: {
      veiculo: 'A União',
      data: '09/2024',
      url: 'https://auniao.pb.gov.br/noticias/caderno_paraiba/ato-salva-vidas-e-permite-recomecos',
    },
  },
  {
    id: 'antonio-severino',
    name: 'Antônio Severino da Silva',
    ageLabel: '54 anos em 2026',
    city: 'Maranhão',
    organ: 'figado',
    livingDonor: true,
    before:
      'Tinha cirrose sem causa conhecida: o fígado perdia a função aos poucos e causava dores fortes e limitações.',
    after:
      'Em janeiro de 2026, a irmã, Rosângela, doou parte do próprio fígado no HU-UFMA, no primeiro transplante desse tipo entre adultos no Nordeste. Os dois se recuperavam bem, segundo o hospital.',
    fonte: {
      veiculo: 'Universidade Federal do Maranhão',
      data: '01/2026',
      url: 'https://portalpadrao.ufma.br/site/noticias/hu-ufma-realiza-primeiro-transplante-de-figado-intervivos-entre-adultos-no-nordeste',
    },
  },
  {
    id: 'marcelo-fontes',
    name: 'Marcelo Fontes Higino Júnior',
    ageLabel: '25 anos em 2022',
    city: 'João Pessoa - PB',
    organ: 'cornea',
    before:
      'Com ceratocone, enxergava menos de 30% com o olho esquerdo. Tropeçava, não podia dirigir e tinha dificuldade até para fazer a barba. Esperou cerca de dois anos e meio na fila.',
    after:
      'Recebeu a córnea pelo SUS em 2021. Depois de meses de recuperação, passou a enxergar muito melhor e diz sentir gratidão pela família que doou.',
    fonte: A_UNIAO_TRANSPLANTADOS,
  },
  {
    id: 'maria-lopes',
    name: 'Maria Lopes de Sousa',
    ageLabel: '40 anos em 2021',
    city: 'Itaporanga - PB',
    organ: 'cornea',
    before:
      'Uma membrana com vasos sanguíneos cobria as córneas dos dois olhos e a impedia de enxergar. Antes do transplante, fez uma cirurgia de preparo com células-tronco da conjuntiva doadas pelo filho, Emanuel, de 19 anos.',
    after:
      'Em junho de 2021, recebeu córneas de um doador falecido, em Campina Grande. Na consulta de retorno, já contava que estava enxergando.',
    fonte: {
      veiculo: 'A União',
      data: '06/2021',
      url: 'https://auniao.pb.gov.br/noticias/caderno_paraiba/gesto-de-amor-filho-se-torna-doador-e-ajuda-mae-a-voltar-a-enxergar',
    },
  },
]

export const GRATITUDE_LETTERS: CartaGratidao[] = [
  {
    id: 'nielsen-de-alencar',
    trecho: 'Um gesto de tamanha nobreza que com palavras não tenho como agradecer.',
    autor: 'Nielsen de Alencar, 40 anos',
    contexto: 'aposentado do Ceará, transplantado após 15 anos de hemodiálise, à família do doador',
    fonte: DIARIO_CARTAS,
  },
  {
    id: 'fabieldo-torres',
    trecho: 'Tenho a obrigação de cuidar bem dele, de ser feliz a cada dia',
    autor: 'Fabieldo Tôrres, 39 anos',
    contexto: 'profissional de educação física, transplantado de coração, ao doador e à família',
    fonte: DIARIO_CARTAS,
  },
]

export const STORIES_COPY = {
  filterLabel: 'Filtrar por órgão',
  allLabel: 'Todos',
  organLabels: { rim: 'Rim', coracao: 'Coração', figado: 'Fígado', cornea: 'Córnea' },
  livingDonorSuffix: 'doador vivo',
  beforeTitle: 'Como era na fila',
  afterTitle: 'O que o transplante devolveu',
  shownCount: (n: number) => `Mostrando ${n} ${n === 1 ? 'relato' : 'relatos'}`,
  lettersReality:
    'A lei preserva o sigilo entre família doadora e receptor. Quem quiser agradecer pode mandar uma carta anônima pela Central Estadual de Transplantes.',
} as const
