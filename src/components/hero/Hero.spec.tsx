import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { HERO, HERO_ACTIONS } from '../../content/mv/home'
import { site } from '../../content/site'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renderiza o h1 com as 2 linhas e o botão Começar para #transplantes', () => {
    render(<Hero />)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1).toHaveTextContent(HERO.title)
    // as linhas são separadas por espaço para leitores de tela
    const linha1 = HERO.title.slice(0, HERO.title.indexOf(HERO.titleHighlight)).trim()
    expect(h1.textContent).toContain(`${linha1} ${HERO.titleHighlight}`)
    expect(screen.getByRole('link', { name: HERO_ACTIONS.primary.label })).toHaveAttribute('href', '#transplantes')
    expect(within(h1.closest('section')!).queryByText(/morte encefálica/i)).toBeNull()
  })

  it('mostra os números dos painéis com fonte', () => {
    render(<Hero />)
    expect(screen.getAllByText('6.697').length).toBeGreaterThan(0)
    expect(screen.getAllByText('45%').length).toBeGreaterThan(0)
    expect(screen.getAllByText(/RBT\/ABTO 2025/).length).toBeGreaterThan(0)
  })

  it('mostra a foto da pessoa com texto alternativo e a da flor como decorativa', () => {
    const { container } = render(<Hero />)
    const pessoa = screen.getByRole('img', { name: site.hero.painelPessoa.alt })
    expect(pessoa.tagName).toBe('IMG')
    expect(pessoa).toHaveAttribute('src', expect.stringMatching(/\.webp$|^data:image\/webp/))
    const flor = container.querySelector('.painel-flor img')
    expect(flor).not.toBeNull()
    expect(flor).toHaveAttribute('alt', '')
    expect(flor).toHaveAttribute('src', expect.stringMatching(/\.webp$|^data:image\/webp/))
  })

  it('com movimento normal, há elementos com animação de entrada', () => {
    globalThis.__REDUCED_MOTION__ = false
    const { container } = render(<Hero />)
    expect(container.querySelectorAll('[data-animating="true"]').length).toBeGreaterThan(0)
  })

  it('com movimento reduzido, nenhum elemento anima', () => {
    globalThis.__REDUCED_MOTION__ = true
    const { container } = render(<Hero />)
    expect(container.querySelectorAll('[data-animating="true"]')).toHaveLength(0)
  })
})
