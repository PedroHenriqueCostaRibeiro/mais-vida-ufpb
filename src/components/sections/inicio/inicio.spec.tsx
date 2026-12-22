import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from '../../hero/Hero'
import {
  FUNNEL_ITEMS,
  FUNNEL_SCALE,
  FUNNEL_SECTION,
  HERO,
  HERO_ACTIONS,
  IMPACT_SECTION,
  IMPACT_STATS,
  LIFE_IMPACT,
  REFUSAL_CALLOUT,
  TRANSPLANT_INTRO,
} from '../../../content/home'
import { DISCLAIMERS } from '../../../content/geral'
import { STATS } from '../../../content/stats'
import { STORIES } from '../../../content/stories'
import { formatarNumero, formatarPercentual } from '../../../lib/formatar'
import { CenarioNumeros } from './CenarioNumeros'
import { FunilDoacao } from './FunilDoacao'
import { OQueETransplante } from './OQueETransplante'
import { RecusaFamiliar } from './RecusaFamiliar'
import { VidasTransformadas } from './VidasTransformadas'

describe('Hero com o texto novo', () => {
  it('h1 com o título e o destaque em coral', () => {
    render(<Hero />)
    const h1 = screen.getByRole('heading', { level: 1 })
    expect(h1).toHaveTextContent(HERO.title)
    const destaque = within(h1).getByText(HERO.titleHighlight)
    expect(destaque.tagName).toBe('SPAN')
    expect(destaque.className).toMatch(/text-coral/)
  })

  it('tem Começar para #transplantes, sem selo nem botão Ouvir', () => {
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { speak() {}, cancel() {} } })
    render(<Hero />)
    expect(screen.getByRole('link', { name: HERO_ACTIONS.primary.label })).toHaveAttribute('href', '#transplantes')
    expect(screen.queryByRole('button', { name: 'Ouvir' })).toBeNull()
    expect(screen.queryByText('Informação segura, humana e acessível')).toBeNull()
    Reflect.deleteProperty(window, 'speechSynthesis')
  })

  it('mostra os três números; o do meio com a fila do rim (movimento reduzido)', () => {
    globalThis.__REDUCED_MOTION__ = true
    render(<Hero />)
    expect(screen.getByText(HERO.numbers[0].value)).toBeInTheDocument()
    expect(screen.getAllByText(formatarNumero(STATS.waitingListKidney2025.value)).length).toBeGreaterThan(0)
    expect(screen.getByText(HERO.numbers[2].value)).toBeInTheDocument()
    for (const n of HERO.numbers) expect(screen.getByText(n.label)).toBeInTheDocument()
  })
})

describe('OQueETransplante', () => {
  it('mostra o título, os 3 cartões e o link para #transplantes', () => {
    const { container } = render(<OQueETransplante />)
    expect(container.querySelector('#o-que-e')).not.toBeNull()
    expect(screen.getByRole('heading', { level: 2, name: TRANSPLANT_INTRO.title })).toBeInTheDocument()
    for (const c of TRANSPLANT_INTRO.cards) {
      expect(screen.getByRole('heading', { level: 3, name: c.title })).toBeInTheDocument()
      expect(screen.getByText(c.text)).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: TRANSPLANT_INTRO.link.label })).toHaveAttribute('href', '#transplantes')
  })
})

describe('CenarioNumeros', () => {
  it('mostra valor, rótulo e fonte de cada contador', () => {
    globalThis.__REDUCED_MOTION__ = true
    const { container } = render(<CenarioNumeros />)
    expect(container.querySelector('#numeros')).not.toBeNull()
    expect(screen.getByRole('heading', { level: 2, name: IMPACT_SECTION.title })).toBeInTheDocument()
    for (const id of IMPACT_STATS) {
      const s = STATS[id]
      expect(screen.getAllByText(formatarNumero(s.value, s.decimals)).length).toBeGreaterThan(0)
      expect(screen.getByText(s.label)).toBeInTheDocument()
      expect(screen.getAllByText(new RegExp(s.source.replace(/[()]/g, '\\$&'))).length).toBeGreaterThan(0)
    }
  })

  it('traz o cartão E na Paraíba? dentro de #numeros', () => {
    const { container } = render(<CenarioNumeros />)
    const secao = container.querySelector('#numeros') as HTMLElement
    expect(within(secao).getByRole('heading', { name: 'E na Paraíba?' })).toBeInTheDocument()
  })

  it('o cartão da Paraíba cita o Brasil pelo STATS e mostra a fonte de cada número', () => {
    globalThis.__REDUCED_MOTION__ = true
    render(<CenarioNumeros />)
    const cartao = screen.getByRole('article', { name: 'E na Paraíba?' })
    expect(within(cartao).getByText('doadores por milhão de habitantes (Brasil: 20,3)')).toBeInTheDocument()
    expect(within(cartao).getAllByText(/^Fonte: RBT\/ABTO/)).toHaveLength(4)
  })
})

describe('FunilDoacao', () => {
  it('mostra a frase de cada etapa, a escala e a fonte', () => {
    const { container } = render(<FunilDoacao />)
    expect(container.querySelector('#funil')).not.toBeNull()
    expect(screen.getByRole('heading', { level: 2, name: FUNNEL_SECTION.title })).toBeInTheDocument()
    for (const i of FUNNEL_ITEMS) {
      const v = STATS[i.statId].value
      const frase = `${formatarNumero(v)} ${i.label} (${formatarPercentual(v / STATS[i.base].value, 0)} ${i.baseLabel})`
      expect(screen.getByText(frase)).toBeInTheDocument()
    }
    expect(screen.getByText(FUNNEL_SCALE.label)).toBeInTheDocument()
    expect(screen.getByText(FUNNEL_SCALE.source)).toBeInTheDocument()
  })

  it('largura das barras é valor / potenciais doadores', () => {
    globalThis.__REDUCED_MOTION__ = true
    const { container } = render(<FunilDoacao />)
    const barras = container.querySelectorAll<HTMLElement>('[data-barra]')
    expect(barras).toHaveLength(FUNNEL_ITEMS.length)
    FUNNEL_ITEMS.forEach((i, k) => {
      const esperado = (STATS[i.statId].value / STATS.potentialDonors2024.value) * 100
      expect(parseFloat(barras[k].style.width)).toBeCloseTo(esperado, 1)
    })
  })
})

describe('RecusaFamiliar', () => {
  it('mostra o texto e o link para #como-ser-doador', () => {
    render(<RecusaFamiliar />)
    expect(screen.getByText(REFUSAL_CALLOUT.text)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: REFUSAL_CALLOUT.buttonLabel })).toHaveAttribute('href', '#como-ser-doador')
  })
})

describe('VidasTransformadas', () => {
  it('3 cartões com antes e depois, fonte, aviso e link para #relatos', () => {
    render(<VidasTransformadas />)
    expect(screen.getByRole('heading', { level: 2, name: LIFE_IMPACT.title })).toBeInTheDocument()
    const historias = LIFE_IMPACT.storyIds.map((id) => STORIES.find((s) => s.id === id)!)
    expect(historias).toHaveLength(3)
    for (const h of historias) {
      expect(screen.getByText(h.before)).toBeInTheDocument()
      expect(screen.getByText(h.after)).toBeInTheDocument()
      expect(
        screen.getAllByRole('link', { name: new RegExp(h.fonte.veiculo) }).map((a) => a.getAttribute('href')),
      ).toContain(h.fonte.url)
    }
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByText(DISCLAIMERS.storiesSource)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: LIFE_IMPACT.link.label })).toHaveAttribute('href', '#relatos')
  })
})

describe('movimento reduzido', () => {
  it('nenhum elemento fica com opacity 0', () => {
    globalThis.__REDUCED_MOTION__ = true
    const { container } = render(
      <>
        <Hero />
        <OQueETransplante />
        <CenarioNumeros />
        <FunilDoacao />
        <RecusaFamiliar />
        <VidasTransformadas />
      </>,
    )
    const ocultos = [...container.querySelectorAll<HTMLElement>('*')].filter((el) => el.style.opacity === '0')
    expect(ocultos).toHaveLength(0)
  })
})
