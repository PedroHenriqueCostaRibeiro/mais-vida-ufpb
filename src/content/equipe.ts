export type Integrante = { nome: string }

// Fonte única da equipe: "Quem somos" lê daqui.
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
    { nome: 'Luiz Otávio Chaves Silva' },
    { nome: 'Ryan Lucas de Oliveira Fernandes' },
    { nome: 'Carlos Emanuel da Silva Gomes' },
    { nome: 'Raylan Magalhães Maia' },
    { nome: 'Elio Ribeiro de Moraes Filho' },
    { nome: 'Gabriel Braz dos Santos' },
  ],
}
