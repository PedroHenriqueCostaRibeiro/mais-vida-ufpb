import { describe, expect, it } from 'vitest'
import { equipe } from './equipe'
import { STATS } from './mv/stats'
import { MYTHS } from './mv/myths'
import { QUIZ } from './mv/quiz'
import { STORIES } from './mv/stories'

// Todos os módulos de conteúdo (menos tipos e testes), carregados de uma vez.
const modulos = import.meta.glob<Record<string, unknown>>(['./*.ts', './mv/*.ts', '!./*.spec.ts', '!./types.ts', '!./mv/types.ts'], {
  eager: true,
})

const FRASES_PROIBIDAS = ['documento oficial', 'segurança absoluta', '100%', 'protocolo cfm', 'zero risco']

function percorrer(valor: unknown, visitar: (v: unknown, caminho: string) => void, caminho = ''): void {
  visitar(valor, caminho)
  if (Array.isArray(valor)) {
    valor.forEach((v, i) => percorrer(v, visitar, `${caminho}[${i}]`))
  } else if (valor && typeof valor === 'object') {
    for (const [k, v] of Object.entries(valor)) percorrer(v, visitar, `${caminho}.${k}`)
  }
}

describe('conteúdo', () => {
  it('carrega os módulos de conteúdo', () => {
    expect(Object.keys(modulos).length).toBeGreaterThanOrEqual(12)
  })

  it('quiz tem 6 perguntas e cada uma tem explicação', () => {
    expect(QUIZ).toHaveLength(6)
    for (const p of QUIZ) expect(p.explanation.trim().length).toBeGreaterThan(20)
  })

  it('mitos tem 6 itens com ao menos 2 verdades', () => {
    expect(MYTHS).toHaveLength(6)
    expect(MYTHS.filter((m) => m.kind === 'verdade').length).toBeGreaterThanOrEqual(2)
  })

  it('relatos tem 6 itens', () => {
    expect(STORIES).toHaveLength(6)
  })

  it('nenhum texto contém frase proibida', () => {
    const achados: string[] = []
    for (const [arquivo, mod] of Object.entries(modulos)) {
      percorrer(mod, (v, caminho) => {
        if (typeof v !== 'string') return
        const t = v.toLowerCase()
        for (const f of FRASES_PROIBIDAS) if (t.includes(f)) achados.push(`${arquivo}${caminho}: "${f}"`)
      })
    }
    expect(achados).toEqual([])
  })

  it('todo Numero tem fonte com ano >= 2024', () => {
    const semFonte: string[] = []
    let total = 0
    for (const [arquivo, mod] of Object.entries(modulos)) {
      percorrer(mod, (v, caminho) => {
        if (!v || typeof v !== 'object' || Array.isArray(v)) return
        const o = v as Record<string, unknown>
        if (typeof o.valor !== 'number') return
        total++
        const fonte = o.fonte as { rotulo?: unknown; ano?: unknown } | undefined
        const ok =
          fonte && typeof fonte.rotulo === 'string' && fonte.rotulo.length > 0 && typeof fonte.ano === 'number' && fonte.ano >= 2024
        if (!ok) semFonte.push(`${arquivo}${caminho}`)
      })
    }
    expect(total).toBeGreaterThan(3)
    expect(semFonte).toEqual([])
  })

  it('todo Stat tem fonte e ano >= 2024', () => {
    expect(Object.keys(STATS).length).toBeGreaterThan(0)
    for (const s of Object.values(STATS)) {
      expect(s.source.length).toBeGreaterThan(0)
      expect(s.year).toBeGreaterThanOrEqual(2024)
    }
  })

  it('o parceiro é a Sociedade Paraibana de Nefrologia', () => {
    expect(equipe.parceiro).toBe('Sociedade Paraibana de Nefrologia')
    const achados: string[] = []
    for (const [arquivo, mod] of Object.entries(modulos)) {
      percorrer(mod, (v, caminho) => {
        if (typeof v === 'string' && v.includes('SBN – Regional')) achados.push(`${arquivo}${caminho}`)
      })
    }
    expect(achados).toEqual([])
  })
})
