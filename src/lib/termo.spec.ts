import { describe, expect, it } from 'vitest'
import { equipe } from '../content/equipe'
import { juntarLista, LINHA, montarTermo, type DadosTermo } from './termo'

const base: DadosTermo = { nome: 'Maria Silva', todos: true, orgaos: [], familiares: [] }

describe('termo', () => {
  it('juntarLista usa vírgula e "e"', () => {
    expect(juntarLista([])).toBe('')
    expect(juntarLista(['a'])).toBe('a')
    expect(juntarLista(['a', 'b'])).toBe('a e b')
    expect(juntarLista(['a', 'b', 'c'])).toBe('a, b e c')
  })
  it('modelo em branco: linha no nome e no CPF, órgãos para marcar à mão', () => {
    const d = montarTermo(null)
    expect(d.declaracao).toContain(`Eu, ${LINHA}, CPF ou RG nº ${LINHA}`)
    expect(d.declaracao).toContain('( ) Rins')
    expect(d.declaracao).toContain('( ) Tecidos (pele, ossos e valvas cardíacas)')
    expect(d.pedido).toContain(LINHA)
  })
  it('preenchido com "todos"', () => {
    const d = montarTermo(base)
    expect(d.declaracao).toContain('Eu, Maria Silva, CPF ou RG nº ' + LINHA)
    expect(d.declaracao).toContain('todos os órgãos e tecidos')
    expect(d.pedido).toContain('minha família')
  })
  it('órgãos escolhidos saem em minúsculas, na ordem do conteúdo', () => {
    const d = montarTermo({ ...base, todos: false, orgaos: ['corneas', 'rins'] })
    expect(d.declaracao).toContain('doar, após a minha morte: rins e córneas.')
  })
  it('"só os que eu marcar" sem nada marcado mostra a lista para marcar à mão', () => {
    const d = montarTermo({ ...base, todos: false, orgaos: [] })
    expect(d.declaracao).toContain('( ) Rins')
    expect(d.declaracao).not.toMatch(/morte: \./)
  })
  it('nome digitado é literal: não passa por padrões de replace nem por marcadores', () => {
    const d = montarTermo({ ...base, nome: 'Ana $& {linha}' })
    expect(d.declaracao).toContain('Eu, Ana $& {linha}, CPF')
  })
  it('nome só com espaços vira linha', () => {
    expect(montarTermo({ ...base, nome: '   ' }).declaracao).toContain(`Eu, ${LINHA},`)
  })
  it('familiares: lista na frase, e "toda a minha família" vence', () => {
    expect(montarTermo({ ...base, familiares: ['pai', 'mae'] }).pedido).toContain('minha mãe e meu pai')
    expect(montarTermo({ ...base, familiares: ['pai', 'toda-familia'] }).pedido).toContain('por: toda a minha família.')
  })
  it('cabeçalho traz instituições, parceiro e "Modelo educativo"; nada fica com marcador {…}', () => {
    const d = montarTermo(base)
    expect(d.cabecalho).toContain('Universidade Federal da Paraíba')
    expect(d.cabecalho).toContain(equipe.parceiro)
    expect(d.cabecalho).toContain('Modelo educativo')
    for (const t of [d.cabecalho, d.titulo, d.baseLegal, d.declaracao, d.pedido, d.rodape]) expect(t).not.toMatch(/[{}]/)
  })
})
