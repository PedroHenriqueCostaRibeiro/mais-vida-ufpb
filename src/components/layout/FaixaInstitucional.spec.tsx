import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { equipe } from '../../content/equipe'
import { logos } from '../../content/logos'
import { site } from '../../content/site'
import { FaixaInstitucional } from './FaixaInstitucional'

describe('FaixaInstitucional', () => {
  it('é uma seção nomeada pelo título com a instituição e o parceiro', () => {
    render(<FaixaInstitucional />)
    const secao = screen.getByRole('region')
    expect(secao).toHaveAccessibleName(`${site.faixa.instituicao} ${site.faixa.emParceria} ${equipe.parceiro}`)
    expect(screen.getByText(site.faixa.selo)).toBeInTheDocument()
    expect(screen.getByText(site.faixa.local)).toBeInTheDocument()
  })
  it('não cria título antes do h1 do hero', () => {
    render(<FaixaInstitucional />)
    expect(screen.queryAllByRole('heading')).toHaveLength(0)
  })
  it('reserva um espaço por logo: imagem com alt quando há arquivo, sigla quando não há', () => {
    render(<FaixaInstitucional />)
    const itens = within(screen.getByRole('list', { name: site.faixa.rotuloLogos })).getAllByRole('listitem')
    expect(itens).toHaveLength(logos.length)
    logos.forEach((l, i) => {
      if (l.src) expect(within(itens[i]).getByRole('img')).toHaveAccessibleName(l.alt)
      else expect(itens[i]).toHaveTextContent(l.sigla)
    })
  })
  it('"Criadores do projeto" lista os 6 alunos na ordem', () => {
    render(<FaixaInstitucional />)
    const lista = screen.getByRole('list', { name: site.faixa.criadores })
    const nomes = within(lista).getAllByRole('listitem').map((li) => li.textContent)
    expect(nomes).toEqual(equipe.alunos.map((a) => a.nome))
    expect(screen.getByText(site.faixa.vinculo)).toBeInTheDocument()
  })
  it('sem orientador confirmado, não mostra "Orientação"', () => {
    render(<FaixaInstitucional />)
    expect(screen.queryByText(/Orientação/)).toBeNull()
  })
  it('com movimento reduzido, nada anima', () => {
    globalThis.__REDUCED_MOTION__ = true
    const { container } = render(<FaixaInstitucional />)
    expect(container.querySelectorAll('[data-animating="true"]')).toHaveLength(0)
  })
})
