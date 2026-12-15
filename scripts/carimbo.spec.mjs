import { describe, expect, it } from 'vitest'
import { errosDoCarimbo } from './carimbo.mjs'

const HEAD = 'f03107c0000000000000000000000000000000000'

describe('errosDoCarimbo', () => {
  it('build do HEAD atual, feito sem mudanças pendentes: nenhum erro', () => {
    expect(errosDoCarimbo({ head: HEAD, limpo: true }, HEAD)).toEqual([])
  })

  it('sem carimbo: o dist/ não passou pelo check', () => {
    expect(errosDoCarimbo(null, HEAD)).toEqual([expect.stringMatching(/sem carimbo/)])
  })

  it('build de outro commit: dist/ velho ou de outra branch', () => {
    expect(errosDoCarimbo({ head: 'c9334e2aaaa', limpo: true }, HEAD)).toEqual([
      expect.stringMatching(/c9334e2.*f03107c/),
    ])
  })

  it('build feito com mudanças não commitadas', () => {
    expect(errosDoCarimbo({ head: HEAD, limpo: false }, HEAD)).toEqual([
      expect.stringMatching(/mudanças não commitadas/),
    ])
  })
})
