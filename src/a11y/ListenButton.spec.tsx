import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { SITE_SUMMARY } from '../content/geral'
import { Nav } from '../components/layout/Nav'
import { ListenButton } from './ListenButton'

class FakeUtterance {
  text: string
  lang = ''
  voice: unknown = null
  onend: (() => void) | null = null
  onerror: (() => void) | null = null
  constructor(text = '') {
    this.text = text
  }
}

function instalarFala() {
  const speak = vi.fn()
  const cancel = vi.fn()
  Object.defineProperty(window, 'speechSynthesis', {
    value: { speak, cancel, getVoices: () => [], speaking: false },
    configurable: true,
    writable: true,
  })
  Object.defineProperty(window, 'SpeechSynthesisUtterance', {
    value: FakeUtterance,
    configurable: true,
    writable: true,
  })
  return { speak, cancel }
}

afterEach(() => {
  cleanup()
  delete (window as unknown as Record<string, unknown>).speechSynthesis
})

describe('ListenButton', () => {
  it('sem speechSynthesis o botão não aparece', () => {
    render(<ListenButton text="Olá" />)
    expect(screen.queryByRole('button', { name: 'Ouvir' })).toBeNull()
  })

  it('com rótulo curto, mostra os dois textos (um por largura de tela) e mantém o nome completo', async () => {
    instalarFala()
    render(<ListenButton text="Olá" label="Ouvir resumo" rotuloCurto="Ouvir" />)
    const botao = screen.getByRole('button', { name: 'Ouvir resumo' })
    expect(within(botao).getByText('Ouvir')).toHaveClass('sm:hidden')
    expect(within(botao).getByText('Ouvir resumo')).toHaveClass('max-sm:hidden')
    await userEvent.click(botao)
    expect(screen.getByRole('button', { name: 'Parar' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('fala em pt-BR o texto dado', async () => {
    const { speak } = instalarFala()
    render(<ListenButton text="Olá" />)
    await userEvent.click(screen.getByRole('button', { name: 'Ouvir' }))
    const u = speak.mock.calls[0][0]
    expect(u.lang).toBe('pt-BR')
    expect(u.text).toBe('Olá')
    const parar = screen.getByRole('button', { name: 'Parar' })
    expect(parar).toHaveAttribute('aria-pressed', 'true')
  })

  it('começar outro Ouvir devolve o primeiro a "Ouvir"', async () => {
    instalarFala()
    render(
      <>
        <ListenButton text="a" label="Ouvir A" />
        <ListenButton text="b" label="Ouvir B" />
      </>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Ouvir A' }))
    await userEvent.click(screen.getByRole('button', { name: 'Ouvir B' }))
    expect(screen.getByRole('button', { name: 'Ouvir A' })).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByRole('button', { name: 'Parar' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('Ouvir resumo no menu lê SITE_SUMMARY', async () => {
    const { speak } = instalarFala()
    render(<Nav />)
    await userEvent.click(screen.getAllByRole('button', { name: 'Ouvir resumo' })[0])
    expect(speak.mock.calls[0][0].text).toBe(SITE_SUMMARY)
  })

  it('fechar o menu do celular enquanto o resumo fala não corta a voz; ao reabrir dá para parar', async () => {
    const { speak, cancel } = instalarFala()
    render(<Nav />)
    await userEvent.click(screen.getByRole('button', { name: 'Abrir menu' }))
    const menu = document.getElementById('menu-movel')!
    await userEvent.click(within(menu).getByRole('button', { name: 'Ouvir resumo' }))
    expect(speak).toHaveBeenCalledTimes(1)
    cancel.mockClear()

    await userEvent.click(screen.getByRole('button', { name: 'Fechar menu' }))
    await waitFor(() => expect(document.getElementById('menu-movel')).toBeNull())
    expect(cancel).not.toHaveBeenCalled()

    await userEvent.click(screen.getByRole('button', { name: 'Abrir menu' }))
    const reaberto = document.getElementById('menu-movel')!
    const parar = within(reaberto).getByRole('button', { name: 'Parar' })
    expect(parar).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(parar)
    expect(cancel).toHaveBeenCalledTimes(1)
    expect(within(reaberto).getByRole('button', { name: 'Ouvir resumo' })).toHaveAttribute('aria-pressed', 'false')
  })
})
