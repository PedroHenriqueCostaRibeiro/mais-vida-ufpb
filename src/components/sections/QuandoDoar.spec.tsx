import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { QuandoDoar } from './QuandoDoar'

describe('QuandoDoar', () => {
  it('tem a seção #quando-doar com o h2 da pergunta', () => {
    const { container } = render(<QuandoDoar />)
    const secao = container.querySelector('section#quando-doar')
    expect(secao).not.toBeNull()
    expect(secao!.querySelector('h2')).toHaveTextContent('Quando um órgão pode ser doado?')
  })

  it('a garantia vem antes das situações', () => {
    render(<QuandoDoar />)
    const garantia = screen.getByText('Na doação após a morte, os órgãos só são retirados depois que a morte é confirmada')
    expect(screen.getByText(/Lei 9\.434\/1997, art\. 3º/)).toBeInTheDocument()
    const situacoes = screen.getByText('Em vida')
    expect(garantia.compareDocumentPosition(situacoes) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('mostra as 3 situações', () => {
    render(<QuandoDoar />)
    expect(screen.getByText('Em vida')).toBeInTheDocument()
    expect(screen.getByText('Depois da morte encefálica')).toBeInTheDocument()
    expect(screen.getByText('Depois que o coração para')).toBeInTheDocument()
  })

  it('liga ao diagnóstico', () => {
    render(<QuandoDoar />)
    expect(screen.getByRole('link', { name: /Veja como a morte é confirmada/ })).toHaveAttribute('href', '#diagnostico')
  })

  it('mantém o bloco de morte encefálica com níveis de título corretos', () => {
    render(<QuandoDoar />)
    expect(screen.getByRole('heading', { level: 3, name: 'O que é morte encefálica' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 4, name: 'Por que o coração ainda bate?' })).toBeInTheDocument()
  })
})
