import { describe, expect, it } from 'vitest'
import { equipe } from './equipe'
import { STATS } from './mv/stats'
import { quiz } from './quiz'
import { mitos } from './mitos'
import { relatos } from './relatos'
import type { Orgao } from './types'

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

  it('quiz tem 8 perguntas e cada uma tem explicação', () => {
    expect(quiz.perguntas).toHaveLength(8)
    for (const p of quiz.perguntas) {
      expect(p.explicacao.trim().length).toBeGreaterThan(20)
      expect(p.opcoes).toHaveLength(3)
      expect([0, 1, 2]).toContain(p.correta)
    }
  })

  it('mitos tem 8 itens com ao menos 2 verdades', () => {
    expect(mitos.itens).toHaveLength(8)
    expect(mitos.itens.filter((m) => m.tipo === 'verdade').length).toBeGreaterThanOrEqual(2)
  })

  it('relatos tem 6 itens cobrindo os 5 órgãos', () => {
    expect(relatos.itens).toHaveLength(6)
    const orgaos: Orgao[] = ['rim', 'coracao', 'figado', 'cornea', 'familia-doadora']
    for (const o of orgaos) {
      expect(relatos.itens.some((r) => r.orgao === o)).toBe(true)
    }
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
    expect(total).toBeGreaterThan(10)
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
