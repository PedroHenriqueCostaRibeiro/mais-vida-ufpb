export type Integrante = { nome: string; papel: string }

// Fonte única da equipe: faixa institucional e "Quem somos" leem daqui.
export const equipe: {
  instituicoes: string[]
  parceiro: string
  orientador: string | null
  alunos: Integrante[]
} = {
  instituicoes: ['Universidade Federal da Paraíba', 'Centro de Ciências Médicas', 'Disciplina de Nefrologia'],
  parceiro: 'Sociedade Paraibana de Nefrologia',
  orientador: null,
  alunos: [
    { nome: 'Luiz Otávio Chaves Silva', papel: 'Coordenação Clínica & Conteúdo Médico' },
    { nome: 'Ryan Lucas de Oliveira Fernandes', papel: 'Resolução CFM & Legislação SNT/SUS' },
    { nome: 'Carlos Emanuel da Silva Gomes', papel: 'Nefrologia & Saúde Renal (DRC e Transplante)' },
    { nome: 'Raylan Magalhães Maia', papel: 'Humanização, Relatos & Tira-Dúvidas' },
    { nome: 'Elio Ribeiro de Moraes Filho', papel: 'Acessibilidade, Libras & Roteiro Audiovisual' },
    { nome: 'Gabriel Braz dos Santos', papel: 'Desenvolvimento Digital & Validação Leiga' },
  ],
}
