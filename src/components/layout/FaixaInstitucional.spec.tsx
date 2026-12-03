import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { equipe } from '../../content/equipe'
import { logos } from '../../content/logos'
import { FaixaInstitucional } from './FaixaInstitucional'

describe('FaixaInstitucional', () => {
  it('mostra as instituições, o parceiro e os 6 alunos', () => {
    render(<FaixaInstitucional />)
    expect(screen.getByText(/Universidade Federal da Paraíba/)).toBeInTheDocument()
    expect(screen.getByText(new RegExp(equipe.parceiro.replace(/[()]/g, '\\$&')))).toBeInTheDocument()
    for (const a of equipe.alunos) expect(screen.getByText(a.nome, { exact: false })).toBeInTheDocument()
  })
  it('sem orientador confirmado, não mostra "Orientação"', () => {
    render(<FaixaInstitucional />)
    expect(screen.queryByText(/Orientação/)).toBeNull()
  })
  it('tem uma imagem por logo, cada uma com alt', () => {
    render(<FaixaInstitucional />)
    const imgs = screen.queryAllByRole('img')
    expect(imgs).toHaveLength(logos.length)
    imgs.forEach((img, i) => expect(img).toHaveAccessibleName(logos[i].alt))
  })
  it('o botão "Ver equipe" abre e fecha a lista, com aria-expanded', async () => {
    const user = userEvent.setup()
    render(<FaixaInstitucional />)
    const botao = screen.getByRole('button', { name: 'Ver equipe' })
    expect(botao).toHaveAttribute('aria-expanded', 'false')
    expect(document.getElementById(botao.getAttribute('aria-controls')!)).not.toBeNull()
    await user.click(botao)
    expect(screen.getByRole('button', { name: 'Ocultar equipe' })).toHaveAttribute('aria-expanded', 'true')
  })
  it('com movimento reduzido, nada anima', () => {
    globalThis.__REDUCED_MOTION__ = true
    const { container } = render(<FaixaInstitucional />)
    expect(container.querySelectorAll('[data-animating="true"]')).toHaveLength(0)
  })
})
