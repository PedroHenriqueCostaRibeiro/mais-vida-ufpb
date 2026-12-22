import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { CREDITS, DISCLAIMERS } from './content/geral'

describe('App', () => {
  it('renderiza o título principal', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('os blocos aparecem na ordem pedida', () => {
    const { container } = render(<App />)
    const ordem = [
      'o-que-e',
      'numeros',
      'funil',
      // 'video-roteiro', // comentado em App.tsx até decidirmos o formato
      'transplantes',
      'rim',
      'processo-doacao',
      'relatos',
      'duvidas',
      'quiz',
      'sobre',
    ]
    const ids = [...container.querySelectorAll('main section[id]')].map((s) => s.id).filter((id) => ordem.includes(id))
    expect(ids).toEqual(ordem)
  })

  it('todo link interno aponta para um elemento que existe', () => {
    const { container } = render(<App />)
    const alvos = new Set(
      [...container.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')!).filter((h) => h.length > 1),
    )
    for (const h of alvos) expect(document.getElementById(h.slice(1)), h).not.toBeNull()
  })

  it('todo campo de texto tem borda com contraste de 3:1 (border-black/55)', () => {
    const { container } = render(<App />)
    const campos = [...container.querySelectorAll<HTMLInputElement>('input[type=text], input[type=search]')]
    expect(campos.length).toBeGreaterThan(0)
    const fracos = campos.filter((c) => !c.className.split(/\s+/).includes('border-black/55'))
    expect(fracos.map((c) => c.id || c.name || c.type)).toEqual([])
  })

  it('nenhum aviso promete que nada é armazenado', () => {
    const { container } = render(<App />)
    expect(container.textContent).not.toContain('nem armazenado')
  })

  it('nenhum link interno usa rota do mv', () => {
    const { container } = render(<App />)
    expect(container.querySelectorAll('a[href^="/"]')).toHaveLength(0)
  })

  it('com movimento reduzido nada em main fica com opacity 0 ou transform inline', () => {
    globalThis.__REDUCED_MOTION__ = true
    const { container } = render(<App />)
    const main = container.querySelector('main')!
    const presos = [...main.querySelectorAll<HTMLElement>('*')].filter(
      (el) => el.style.opacity === '0' || el.style.transform !== '',
    )
    expect(presos.map((el) => el.outerHTML.slice(0, 80))).toEqual([])
  })

  it('menu tem os 7 links na ordem (rótulo curto "Doação" para caber em 1024px)', () => {
    render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' })
    const esperado = [
      ['Transplantes', '#transplantes'],
      ['Rim', '#rim'],
      ['Doação', '#processo-doacao'],
      ['Relatos', '#relatos'],
      ['Dúvidas', '#duvidas'],
      ['Quiz', '#quiz'],
      ['Sobre', '#sobre'],
    ]
    const links = within(nav)
      .getAllByRole('link')
      .filter((a) =>
        esperado.some(
          ([, h]) => a.getAttribute('href') === h && a.textContent === esperado.find(([, x]) => x === h)![0],
        ),
      )
    expect(links.map((a) => [a.textContent, a.getAttribute('href')])).toEqual(esperado)
  })

  it('rodapé: créditos, avisos e parceiro', () => {
    render(<App />)
    const rodape = screen.getByRole('contentinfo')
    for (const c of CREDITS) expect(rodape).toHaveTextContent(c)
    expect(rodape).toHaveTextContent(DISCLAIMERS.medical)
    expect(rodape).toHaveTextContent(
      'O que você digita nos formulários não sai deste aparelho. O site guarda só o tamanho de letra escolhido. O tradutor VLibras, do gov.br, guarda as próprias preferências e, quando você o usa, envia o texto escolhido para tradução.',
    )
    expect(rodape).toHaveTextContent(DISCLAIMERS.privacySite)
    expect(rodape).toHaveTextContent('Sociedade Paraibana de Nefrologia')
  })
})
