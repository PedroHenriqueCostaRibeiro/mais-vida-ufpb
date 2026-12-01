import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { mitos } from '../../content/mitos'
import { Mitos } from './Mitos'

const primeiro = mitos.itens[0]
const verdades = mitos.itens.filter((m) => m.tipo === 'verdade')

const cartao = (afirmacao: string) => screen.getByRole('button', { name: new RegExp(afirmacao.slice(0, 20)) })

describe('Mitos', () => {
  it('renderiza os 8 cartões como botões', () => {
    render(<Mitos />)
    for (const m of mitos.itens) expect(cartao(m.afirmacao)).toHaveAttribute('aria-pressed', 'false')
  })

  it('clicar no cartão vira e mostra a explicação; clicar de novo desvira', async () => {
    const user = userEvent.setup()
    render(<Mitos />)
    expect(screen.queryByText(primeiro.explicacao)?.closest('[aria-hidden="true"]')).toBeTruthy()

    await user.click(cartao(primeiro.afirmacao))
    expect(cartao(primeiro.afirmacao)).toHaveAttribute('aria-pressed', 'true')
    const explicacao = screen.getByText(primeiro.explicacao)
    expect(explicacao.closest('[aria-hidden="true"]')).toBeNull()

    await user.click(cartao(primeiro.afirmacao))
    expect(cartao(primeiro.afirmacao)).toHaveAttribute('aria-pressed', 'false')
  })

  it('o filtro "Mitos" esconde todas as verdades', async () => {
    const user = userEvent.setup()
    render(<Mitos />)
    await user.click(screen.getByRole('button', { name: mitos.filtros.mito }))
    expect(screen.getByRole('button', { name: mitos.filtros.mito })).toHaveAttribute('aria-pressed', 'true')
    await waitFor(() => {
      for (const v of verdades) {
        expect(screen.queryByRole('button', { name: new RegExp(v.afirmacao.slice(0, 20)) })).not.toBeInTheDocument()
      }
    })
    expect(cartao(primeiro.afirmacao)).toBeInTheDocument()
  })

  it('o filtro "Verdades" mostra só as verdades', async () => {
    const user = userEvent.setup()
    render(<Mitos />)
    await user.click(screen.getByRole('button', { name: mitos.filtros.verdade }))
    await waitFor(() => expect(screen.queryByRole('button', { name: new RegExp(primeiro.afirmacao.slice(0, 20)) })).not.toBeInTheDocument())
    for (const v of verdades) expect(cartao(v.afirmacao)).toBeInTheDocument()
  })
})
