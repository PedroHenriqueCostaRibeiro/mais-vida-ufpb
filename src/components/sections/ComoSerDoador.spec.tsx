import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { termo } from '../../content/termo'
import { ComoSerDoador } from './ComoSerDoador'

describe('ComoSerDoador', () => {
  it('tem a seção #como-ser-doador com o h2', () => {
    const { container } = render(<ComoSerDoador />)
    const secao = container.querySelector('section#como-ser-doador')
    expect(secao).not.toBeNull()
    expect(secao!.querySelector('h2')).toHaveTextContent('Como funciona no Brasil e como ser doador')
  })

  it('mostra os 6 blocos de como funciona', () => {
    render(<ComoSerDoador />)
    for (const t of ['Público e gratuito', 'Fila única', 'Quem autoriza', 'Sigilo', 'Cuidado com o corpo', 'Sem custo']) {
      expect(screen.getByRole('heading', { name: t })).toBeInTheDocument()
    }
  })

  it('cita a Lei 10.211/2001', () => {
    const { container } = render(<ComoSerDoador />)
    expect(container.textContent).toContain('Lei 10.211/2001')
  })

  it('tem a lista ordenada com 3 passos e o link para a família', () => {
    render(<ComoSerDoador />)
    const lista = screen.getByRole('list', { name: 'Como ser doador' })
    expect(within(lista).getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByRole('link', { name: 'Montar minha mensagem' })).toHaveAttribute('href', '#familia')
  })

  it('tem o cartão da AEDO com link externo', () => {
    render(<ComoSerDoador />)
    const link = screen.getByRole('link', { name: /Conhecer a AEDO/ })
    expect(link).toHaveAttribute('href', 'https://www.aedo.org.br')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('inclui o termo de consentimento', () => {
    render(<ComoSerDoador />)
    expect(screen.getByRole('heading', { name: termo.titulo })).toBeInTheDocument()
  })
})
