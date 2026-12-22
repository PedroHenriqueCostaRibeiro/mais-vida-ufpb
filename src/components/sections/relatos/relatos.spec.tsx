import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MotionGlobalConfig } from 'motion/react'
import { afterEach, describe, expect, it } from 'vitest'
import { DISCLAIMERS } from '../../../content/geral'
import { RELATOS_PUBLICADOS } from '../../../content/relatosPublicados'
import { GRATITUDE_LETTERS, STORIES, STORIES_COPY } from '../../../content/stories'
import { BlocoRelatos } from './BlocoRelatos'

afterEach(() => {
  MotionGlobalConfig.skipAnimations = true
  Reflect.deleteProperty(window, 'speechSynthesis')
})

describe('BlocoRelatos', () => {
  it('tem a seção #relatos com o h2 do bloco', () => {
    const { container } = render(<BlocoRelatos />)
    expect(container.querySelector('section#relatos')).not.toBeNull()
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)
  })

  it('filtro por órgão e aviso de relatos reais', async () => {
    render(<BlocoRelatos />)
    expect(screen.getAllByText(DISCLAIMERS.storiesSource)).toHaveLength(1)
    expect(screen.getAllByRole('article')).toHaveLength(STORIES.length)
    await userEvent.click(screen.getByRole('button', { name: 'Rim' }))
    const rins = STORIES.filter((s) => s.organ === 'rim')
    expect(screen.getAllByRole('article')).toHaveLength(rins.length)
    expect(screen.getByRole('button', { name: 'Rim' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('status')).toHaveTextContent(STORIES_COPY.shownCount(rins.length))
    expect(screen.getByText(`Rim · ${STORIES_COPY.livingDonorSuffix}`)).toBeInTheDocument()
  })

  it('cada relato traz o link da matéria de origem em nova aba', () => {
    render(<BlocoRelatos />)
    for (const s of STORIES) {
      const cartao = screen.getByRole('heading', { level: 4, name: s.name }).closest('article') as HTMLElement
      const link = within(cartao).getByRole('link', { name: new RegExp(s.fonte.veiculo) })
      expect(link).toHaveAttribute('href', s.fonte.url)
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('cartas de gratidão: trecho, autor e link para a fonte, sem botão de escrita', () => {
    const { container } = render(<BlocoRelatos />)
    const cartas = within(container.querySelector('#cartas') as HTMLElement).getAllByRole('figure')
    expect(cartas).toHaveLength(GRATITUDE_LETTERS.length)
    GRATITUDE_LETTERS.forEach((c, i) => {
      expect(cartas[i]).toHaveTextContent(c.trecho)
      expect(cartas[i]).toHaveTextContent(c.autor)
      expect(within(cartas[i]).getByRole('link', { name: new RegExp(c.fonte.veiculo) })).toHaveAttribute(
        'href',
        c.fonte.url,
      )
    })
    expect(screen.getByText(STORIES_COPY.lettersReality)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Escrever carta/ })).toBeNull()
  })

  it('relatos publicados: trecho em blockquote e link para a fonte em nova aba', () => {
    const { container } = render(<BlocoRelatos />)
    for (const r of RELATOS_PUBLICADOS) {
      const citacao = [...container.querySelectorAll('blockquote')].find((b) => b.textContent?.includes(r.trecho))
      expect(citacao).toBeDefined()
      const figura = citacao!.closest('figure') as HTMLElement
      const link = within(figura).getByRole('link', { name: new RegExp(r.veiculo) })
      expect(link).toHaveAttribute('href', r.url)
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
      expect(link).toHaveTextContent('(abre em nova aba)')
    }
  })

  it('o cartão que sai fica aria-hidden e inert logo após o clique', async () => {
    MotionGlobalConfig.skipAnimations = false // a saída precisa durar para ser observada
    render(<BlocoRelatos />)
    await userEvent.click(screen.getByRole('button', { name: 'Córnea' }))
    const corneas = STORIES.filter((s) => s.organ === 'cornea').length
    expect(document.querySelectorAll('article[inert][aria-hidden="true"]').length).toBe(STORIES.length - corneas)
    expect(screen.getAllByRole('article')).toHaveLength(corneas)
  })

  it('Ouvir lê antes e depois do relato e some sem speechSynthesis', async () => {
    const { unmount } = render(<BlocoRelatos />)
    expect(screen.queryByRole('button', { name: 'Ouvir' })).toBeNull()
    unmount()
    Object.defineProperty(window, 'speechSynthesis', {
      value: { speak() {}, cancel() {}, getVoices: () => [], speaking: false },
      configurable: true,
      writable: true,
    })
    Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: class {}, configurable: true, writable: true })
    render(<BlocoRelatos />)
    expect(screen.getAllByRole('button', { name: 'Ouvir' })).toHaveLength(STORIES.length)
  })
})
