import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { morteEncefalica } from '../../content/morteEncefalica'
import { MorteEncefalica } from './MorteEncefalica'

const coma = morteEncefalica.comparador.estados.find((e) => e.id === 'coma')!

describe('MorteEncefalica — comparador', () => {
  it('tem as 3 abas, com "Morte encefálica" selecionada no início', () => {
    render(<MorteEncefalica />)
    const abas = screen.getAllByRole('tab')
    expect(abas.map((a) => a.textContent)).toEqual(['Morte encefálica', 'Coma', 'Estado vegetativo'])
    expect(screen.getByRole('tab', { name: 'Morte encefálica' })).toHaveAttribute('aria-selected', 'true')
  })

  it('clicar em "Coma" seleciona a aba e mostra se pode se recuperar', async () => {
    const user = userEvent.setup()
    render(<MorteEncefalica />)
    await user.click(screen.getByRole('tab', { name: 'Coma' }))
    expect(screen.getByRole('tab', { name: 'Coma' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: 'Morte encefálica' })).toHaveAttribute('aria-selected', 'false')
    const painel = screen.getByRole('tabpanel')
    expect(painel).toHaveAccessibleName('Coma')
    expect(within(painel).getByText(/pode se recuperar/i)).toBeInTheDocument()
    expect(within(painel).getByText(coma.respostas.recupera.texto)).toBeInTheDocument()
  })

  it('as setas ← e → trocam de aba e movem o foco', async () => {
    const user = userEvent.setup()
    render(<MorteEncefalica />)
    await user.click(screen.getByRole('tab', { name: 'Morte encefálica' }))
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Coma' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: 'Coma' })).toHaveFocus()
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Estado vegetativo' })).toHaveAttribute('aria-selected', 'true')
    await user.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Morte encefálica' })).toHaveAttribute('aria-selected', 'true')
    await user.keyboard('{ArrowLeft}')
    expect(screen.getByRole('tab', { name: 'Estado vegetativo' })).toHaveAttribute('aria-selected', 'true')
  })

  it('só a aba selecionada fica na ordem de tabulação', () => {
    render(<MorteEncefalica />)
    const [a, b, c] = screen.getAllByRole('tab')
    expect(a).toHaveAttribute('tabindex', '0')
    expect(b).toHaveAttribute('tabindex', '-1')
    expect(c).toHaveAttribute('tabindex', '-1')
  })

  it('mostra o destaque "Por que o coração ainda bate?"', () => {
    render(<MorteEncefalica />)
    expect(screen.getByRole('heading', { name: morteEncefalica.coracao.titulo })).toBeInTheDocument()
  })
})
