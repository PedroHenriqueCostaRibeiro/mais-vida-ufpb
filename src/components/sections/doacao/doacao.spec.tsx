import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  DONATION_SAFEGUARDS,
  DONATION_SAFEGUARDS_SPEECH,
  BRAIN_DEATH,
  BRAIN_DEATH_SECTION,
} from '../../../content/brainDeath'
import { PROTOCOL_SECTION, PROTOCOL_STEPS } from '../../../content/protocol'
import { diagnostico } from '../../../content/diagnostico'
import { morteEncefalica } from '../../../content/morteEncefalica'
import { BlocoDoacao } from './BlocoDoacao'

function reduzirMovimento() {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('reduce'),
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
}

function falarFalso() {
  const speak = vi.fn()
  class Fala {
    constructor(public text = '') {}
  }
  Object.defineProperty(window, 'speechSynthesis', {
    configurable: true,
    value: { speak, cancel() {}, getVoices: () => [], speaking: false },
  })
  vi.stubGlobal('SpeechSynthesisUtterance', Fala)
  return speak
}

afterEach(() => {
  vi.unstubAllGlobals()
  Reflect.deleteProperty(window, 'speechSynthesis')
})

describe('BlocoDoacao: quando doar', () => {
  it('tem a seção #processo-doacao com h2 e a subseção #quando-doar', () => {
    const { container } = render(<BlocoDoacao />)
    expect(container.querySelector('section#processo-doacao')).not.toBeNull()
    const sub = container.querySelector('#quando-doar')!
    expect(
      within(sub as HTMLElement).getByRole('heading', { level: 3, name: 'Quando um órgão pode ser doado?' }),
    ).toBeInTheDocument()
  })

  it('abertura: garantias numeradas antes do conceito, e o Ouvir lê todas', async () => {
    const speak = falarFalso()
    const { container } = render(<BlocoDoacao />)
    const sub = container.querySelector('#quando-doar') as HTMLElement
    const titulo = within(sub).getByRole('heading', { level: 4, name: DONATION_SAFEGUARDS.title })
    const lista = titulo.closest('div')!.parentElement!.querySelector('ol')!
    expect(
      within(lista)
        .getAllByRole('heading', { level: 5 })
        .map((h) => h.textContent),
    ).toEqual(DONATION_SAFEGUARDS.items.map((i) => i.title))
    const conceito = within(sub).getByRole('heading', { level: 4, name: BRAIN_DEATH_SECTION.title })
    expect(titulo.compareDocumentPosition(conceito) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    await userEvent.click(within(sub).getByRole('button', { name: DONATION_SAFEGUARDS.listenLabel }))
    expect(speak.mock.calls[0][0].text).toBe(DONATION_SAFEGUARDS_SPEECH)
  })

  it('conceito: definição com termos em negrito e Ouvir definição', async () => {
    const speak = falarFalso()
    render(<BlocoDoacao />)
    await userEvent.click(screen.getByRole('button', { name: BRAIN_DEATH.listenLabel }))
    expect(speak.mock.calls[0][0].text).toBe(BRAIN_DEATH.definition)
    expect(screen.getByText('parada completa e irreversível').tagName).toBe('STRONG')
  })

  it('tabela: th com scope e coluna ME destacada', () => {
    render(<BlocoDoacao />)
    const tabela = screen.getByRole('table')
    expect(tabela.querySelectorAll('th[scope="col"]')).toHaveLength(BRAIN_DEATH.comparison.columns.length)
    expect(tabela.querySelectorAll('th[scope="row"]')).toHaveLength(BRAIN_DEATH.comparison.rows.length)
    const destacadas = Array.from(tabela.querySelectorAll('[data-highlight="true"]'))
    expect(destacadas).toHaveLength(1 + BRAIN_DEATH.comparison.rows.length)
    expect(destacadas[0]).toHaveTextContent('Morte Encefálica (Óbito)')
  })

  it('cartões <dl> por coluna (telas estreitas)', () => {
    const { container } = render(<BlocoDoacao />)
    const cartoes = container.querySelectorAll('[data-comparison-card]')
    expect(cartoes).toHaveLength(3)
    expect(cartoes[0]).toHaveAttribute('data-highlight', 'true')
    expect(cartoes[1]).not.toHaveAttribute('data-highlight')
  })

  it('pré-requisitos: 4 cartões', () => {
    render(<BlocoDoacao />)
    for (const p of BRAIN_DEATH.prerequisites) expect(screen.getByText(p.title)).toBeInTheDocument()
  })

  it('protocolo em 4 etapas na ordem', () => {
    render(<BlocoDoacao />)
    expect(screen.getByText(PROTOCOL_SECTION.title)).toBeInTheDocument()
    const etapas = screen.getAllByTestId('protocol-step')
    expect(etapas.map((s) => within(s).getByRole('heading').textContent)).toEqual(PROTOCOL_STEPS.map((p) => p.title))
    const lista = etapas[0].closest('ol')!
    expect(Array.from(lista.children).map((c) => c.tagName)).toEqual(PROTOCOL_STEPS.map(() => 'LI'))
  })

  it('blocos do elio presentes', () => {
    render(<BlocoDoacao />)
    expect(screen.getByText('Por que o coração ainda bate?')).toBeInTheDocument()
    expect(screen.getByText(morteEncefalica.coracao.texto)).toBeInTheDocument()
    expect(screen.getByText('A família acompanha cada etapa')).toBeInTheDocument()
    expect(screen.getByText(diagnostico.destaqueFamilia.texto)).toBeInTheDocument()
  })

  it('com reduzir movimento: traçados estáticos e nada preso em opacidade 0', () => {
    reduzirMovimento()
    const { container } = render(<BlocoDoacao />)
    const tracos = screen.getAllByTestId('activity-path')
    expect(tracos).toHaveLength(3)
    tracos.forEach((p) => {
      expect(p).not.toHaveAttribute('style')
      expect(p).not.toHaveAttribute('stroke-dasharray')
    })
    const escondidos = [...container.querySelectorAll<HTMLElement>('*')].filter(
      (el) => el.style.opacity === '0' && !el.closest('[aria-hidden="true"]'),
    )
    expect(escondidos).toHaveLength(0)
    expect(container.querySelector('[style*="transform"]')).toBeNull()
  })

  it('sem speechSynthesis, nenhum botão Ouvir', () => {
    render(<BlocoDoacao />)
    expect(screen.queryByRole('button', { name: /Ouvir/ })).toBeNull()
  })
})
