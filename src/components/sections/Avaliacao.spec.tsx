import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Avaliacao } from './Avaliacao'

const estrela = (n: number) => screen.getByRole('radio', { name: `${n} de 5 estrelas` })

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
})

describe('Avaliacao', () => {
  it('clicar na 4ª estrela marca 4 e grava mv:avaliacao', async () => {
    const user = userEvent.setup()
    render(<Avaliacao />)
    await user.click(estrela(4))
    expect(estrela(4)).toHaveAttribute('aria-checked', 'true')
    expect(estrela(5)).toHaveAttribute('aria-checked', 'false')
    expect(JSON.parse(localStorage.getItem('mv:avaliacao')!)).toBe(4)
    expect(screen.getByText(/Você deu 4 de 5 estrelas/)).toBeInTheDocument()
  })

  it('lê a nota já salva', () => {
    localStorage.setItem('mv:avaliacao', '3')
    render(<Avaliacao />)
    expect(estrela(3)).toHaveAttribute('aria-checked', 'true')
  })

  it('continua funcionando com o localStorage lançando erro', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    const user = userEvent.setup()
    render(<Avaliacao />)
    await user.click(estrela(4))
    expect(estrela(4)).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByText(/Você deu 4 de 5 estrelas/)).toBeInTheDocument()
  })

  it('setas mudam a nota', async () => {
    const user = userEvent.setup()
    render(<Avaliacao />)
    await user.click(estrela(2))
    await user.keyboard('{ArrowRight}')
    expect(estrela(3)).toHaveAttribute('aria-checked', 'true')
    expect(estrela(3)).toHaveFocus()
  })
})
