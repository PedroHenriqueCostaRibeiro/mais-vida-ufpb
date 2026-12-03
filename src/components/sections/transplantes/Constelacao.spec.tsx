import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LIVES_CONSTELLATION } from '../../../content/mv/home'
import { LIVES_PER_DONOR } from '../../../content/mv/organs'
import { Constelacao } from './Constelacao'

afterEach(() => vi.unstubAllGlobals())

describe('Constelacao', () => {
  it('descreve as 8 vidas e mostra o nome de cada órgão', () => {
    const { container } = render(<Constelacao />)
    const fig = screen.getByRole('img', { name: LIVES_CONSTELLATION.label })
    expect(fig.tagName).toBe('FIGURE')
    expect(screen.getByText(LIVES_CONSTELLATION.caption).tagName).toBe('FIGCAPTION')
    for (const organ of new Set(LIVES_PER_DONOR)) {
      const n = LIVES_PER_DONOR.filter((o) => o === organ).length
      const achados = screen.getAllByText(organ)
      expect(achados).toHaveLength(n)
      for (const el of achados) expect(el.closest('[aria-hidden="true"]')).not.toBeNull()
    }
    expect(container.querySelectorAll('[data-vida]')).toHaveLength(8)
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
