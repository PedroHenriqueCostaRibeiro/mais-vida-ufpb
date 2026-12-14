import { describe, expect, it } from 'vitest'
import { errosDePublicacao } from './guarda-publicacao.mjs'

const ok = { branch: 'main', status: '', head: 'abc', origemMain: 'abc' }

describe('errosDePublicacao', () => {
  it('main limpa e igual a origin/main pode publicar', () => {
    expect(errosDePublicacao(ok)).toEqual([])
  })

  it('recusa outra branch', () => {
    expect(errosDePublicacao({ ...ok, branch: 'revisao-codigo' })).toEqual([
      'Publique a partir da main (branch atual: revisao-codigo).',
    ])
  })

  it('recusa mudanças não commitadas', () => {
    expect(errosDePublicacao({ ...ok, status: ' M src/App.tsx\n' })).toEqual([
      'Há mudanças não commitadas:\n M src/App.tsx',
    ])
  })

  it('recusa main diferente de origin/main', () => {
    expect(errosDePublicacao({ ...ok, origemMain: 'def' })).toEqual([
      'A main local é diferente de origin/main: faça push ou pull antes de publicar.',
    ])
  })

  it('recusa quando origin/main não existe', () => {
    expect(errosDePublicacao({ ...ok, origemMain: null })).toEqual([
      'origin/main não existe: faça push da main antes de publicar.',
    ])
  })
})
