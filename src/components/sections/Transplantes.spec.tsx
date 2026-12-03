import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Transplantes } from './Transplantes'

describe('Transplantes', () => {
  it('tem o título, órgãos e tecidos', () => {
    const { container } = render(<Transplantes />)
    const secao = container.querySelector('section#transplantes')!
    expect(secao).not.toBeNull()
    expect(within(secao as HTMLElement).getByRole('heading', { level: 2, name: 'O que é um transplante' })).toBeInTheDocument()
    expect(screen.getByText('Rins')).toBeInTheDocument()
    expect(screen.getByText('Córneas')).toBeInTheDocument()
  })

  it('mostra vidas transformadas com o número 8 e a fonte', () => {
    render(<Transplantes />)
    expect(screen.getByRole('heading', { level: 3, name: 'Vidas transformadas' })).toBeInTheDocument()
    expect(screen.getByText('8')).toBeInTheDocument()
    expect(screen.getByText(/ABTO/)).toBeInTheDocument()
  })

  it('liga a relatos e ao rim', () => {
    render(<Transplantes />)
    expect(screen.getByRole('link', { name: /histórias de quem passou/i })).toHaveAttribute('href', '#relatos')
    expect(screen.getByRole('link', { name: /Compare com a diálise/ })).toHaveAttribute('href', '#rim')
  })
})
