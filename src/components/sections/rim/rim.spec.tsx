import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { DIALYSIS_SCHEDULE, KIDNEY, KIDNEY_SECTION, WEEK_COPY } from '../../../content/kidney'
import { KIDNEY_QUEUE_PHRASE } from '../../../content/stats'
import { rim } from '../../../content/rim'
import { BlocoRim } from './BlocoRim'
import { RimFiltro } from './RimFiltro'
import { SemanaHemodialise } from './SemanaHemodialise'

function reduzirMovimento() {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('reduce'),
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
}

afterEach(() => {
  vi.unstubAllGlobals()
  Reflect.deleteProperty(window, 'speechSynthesis')
})

describe('BlocoRim', () => {
  it('tem a seção #rim com o h2 do bloco', () => {
    const { container } = render(<BlocoRim />)
    expect(container.querySelector('section#rim')).not.toBeNull()
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
  })

  it('DRC: parágrafos com o número da fila', () => {
    render(<BlocoRim />)
    const fila = screen.getByText((_, el) => el?.tagName === 'P' && el.textContent === KIDNEY.ckdParagraphs[2])
    expect(fila.textContent).toContain(KIDNEY_QUEUE_PHRASE)
    for (const p of KIDNEY.ckdParagraphs.slice(0, 2)) expect(screen.getByText(p)).toBeInTheDocument()
  })

  it('DRC: Ouvir lê os parágrafos juntos', async () => {
    const speak = vi.fn()
    class Fala {
      constructor(public text = '') {}
    }
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: { speak, cancel() {}, getVoices: () => [], speaking: false },
    })
    vi.stubGlobal('SpeechSynthesisUtterance', Fala)
    const { container } = render(<BlocoRim />)
    await userEvent.click(
      within(container.querySelector('#rim') as HTMLElement).getByRole('button', { name: KIDNEY.listenLabel }),
    )
    expect(speak.mock.calls[0][0].text).toBe(KIDNEY.ckdParagraphs.join(' '))
    expect(screen.getByText(KIDNEY_SECTION.eyebrow!)).toBeInTheDocument()
  })

  it('compatibilidade: 3 etapas na ordem ABO → HLA → Prova cruzada', () => {
    render(<BlocoRim />)
    const etapas = screen.getAllByTestId('compat-step')
    expect(etapas.map((s) => within(s).getByRole('heading').textContent)).toEqual(
      KIDNEY.compatibility.steps.map((s) => s.title),
    )
    expect(etapas.map((s) => within(s).getByText(/^Etapa/).textContent)).toEqual([
      'Etapa 1 · ABO',
      'Etapa 2 · HLA',
      'Etapa 3 · Prova cruzada',
    ])
  })

  it('tabela hemodiálise × transplante: th com scope e transplante destacado', () => {
    render(<BlocoRim />)
    const tabela = screen.getByRole('table', { name: KIDNEY.comparisonTitle })
    expect(
      within(tabela)
        .getAllByRole('columnheader')
        .map((c) => c.textContent),
    ).toEqual(KIDNEY.comparisonColumns)
    expect(tabela.querySelectorAll('th[scope="col"]')).toHaveLength(3)
    expect(tabela.querySelectorAll('th[scope="row"]')).toHaveLength(KIDNEY.comparison.length)
    const destacados = [...tabela.querySelectorAll('[data-highlight="true"]')].map((c) => c.textContent)
    expect(destacados).toEqual([KIDNEY.comparisonColumns[2], ...KIDNEY.comparison.map((r) => r.transplant)])
  })

  it('semana da hemodiálise soma as horas', async () => {
    render(<BlocoRim />)
    const total = DIALYSIS_SCHEDULE.sessionsPerWeek * DIALYSIS_SCHEDULE.hoursPerSession
    expect(total).toBe(12)
    expect(screen.getByText(WEEK_COPY.dialysisSummary)).toHaveTextContent(`${total} horas`)
    await userEvent.click(screen.getByRole('tab', { name: WEEK_COPY.transplantLabel }))
    expect(screen.getByText(/Nenhuma hora presa à máquina/)).toBeInTheDocument()
  })

  it('blocos do elio: tipos de diálise e origem dos rins', () => {
    render(<BlocoRim />)
    expect(screen.getByRole('heading', { level: 3, name: 'Os tipos de diálise' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: rim.doadores.titulo })).toBeInTheDocument()
    expect(screen.getByText('5.844')).toBeInTheDocument()
    expect(screen.getByText('853')).toBeInTheDocument()
  })

  it('ordem das subseções', () => {
    const { container } = render(<BlocoRim />)
    const h3 = [...container.querySelectorAll('#rim h3')].map((h) => h.textContent)
    expect(h3).toEqual([
      KIDNEY_SECTION.title,
      rim.dialise.titulo,
      KIDNEY.compatibility.title,
      KIDNEY.comparisonTitle,
      rim.doadores.titulo,
    ])
  })
})

describe('SemanaHemodialise', () => {
  it('blocos só nos dias de sessão e frase com os dias para leitores de tela', async () => {
    reduzirMovimento()
    const { container } = render(<SemanaHemodialise />)
    const grade = container.querySelector('ol') as HTMLElement
    expect(grade).toHaveAttribute('aria-hidden', 'true')
    expect(grade.parentElement?.className).toContain('min-w-[560px]')
    expect(grade.closest('.overflow-x-auto')).not.toBeNull()
    const dias = [...grade.querySelectorAll('li')]
    expect(dias.map((li) => li.textContent?.slice(0, 3))).toEqual(['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'])
    expect(dias.map((li) => li.querySelector('[data-session]') !== null)).toEqual([
      true,
      false,
      true,
      false,
      true,
      false,
      false,
    ])
    expect(screen.getByText(WEEK_COPY.dialysisDays)).toHaveClass('sr-only')

    await userEvent.click(screen.getByRole('tab', { name: WEEK_COPY.transplantLabel }))
    expect(container.querySelectorAll('[data-session]')).toHaveLength(0)
    expect(screen.getByText(WEEK_COPY.transplantDays)).toHaveClass('sr-only')
  })
})

describe('RimFiltro', () => {
  it('rótulos em HTML, fora da árvore de acessibilidade; com movimento reduzido mostra o quadro estático', () => {
    reduzirMovimento()
    const { container } = render(<RimFiltro />)
    for (const t of Object.values(KIDNEY.filter.labels)) {
      const el = screen.getByText(t)
      expect(el.closest('svg')).toBeNull()
      expect(el.closest('[aria-hidden="true"]')).not.toBeNull()
    }
    expect(container.querySelectorAll('svg text')).toHaveLength(0)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText(KIDNEY.filter.caption).tagName).toBe('FIGCAPTION')
    const particulas = [...container.querySelectorAll('[data-particle]')]
    expect(new Set(particulas.map((p) => p.getAttribute('data-particle')))).toEqual(new Set(['cell', 'toxin', 'water']))
    for (const p of particulas) {
      expect(p).toHaveAttribute('transform')
      expect(p).not.toHaveAttribute('style')
    }
  })
})
