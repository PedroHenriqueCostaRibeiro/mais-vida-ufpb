import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { QUIZ, QUIZ_RESULT_MESSAGES } from '../../../content/mv/quiz'
import { BlocoQuiz } from './BlocoQuiz'

const confetti = vi.hoisted(() => vi.fn())
vi.mock('canvas-confetti', () => ({ default: confetti }))

afterEach(() => {
  globalThis.__REDUCED_MOTION__ = false
  confetti.mockClear()
})

async function responderTudoCerto(user: ReturnType<typeof userEvent.setup>) {
  for (let i = 0; i < QUIZ.length; i++) {
    await user.click(await screen.findByRole('button', { name: QUIZ[i].options[QUIZ[i].correctIndex] }))
    await user.click(screen.getByRole('button', { name: i < QUIZ.length - 1 ? 'Próxima pergunta' : 'Ver resultado' }))
  }
}

describe('BlocoQuiz', () => {
  it('erro mostra feedback de erro, nunca elogio', async () => {
    const user = userEvent.setup()
    render(<BlocoQuiz />)
    const q = QUIZ[0]
    const errada = q.options.findIndex((_, j) => j !== q.correctIndex)
    await user.click(screen.getByRole('button', { name: q.options[errada] }))
    expect(screen.getByText('Resposta incorreta')).toBeInTheDocument()
    expect(screen.queryByText(/muito bem|resposta correta/i)).toBeNull()
    expect(screen.getByText(`A resposta certa é: ${q.options[q.correctIndex]}`)).toBeInTheDocument()
  })

  it('clique duplo conta uma vez; 6 de 6 no fim; refazer', async () => {
    globalThis.__REDUCED_MOTION__ = true
    const user = userEvent.setup()
    render(<BlocoQuiz />)
    for (let i = 0; i < 6; i++) {
      await user.dblClick(await screen.findByRole('button', { name: QUIZ[i].options[QUIZ[i].correctIndex] }))
      expect(screen.getByText(`Acertos: ${i + 1}`)).toBeInTheDocument()
      await user.click(screen.getByRole('button', { name: i < 5 ? 'Próxima pergunta' : 'Ver resultado' }))
    }
    expect(screen.getByText('6 de 6')).toBeInTheDocument()
    expect(screen.getByText(QUIZ_RESULT_MESSAGES[6])).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Refazer quiz' }))
    expect(screen.getByText('Pergunta 1 de 6')).toBeInTheDocument()
  })

  it('feedback vira a descrição do botão de avançar, que recebe o foco', async () => {
    const user = userEvent.setup()
    render(<BlocoQuiz />)
    const q = QUIZ[0]
    const errada = q.options.findIndex((_, j) => j !== q.correctIndex)
    await user.click(screen.getByRole('button', { name: q.options[errada] }))
    const proxima = screen.getByRole('button', { name: 'Próxima pergunta' })
    expect(proxima).toHaveFocus()
    expect(proxima).toHaveAccessibleDescription(/Resposta incorreta/)
    expect(proxima).toHaveAccessibleDescription(expect.stringContaining(q.explanation))
    expect(screen.getByText(q.explanation).closest('[role="status"], [aria-live]')).toBeNull()
  })

  it('confete com as cores do elio no resultado alto', async () => {
    const user = userEvent.setup()
    render(<BlocoQuiz />)
    await responderTudoCerto(user)
    await waitFor(() => expect(confetti).toHaveBeenCalledTimes(1))
    expect(confetti.mock.calls[0][0].colors).toEqual(['#f8533f', '#7a5cf0', '#fb7565'])
  })

  it('sem confete com movimento reduzido', async () => {
    globalThis.__REDUCED_MOTION__ = true
    render(<BlocoQuiz />)
    await responderTudoCerto(userEvent.setup())
    expect(screen.getByText('6 de 6')).toBeInTheDocument()
    await new Promise((r) => setTimeout(r, 50))
    expect(confetti).not.toHaveBeenCalled()
  })

  it('resultado leva a #como-ser-doador', async () => {
    globalThis.__REDUCED_MOTION__ = true
    const user = userEvent.setup()
    render(<BlocoQuiz />)
    await responderTudoCerto(user)
    expect(screen.getByRole('link', { name: /Avisar minha família/ })).toHaveAttribute('href', '#como-ser-doador')
  })

  it('é a seção #quiz com um h2', () => {
    const { container } = render(<BlocoQuiz />)
    expect(container.querySelector('section#quiz')).not.toBeNull()
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)
  })
})
