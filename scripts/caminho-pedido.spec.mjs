import { describe, expect, it } from 'vitest'
import { caminhoDoPedido } from './caminho-pedido.mjs'

describe('caminhoDoPedido', () => {
  it('decodifica o caminho da URL e ignora a query', () => {
    expect(caminhoDoPedido('/assets/a%20b.js?v=1')).toBe('/assets/a b.js')
  })

  it('sem URL, a raiz', () => {
    expect(caminhoDoPedido(undefined)).toBe('/')
  })

  it('URL malformada (escape % inválido) vira null, em vez de derrubar o servidor', () => {
    expect(caminhoDoPedido('/%E0')).toBeNull()
  })
})
