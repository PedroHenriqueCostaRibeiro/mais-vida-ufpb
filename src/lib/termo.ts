import { equipe } from '../content/equipe'
import { termo, type FamiliarTermo, type OrgaoTermo } from '../content/termo'

export type DadosTermo = { nome: string; todos: boolean; orgaos: OrgaoTermo[]; familiares: FamiliarTermo[] }

export type DocumentoTermo = {
  cabecalho: string
  titulo: string
  baseLegal: string
  declaracao: string
  pedido: string
  clausulas: { titulo: string; texto: string }[]
  campos: string[]
  assinaturas: string[]
  rodape: string
}

export const LINHA = '______________________________'

/** 'a, b e c': vírgulas e "e" antes do último. */
export function juntarLista(itens: string[]): string {
  if (itens.length <= 1) return itens.join('')
  return `${itens.slice(0, -1).join(', ')} e ${itens[itens.length - 1]}`
}

/** Troca {chave} do modelo numa passada só: o valor digitado nunca é lido como padrão nem como outro marcador. */
const preencher = (modelo: string, valores: Record<string, string>) =>
  modelo.replace(/\{(\w+)\}/g, (marcador, chave: string) => valores[chave] ?? marcador)

const paraMarcar = () => termo.orgaos.map((o) => '( ) ' + o.rotulo).join('  ')

/** Monta o documento a partir dos modelos em src/content/termo.ts. `null` = modelo em branco. */
export function montarTermo(dados: DadosTermo | null): DocumentoTermo {
  const m = termo.modelos
  const nome = dados?.nome.trim() || LINHA

  let orgaos: string
  if (!dados) orgaos = paraMarcar()
  else if (dados.todos) orgaos = m.todos
  else {
    const escolhidos = termo.orgaos.filter((o) => dados.orgaos.includes(o.id))
    orgaos = escolhidos.length
      ? juntarLista(escolhidos.map((o) => o.rotulo.toLocaleLowerCase('pt-BR')))
      : paraMarcar()
  }

  let familiares: string
  if (!dados) familiares = LINHA
  else if (dados.familiares.includes('toda-familia')) {
    familiares = termo.familiares.find((f) => f.id === 'toda-familia')!.naFrase
  } else {
    const escolhidos = termo.familiares.filter((f) => dados.familiares.includes(f.id))
    familiares = escolhidos.length ? juntarLista(escolhidos.map((f) => f.naFrase)) : m.familiaPadrao
  }

  return {
    cabecalho: [...equipe.instituicoes, 'em parceria com ' + equipe.parceiro, 'Modelo educativo'].join(' • '),
    titulo: termo.tituloDocumento,
    baseLegal: termo.baseLegal,
    declaracao: preencher(m.declaracao, { nome, linha: LINHA, orgaos }),
    pedido: preencher(m.pedido, { familiares }),
    clausulas: termo.clausulas,
    campos: termo.campos,
    assinaturas: termo.assinaturas,
    rodape: termo.aviso,
  }
}
