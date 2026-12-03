import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { STORYBOARD } from '../../../content/mv/storyboard'
import { STORYBOARD_PLAYER, STORYBOARD_SECTION } from '../../../content/mv/home'
import { VideoRoteiro } from './VideoRoteiro'

function installSpeechMock() {
  const speak = vi.fn()
  const cancel = vi.fn()
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    value: { speak, cancel, getVoices: () => [] },
  })
  vi.stubGlobal(
    'SpeechSynthesisUtterance',
    class {
      lang = ''
      voice: unknown = null
      onend: (() => void) | null = null
      onerror: (() => void) | null = null
      constructor(public text: string) {}
    },
  )
  return { speak, cancel }
}

function mockReducedMotion(matches: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: matches && query.includes('reduce'),
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
}

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  Reflect.deleteProperty(window, 'speechSynthesis')
})

describe('VideoRoteiro', () => {
  it('é a seção #video-roteiro com o título do mv', () => {
    const { container } = render(<VideoRoteiro />)
    expect(container.querySelector('section#video-roteiro')).not.toBeNull()
    expect(screen.getByRole('heading', { level: 2, name: STORYBOARD_SECTION.title })).toBeInTheDocument()
  })

  it('navega por capítulos', async () => {
    render(<VideoRoteiro />)
    expect(screen.getByRole('button', { name: '1. Transplante' })).toHaveAttribute('aria-current', 'step')
    await userEvent.click(screen.getByRole('button', { name: 'Próximo' }))
    expect(screen.getByRole('heading', { name: STORYBOARD[1].title })).toBeInTheDocument()
    expect(screen.getByText(STORYBOARD[1].caption)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: `2. ${STORYBOARD[1].label}` })).toHaveAttribute('aria-current', 'step')
    expect(screen.getByRole('button', { name: '1. Transplante' })).not.toHaveAttribute('aria-current')
  })

  it('Anterior/Próximo nas pontas ficam aria-disabled e não perdem o foco', async () => {
    render(<VideoRoteiro />)
    const prev = screen.getByRole('button', { name: 'Anterior' })
    const next = screen.getByRole('button', { name: 'Próximo' })
    expect(prev).toHaveAttribute('aria-disabled', 'true')
    next.focus()
    for (let i = 1; i < STORYBOARD.length; i++) await userEvent.keyboard('{Enter}')
    expect(screen.getByRole('heading', { name: STORYBOARD.at(-1)!.title })).toBeInTheDocument()
    expect(next).toHaveAttribute('aria-disabled', 'true')
    expect(next).toBeEnabled()
    expect(document.activeElement).toBe(next)
    await userEvent.keyboard('{Enter}')
    expect(screen.getByRole('heading', { name: STORYBOARD.at(-1)!.title })).toBeInTheDocument()
    prev.focus()
    for (let i = 1; i < STORYBOARD.length; i++) await userEvent.keyboard('{Enter}')
    expect(screen.getByRole('heading', { name: STORYBOARD[0].title })).toBeInTheDocument()
    expect(document.activeElement).toBe(prev)
  })

  it('legenda visível e nota de Libras', () => {
    render(<VideoRoteiro />)
    expect(screen.getByText(STORYBOARD[0].caption)).toBeInTheDocument()
    expect(screen.getByText(STORYBOARD_PLAYER.librasNote)).toBeInTheDocument()
  })

  it('a barra de progresso tem um elemento por capítulo', () => {
    const { container } = render(<VideoRoteiro />)
    expect(container.querySelectorAll('[data-progress-segment]')).toHaveLength(STORYBOARD.length)
  })

  it('Assistir avança sozinho após durationSec e para no último', () => {
    vi.useFakeTimers()
    render(<VideoRoteiro />)
    act(() => screen.getByRole('button', { name: 'Assistir' }).click())
    act(() => vi.advanceTimersByTime(STORYBOARD[0].durationSec * 1000 - 400))
    expect(screen.getByRole('heading', { name: STORYBOARD[0].title })).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(400))
    expect(screen.getByRole('heading', { name: STORYBOARD[1].title })).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(STORYBOARD.slice(1).reduce((s, c) => s + c.durationSec * 1000, 0) + 5000))
    expect(screen.getByRole('heading', { name: STORYBOARD.at(-1)!.title })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Assistir' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('sem speechSynthesis a opção de narração não aparece', () => {
    render(<VideoRoteiro />)
    expect(screen.queryByRole('checkbox', { name: 'Narração (pt-BR)' })).toBeNull()
  })

  it('narração lê o capítulo exibido e para ao desligar', async () => {
    const { speak, cancel } = installSpeechMock()
    render(<VideoRoteiro />)
    const narracao = screen.getByRole('checkbox', { name: 'Narração (pt-BR)' })
    await userEvent.click(narracao)
    expect(speak).toHaveBeenCalledTimes(1)
    expect(speak.mock.calls[0][0]).toMatchObject({ text: STORYBOARD[0].text, lang: 'pt-BR' })
    await userEvent.click(screen.getByRole('button', { name: 'Próximo' }))
    expect(speak).toHaveBeenCalledTimes(2)
    expect(speak.mock.calls[1][0].text).toBe(STORYBOARD[1].text)
    cancel.mockClear()
    await userEvent.click(narracao)
    expect(cancel).toHaveBeenCalled()
    await userEvent.click(screen.getByRole('button', { name: 'Próximo' }))
    expect(speak).toHaveBeenCalledTimes(2)
  })

  it('com movimento reduzido não mostra Assistir/Pausar, mas Anterior/Próximo e capítulos seguem', async () => {
    mockReducedMotion(true)
    render(<VideoRoteiro />)
    expect(screen.queryByRole('button', { name: 'Assistir' })).toBeNull()
    expect(screen.queryByRole('button', { name: 'Pausar' })).toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'Próximo' }))
    expect(screen.getByRole('heading', { name: STORYBOARD[1].title })).toBeInTheDocument()
    await userEvent.click(within(screen.getByRole('list', { name: 'Capítulos' })).getAllByRole('button')[0])
    expect(screen.getByRole('heading', { name: STORYBOARD[0].title })).toBeInTheDocument()
  })
})
