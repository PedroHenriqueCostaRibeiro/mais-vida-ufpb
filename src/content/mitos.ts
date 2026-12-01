import type { Mito } from './types'

export const mitos = {
  eyebrow: 'Tire a dúvida',
  titulo: 'Mitos & verdades',
  intro: 'Toque em cada cartão para ver a resposta.',

  rotuloFiltro: 'Filtrar cartões',
  filtros: { todos: 'Todos', mito: 'Mitos', verdade: 'Verdades' },
  selos: { mito: 'Mito', verdade: 'Verdade' },
  virar: 'Toque para ver a resposta',
  voltar: 'Toque para voltar',

  itens: [
    {
      id: 'corpo-deformado',
      tipo: 'mito',
      afirmacao: 'O corpo fica deformado depois da doação.',
      explicacao:
        'A retirada é uma cirurgia, feita com cuidado. O corpo é recomposto e entregue à família, e o velório acontece normalmente.',
    },
    {
      id: 'religioes',
      tipo: 'mito',
      afirmacao: 'As religiões proíbem a doação de órgãos.',
      explicacao:
        'A maioria das religiões presentes no Brasil apoia ou aceita a doação. Ainda assim, a decisão é pessoal. Na dúvida, vale conversar com sua liderança religiosa.',
    },
    {
      id: 'comprar-furar-fila',
      tipo: 'mito',
      afirmacao: 'Dá para comprar um órgão ou furar a fila.',
      explicacao:
        'Não. A fila é única e controlada pelo Sistema Nacional de Transplantes. Comprar ou vender órgãos é crime no Brasil.',
    },
    {
      id: 'medicos-param',
      tipo: 'mito',
      afirmacao: 'Se eu for doador, os médicos param de me tratar.',
      explicacao:
        'Não. A equipe que trata o paciente não é a equipe de transplante. Tudo é feito para salvar a vida; a doação só é conversada depois do diagnóstico de morte.',
    },
    {
      id: 'coma-igual',
      tipo: 'mito',
      afirmacao: 'Coma e morte encefálica são a mesma coisa.',
      explicacao:
        'Não. No coma, a pessoa está viva e pode se recuperar. Na morte encefálica, o encéfalo parou de forma irreversível: é a morte.',
    },
    {
      id: 'um-rim',
      tipo: 'verdade',
      afirmacao: 'É possível viver bem com um rim só.',
      explicacao:
        'Verdade. Quem doa um rim em vida passa por avaliação completa antes e mantém acompanhamento médico depois.',
    },
    {
      id: 'rg-basta',
      tipo: 'mito',
      afirmacao: 'Escrever “doador” no RG ou na CNH basta.',
      explicacao:
        'Não. Desde 2001, a família é quem autoriza a doação. A AEDO ajuda a registrar sua vontade, mas o essencial é conversar com a família.',
    },
    {
      id: 'idosos',
      tipo: 'verdade',
      afirmacao: 'Pessoas idosas também podem ser doadoras.',
      explicacao: 'Verdade. Não existe idade máxima fixa: a equipe avalia caso a caso quais órgãos e tecidos podem ser doados.',
    },
  ] satisfies Mito[],
}
