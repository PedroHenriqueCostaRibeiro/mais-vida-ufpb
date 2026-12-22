import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { equipe } from './equipe'
import { RELATOS_PUBLICADOS } from './relatosPublicados'
import { site } from './site'
import { STATS, razao } from './stats'
import { MYTHS } from './myths'
import { QUIZ } from './quiz'
import { GRATITUDE_LETTERS, STORIES } from './stories'

// Todos os módulos de conteúdo (menos tipos e testes), carregados de uma vez.
const modulos = import.meta.glob<Record<string, unknown>>(['./*.ts', '!./*.spec.ts', '!./types.ts'], {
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

  it('relatos tem 6 itens reais, cada um com fonte (veículo, MM/AAAA e link https)', () => {
    expect(STORIES).toHaveLength(6)
    expect(new Set(STORIES.map((s) => s.id)).size).toBe(6)
    for (const s of [...STORIES.map((x) => x.fonte), ...GRATITUDE_LETTERS.map((c) => c.fonte)]) {
      expect(s.veiculo.trim()).not.toBe('')
      expect(s.data).toMatch(/^(0[1-9]|1[0-2])\/20\d{2}$/)
      expect(s.url).toMatch(/^https:\/\//)
    }
  })

  it('cartas de gratidão: trecho literal com menos de 15 palavras', () => {
    expect(GRATITUDE_LETTERS.length).toBeGreaterThan(0)
    for (const c of GRATITUDE_LETTERS) expect(c.trecho.trim().split(/\s+/).length).toBeLessThan(15)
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

  it('heroPaineis.ts e rim.ts não digitam números: leem STATS', () => {
    for (const arquivo of ['src/content/heroPaineis.ts', 'src/content/rim.ts']) {
      expect(readFileSync(arquivo, 'utf8')).not.toMatch(/valor:\s*\d/)
    }
    expect(readFileSync('src/content/heroPaineis.ts', 'utf8')).not.toMatch(/Brasil: \d/)
  })

  it('todo Stat tem year >= 2024 e source não vazio', () => {
    expect(Object.keys(STATS).length).toBeGreaterThan(0)
    for (const s of Object.values(STATS)) {
      expect(s.source.length).toBeGreaterThan(0)
      expect(s.year).toBeGreaterThanOrEqual(2024)
    }
  })

  it('site.ts não digita ano nem fonte dos números do hero: lê STATS', () => {
    const texto = readFileSync('src/content/site.ts', 'utf8')
    expect(texto).not.toMatch(/RBT\/ABTO/)
    expect(texto).not.toMatch(/em 20\d\d/)
    expect(site.hero.painelDados.titulo).toBe('Transplantes de rim em 2025')
    expect(site.hero.painelDados.fonte).toBe('Fonte: RBT/ABTO 2025')
    expect(site.hero.painelFlor.recusaTexto).toBe('quase metade das famílias disse não em 2025')
    expect(site.hero.painelFlor.recusaFonte).toBe('RBT/ABTO 2025')
  })

  it('variação do rim calculada pela série da RBT 2025', () => {
    expect(site.hero.painelDados.variacao).toBe('+5,9% vs 2024')
  })

  it('rim 2025 = doador falecido + doador vivo', () => {
    expect(STATS.kidneyTransplantsDeceased2025.value + STATS.kidneyTransplantsLiving2025.value).toBe(
      STATS.kidneyTransplants2025.value,
    )
  })

  it('recusa de 2025 calculada', () => {
    expect(Math.round(razao('familyRefusals2025', 'familyInterviews2025') * 100)).toBe(45)
    expect(STATS.familyRefusals2025.label).toBe('recusas familiares em 2025 (45% das entrevistas)')
  })

  it('a Paraíba cita o Brasil pelo mesmo número de STATS', () => {
    expect(STATS.pbEffectiveDonorsPmp2025.label).toBe('doadores por milhão de habitantes (Brasil: 20,3)')
  })

  it('site.ts não tem percentual escrito à mão', () => {
    expect(readFileSync('src/content/site.ts', 'utf8')).not.toMatch(/\d\s?%/)
  })

  it('relatos publicados: 3 itens, trechos curtos e links https', () => {
    expect(RELATOS_PUBLICADOS).toHaveLength(3)
    expect(new Set(RELATOS_PUBLICADOS.map((r) => r.id)).size).toBe(3)
    for (const r of RELATOS_PUBLICADOS) {
      expect(r.trecho.trim().split(/\s+/).length).toBeLessThan(15)
      expect(r.url).toMatch(/^https:\/\//)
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
