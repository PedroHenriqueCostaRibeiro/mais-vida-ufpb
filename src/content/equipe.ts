export type Integrante = { nome: string; papel: string }

// Fonte única da equipe: faixa institucional e "Quem somos" leem daqui.
export const equipe: {
  instituicoes: string[]
  parceiro: string
  orientador: string | null
  alunos: Integrante[]
} = {
  instituicoes: ['Universidade Federal da Paraíba', 'Centro de Ciências Médicas', 'Disciplina de Nefrologia'],
  parceiro: 'SBN – Regional Paraíba (SBN-PB)',
  orientador: null,
  alunos: [
    { nome: 'Luiz Otávio Chaves Silva', papel: 'Coordenação clínica e conteúdo médico' },
    { nome: 'Ryan Lucas de Oliveira Fernandes', papel: 'Diagnóstico (Resolução CFM) e legislação SNT/SUS' },
    { nome: 'Carlos Emanuel da Silva Gomes', papel: 'Nefrologia e saúde renal (DRC e transplante)' },
    { nome: 'Raylan Magalhães Maia', papel: 'Humanização, relatos e dúvidas' },
    { nome: 'Elio Ribeiro de Moraes Filho', papel: 'Acessibilidade, Libras e roteiro audiovisual' },
    { nome: 'Gabriel Braz dos Santos', papel: 'Desenvolvimento digital e validação leiga' },
  ],
}
