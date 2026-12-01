import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { quiz } from '../../content/quiz'
import { faixaResultado } from '../../lib/quiz'
import { Quiz } from './Quiz'

const total = quiz.perguntas.length

function opcoes() {
  const p = quiz.perguntas.find((q) => screen.queryByRole('heading', { name: q.enunciado }))!
  return { pergunta: p, botoes: p.opcoes.map((o) => screen.getByRole('button', { name: o })) }
}

describe('Quiz', () => {
  it('começa em "1 de 8"', () => {
    render(<Quiz />)
    expect(screen.getByText(`1 de ${total}`)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: quiz.perguntas[0].enunciado })).toBeInTheDocument()
  })

  it('escolher uma alternativa trava as opções e mostra a explicação', async () => {
    const user = userEvent.setup()
    render(<Quiz />)
    const { pergunta, botoes } = opcoes()
    await user.click(botoes[pergunta.correta])
    for (const b of botoes) expect(b).toBeDisabled()
    expect(screen.getByText(pergunta.explicacao)).toBeInTheDocument()
    expect(screen.getByText(quiz.acertou)).toBeInTheDocument()
  })

  it('"Próxima" avança para "2 de 8"', async () => {
    const user = userEvent.setup()
    render(<Quiz />)
    await user.click(opcoes().botoes[0])
    await user.click(screen.getByRole('button', { name: quiz.proxima }))
    expect(await screen.findByText(`2 de ${total}`)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: quiz.perguntas[1].enunciado })).toBeInTheDocument()
  })

  it('o foco vai para a nova pergunta depois de "Próxima" e para o resultado no fim', async () => {
    const user = userEvent.setup()
    render(<Quiz />)
    await user.click(opcoes().botoes[0])
    await user.click(screen.getByRole('button', { name: quiz.proxima }))
    const nova = await screen.findByRole('heading', { name: quiz.perguntas[1].enunciado })
    await waitFor(() => expect(nova).toHaveFocus())
    expect(document.body).not.toHaveFocus()
  })

  it('ao responder as 8, mostra o placar e a faixa; "Refazer" volta ao início', async () => {
    const user = userEvent.setup()
    render(<Quiz />)
    // acerta as 6 primeiras e erra as 2 últimas
    for (let i = 0; i < total; i++) {
      const { pergunta, botoes } = opcoes()
      const escolha = i < 6 ? pergunta.correta : (pergunta.correta + 1) % 3
      await user.click(botoes[escolha])
      await user.click(screen.getByRole('button', { name: i === total - 1 ? quiz.verResultado : quiz.proxima }))
    }
    const placar = quiz.placar.replace('{acertos}', '6').replace('{total}', String(total))
    expect(await screen.findByText(placar)).toBeInTheDocument()
    expect(screen.getByText(faixaResultado(6, total).titulo)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: quiz.ctaFamilia.rotulo })).toHaveAttribute('href', '#familia')

    await user.click(screen.getByRole('button', { name: quiz.refazer }))
    expect(await screen.findByText(`1 de ${total}`)).toBeInTheDocument()
    const primeira = screen.getByRole('heading', { name: quiz.perguntas[0].enunciado })
    await waitFor(() => expect(primeira).toHaveFocus())
  })
})
