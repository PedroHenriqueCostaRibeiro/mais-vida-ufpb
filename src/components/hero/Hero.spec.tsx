import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from './Hero'

describe('Hero', () => {
  it('renderiza o h1 com as 2 linhas e o botão para #familia', () => {
    render(<Hero />)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1).toHaveTextContent('Doar órgãos começa')
    expect(h1).toHaveTextContent('com uma conversa em família')
    // as linhas são separadas por espaço para leitores de tela
    expect(h1.textContent).toContain('começa com')
    expect(screen.getByRole('link', { name: 'Converse com sua família' })).toHaveAttribute('href', '#familia')
    expect(screen.getByRole('link', { name: /Entenda a morte encefálica/ })).toHaveAttribute('href', '#morte-encefalica')
  })

  it('mostra os números dos painéis com fonte', () => {
    render(<Hero />)
    expect(screen.getAllByText('6.697').length).toBeGreaterThan(0)
    expect(screen.getAllByText('45%').length).toBeGreaterThan(0)
    expect(screen.getAllByText(/RBT\/ABTO 2025/).length).toBeGreaterThan(0)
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
