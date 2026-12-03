import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { DONOR_TYPES, ORGANS } from '../../../content/mv/organs'
import { SegmentedToggle } from '../../ui/SegmentedToggle'
import { BlocoTransplantes } from './BlocoTransplantes'

const beneficio = (id: string) => ORGANS.find((o) => o.id === id)!.benefit

describe('BlocoTransplantes', () => {
  it('tem a seção com o h2 do bloco', () => {
    const { container } = render(<BlocoTransplantes />)
    expect(container.querySelector('section#transplantes')).not.toBeNull()
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
  })

  it('seletor de órgãos mostra o benefício', async () => {
    render(<BlocoTransplantes />)
    const coracao = screen.getByRole('button', { name: 'Coração' })
    expect(coracao).toHaveAttribute('aria-pressed', 'false')
    expect(screen.queryByText(beneficio('coracao'))).toBeNull()
    await userEvent.click(coracao)
    expect(coracao).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(beneficio('coracao'))).toBeInTheDocument()
    expect(screen.queryByText(beneficio('rins'))).toBeNull()
    expect(screen.getByRole('button', { name: 'Rins' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('escolha mantida entre grupos', async () => {
    render(<BlocoTransplantes />)
    await userEvent.click(screen.getByRole('button', { name: 'Pulmões' }))
    await userEvent.click(screen.getByRole('tab', { name: 'Tecidos' }))
    await userEvent.click(screen.getByRole('button', { name: 'Pele' }))
    expect(screen.getByText(beneficio('pele'))).toBeInTheDocument()
    await userEvent.click(screen.getByRole('tab', { name: 'Órgãos' }))
    expect(screen.getByRole('button', { name: 'Pulmões' })).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(screen.getByRole('tab', { name: 'Tecidos' }))
    expect(screen.getByRole('button', { name: 'Pele' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('alterna doador vivo e falecido', async () => {
    render(<BlocoTransplantes />)
    expect(screen.getByText(DONOR_TYPES.living.text)).toBeInTheDocument()
    expect(screen.queryByText(DONOR_TYPES.deceased.text)).toBeNull()
    await userEvent.click(screen.getByRole('tab', { name: DONOR_TYPES.deceased.label }))
    expect(screen.getByRole('tab', { name: DONOR_TYPES.deceased.label })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText(DONOR_TYPES.deceased.text)).toBeInTheDocument()
    expect(screen.queryByText(DONOR_TYPES.living.text)).toBeNull()
  })
})

describe('abas e painel', () => {
  it('aria-controls da aba ativa e aria-labelledby do painel se correspondem', async () => {
    render(<BlocoTransplantes />)
    for (const nome of ['Doador vivo', 'Doador falecido']) {
      await userEvent.click(screen.getByRole('tab', { name: nome }))
      const aba = screen.getByRole('tab', { name: nome })
      const painel = screen.getByRole('tabpanel', { name: nome })
      expect(aba.getAttribute('aria-controls')).toBe(painel.id)
      expect(painel.getAttribute('aria-labelledby')).toBe(aba.id)
      expect(painel).toHaveAttribute('tabindex', '0')
      const outra = screen.getAllByRole('tab', { name: /Doador/ }).find((t) => t !== aba)!
      expect(outra).not.toHaveAttribute('aria-controls')
    }
  })
})

describe('SegmentedToggle', () => {
  it('responde às setas', async () => {
    const mudou: string[] = []
    function Caso() {
      return (
        <SegmentedToggle
          idBase="t"
          label="Escolha"
          options={[
            { id: 'a', label: 'A' },
            { id: 'b', label: 'B' },
            { id: 'c', label: 'C' },
          ]}
          value="a"
          onChange={(v) => mudou.push(v)}
        />
      )
    }
    render(<Caso />)
    const lista = screen.getByRole('tablist', { name: 'Escolha' })
    const a = within(lista).getByRole('tab', { name: 'A' })
    expect(a).toHaveAttribute('aria-selected', 'true')
    a.focus()
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.keyboard('{ArrowLeft}')
    expect(mudou).toEqual(['b', 'a'])
  })
})
