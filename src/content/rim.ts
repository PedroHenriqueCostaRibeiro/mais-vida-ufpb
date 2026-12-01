import { fontes } from './fontes'
import type { Bloco, Numero } from './types'

export type LinhaComparativo = { id: string; aspecto: string; dialise: string; transplante: string }

export const rim = {
  eyebrow: 'Subtema',
  titulo: 'Transplante renal',
  intro:
    'O rim é o órgão mais transplantado do Brasil. Entenda a doença que leva até ele e o que muda na vida de quem passa por isso.',

  doenca: {
    titulo: 'Quando os rins param',
    paragrafos: [
      'Os rins filtram o sangue: tiram o excesso de água, sais e toxinas, e ajudam a controlar a pressão.',
      'Na doença renal crônica, os rins perdem essa função aos poucos, ao longo de meses ou anos. As causas mais comuns são a pressão alta e o diabetes.',
      'Quando os rins quase param de funcionar, a pessoa precisa de diálise ou de um transplante para continuar vivendo.',
    ],
  },

  dialise: {
    titulo: 'Os tipos de diálise',
    tipos: [
      {
        id: 'hemodialise',
        titulo: 'Hemodiálise',
        texto: 'Uma máquina filtra o sangue numa clínica. Em geral, são sessões de cerca de 4 horas, 3 vezes por semana.',
      },
      {
        id: 'peritoneal',
        titulo: 'Diálise peritoneal',
        texto:
          'Feita em casa, todos os dias. Usa a membrana que reveste a barriga por dentro (peritônio) como filtro.',
      },
    ] satisfies Bloco[],
  },

  comparativo: {
    titulo: 'Diálise ou transplante?',
    intro:
      'Os dois tratamentos mantêm a pessoa viva e têm benefícios e custos. A equipe de saúde ajuda cada paciente a entender qual é o melhor caminho para ele.',
    legenda: 'Comparação entre diálise e transplante de rim',
    colunas: { aspecto: 'Aspecto', dialise: 'Diálise', transplante: 'Transplante' },
    linhas: [
      {
        id: 'rotina',
        aspecto: 'Rotina',
        dialise: 'Sessões fixas: na hemodiálise, cerca de 12 horas por semana na clínica.',
        transplante: 'Sem sessões de diálise, mas com consultas e exames frequentes, sobretudo no início.',
      },
      {
        id: 'alimentacao',
        aspecto: 'Comida e líquidos',
        dialise: 'Mais restrições de líquidos, sal e alguns alimentos.',
        transplante: 'Em geral, menos restrições.',
      },
      {
        id: 'remedios',
        aspecto: 'Remédios',
        dialise: 'Vários remédios, mas sem baixar as defesas do corpo.',
        transplante: 'Imunossupressores (remédios que baixam as defesas do corpo) por toda a vida.',
      },
      {
        id: 'riscos',
        aspecto: 'Riscos',
        dialise: 'Infecções e problemas no acesso (fístula ou cateter); cansaço após as sessões.',
        transplante: 'Riscos da cirurgia, de rejeição do rim e de infecções.',
      },
      {
        id: 'resultado',
        aspecto: 'Qualidade e tempo de vida',
        dialise: 'Mantém a vida, mas em geral com menos qualidade e sobrevida que o transplante, para quem pode transplantar.',
        transplante:
          'Em geral, mais qualidade de vida e maior sobrevida. O rim novo dura um tempo limitado: pode ser preciso voltar à diálise ou fazer outro transplante.',
      },
      {
        id: 'quem-pode',
        aspecto: 'Quem pode',
        dialise: 'Disponível para quem precisa, sem esperar doador.',
        transplante: 'Nem todos são candidatos: depende de avaliação médica. E há espera por um doador.',
      },
    ] satisfies LinhaComparativo[],
  },

  compatibilidade: {
    titulo: 'Como se vê a compatibilidade',
    itens: [
      {
        id: 'abo',
        titulo: 'Tipo sanguíneo (ABO)',
        texto: 'O sangue do doador precisa ser compatível com o de quem recebe.',
      },
      {
        id: 'hla',
        titulo: 'HLA',
        texto: 'São “marcas” nas células que o sistema de defesa usa para reconhecer o que é do próprio corpo. Quanto mais parecidas, melhor.',
      },
      {
        id: 'prova-cruzada',
        titulo: 'Prova cruzada',
        texto:
          'O soro (parte líquida do sangue) de quem vai receber é testado com células do doador, para ver se há anticorpos contra ele.',
      },
    ] satisfies Bloco[],
  },

  doadores: {
    titulo: 'De onde vieram os rins transplantados em 2025',
    itens: [
      { id: 'rim-falecido', valor: 5844, rotulo: 'com doador falecido', fonte: fontes.rbt2025 },
      { id: 'rim-vivo', valor: 853, rotulo: 'com doador vivo', fonte: fontes.rbt2025 },
    ] satisfies Numero[],
  },
}
