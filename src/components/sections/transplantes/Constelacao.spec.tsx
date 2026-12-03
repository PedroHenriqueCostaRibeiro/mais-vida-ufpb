import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LIVES_CONSTELLATION } from '../../../content/mv/home'
import { LIVES_PER_DONOR } from '../../../content/mv/organs'
import { Constelacao } from './Constelacao'

afterEach(() => vi.unstubAllGlobals())

describe('Constelacao', () => {
  it('descreve as 8 vidas e mostra o nome de cada órgão', () => {
    const { container } = render(<Constelacao />)
    const desenho = screen.getByRole('img', { name: LIVES_CONSTELLATION.label })
    expect(desenho.closest('figure')).not.toBeNull()
    // a legenda fica fora do role="img" (filhos de role="img" são ignorados pelo leitor de tela)
    const legenda = screen.getByText(LIVES_CONSTELLATION.caption)
    expect(legenda.tagName).toBe('FIGCAPTION')
    expect(desenho.contains(legenda)).toBe(false)
    for (const organ of new Set(LIVES_PER_DONOR)) {
      const n = LIVES_PER_DONOR.filter((o) => o === organ).length
      const achados = screen.getAllByText(organ)
      expect(achados).toHaveLength(n)
      for (const el of achados) expect(desenho.contains(el)).toBe(true)
    }
    const vidas = container.querySelectorAll('[data-vida]')
    expect(vidas).toHaveLength(8)
    // cada pessoa mostra o ícone do órgão que recebe (o mesmo desenho para órgãos iguais)
    const icones = [...vidas].map((v) => v.querySelector('svg')?.innerHTML)
    icones.forEach((svg, i) => {
      expect(svg).toBeTruthy()
      LIVES_PER_DONOR.forEach((outro, j) => {
        if (LIVES_PER_DONOR[i] === outro) expect(svg).toBe(icones[j])
        else expect(svg).not.toBe(icones[j])
      })
    })
  })

  it('com movimento reduzido fica estática', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query.includes('reduce'),
      media: query,
      addEventListener() {},
      removeEventListener() {},
    }))
    const { container } = render(<Constelacao />)
    const estilos = [...container.querySelectorAll('[style]')].map((e) => e.getAttribute('style') ?? '')
    expect(estilos.some((s) => /opacity:\s*0(;|$)/.test(s) || s.includes('pathLength'))).toBe(false)
  })
})
