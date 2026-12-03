import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { logos } from '../../../content/logos'
import { site } from '../../../content/site'
import { Instituicoes } from './Instituicoes'

describe('Instituicoes', () => {
  it('tem título próprio dentro do "Sobre"', () => {
    render(<Instituicoes />)
    expect(screen.getByRole('heading', { level: 3, name: site.instituicoes.titulo })).toBeInTheDocument()
  })
  it('um espaço por logo: imagem com alt quando há arquivo, sigla quando não há', () => {
    render(<Instituicoes />)
    const itens = within(screen.getByRole('list', { name: site.instituicoes.rotuloLogos })).getAllByRole('listitem')
    expect(itens).toHaveLength(logos.length)
    logos.forEach((l, i) => {
      if (l.src) expect(within(itens[i]).getByRole('img')).toHaveAccessibleName(l.alt)
      else expect(itens[i]).toHaveTextContent(l.sigla)
    })
  })
  it('mostra a logo do CCM no lugar da logo da Disciplina', () => {
    render(<Instituicoes />)
    expect(screen.getByRole('img', { name: /Centro de Ciências Médicas/ })).toBeInTheDocument()
    expect(screen.queryByRole('img', { name: /Disciplina de Nefrologia/ })).toBeNull()
  })
})
