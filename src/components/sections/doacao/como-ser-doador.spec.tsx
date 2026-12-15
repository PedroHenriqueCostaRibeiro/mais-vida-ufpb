import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { familia } from '../../../content/familia'
import { BRAZIL_LISTEN_LABEL, BRAZIL_SPEECH } from '../../../content/brazil'
import { DONOR_PAGE_SHORTCUTS } from '../../../content/navigation'
import { buildFamilyMessage, buildWhatsAppUrl } from '../../../lib/whatsapp'
import { ComoSerDoador } from './ComoSerDoador'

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

const clipboardOriginal = Object.getOwnPropertyDescriptor(navigator, 'clipboard')

beforeEach(() => {
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: vi.fn(async () => {}) },
  })
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  Reflect.deleteProperty(window, 'speechSynthesis')
  if (clipboardOriginal) Object.defineProperty(navigator, 'clipboard', clipboardOriginal)
  else Reflect.deleteProperty(navigator, 'clipboard')
})

describe('ComoSerDoador', () => {
  it('atalhos do topo levam a #como-funciona e #termo', () => {
    render(<ComoSerDoador />)
    const nav = screen.getByRole('navigation', { name: DONOR_PAGE_SHORTCUTS.label })
    for (const link of DONOR_PAGE_SHORTCUTS.links) {
      expect(within(nav).getByRole('link', { name: link.label })).toHaveAttribute('href', link.to)
    }
    expect(within(nav).getAllByRole('link')).toHaveLength(2)
  })

  it('tem a subseção #como-ser-doador (h3) e #como-funciona', () => {
    const { container } = render(<ComoSerDoador />)
    const sub = container.querySelector('#como-ser-doador') as HTMLElement
    expect(within(sub).getByRole('heading', { level: 3, name: 'Como Ser Doador' })).toBeInTheDocument()
    expect(sub.querySelector('#como-funciona')).not.toBeNull()
  })

  it('textos lidos: os 3 pilares do Brasil', async () => {
    const speak = falarFalso()
    render(<ComoSerDoador />)
    await userEvent.click(screen.getByRole('button', { name: BRAZIL_LISTEN_LABEL }))
    expect(speak.mock.calls[0][0].text).toBe(BRAZIL_SPEECH)
  })

  it('mensagem para a mãe com nome acentuado', async () => {
    render(<ComoSerDoador />)
    await userEvent.type(screen.getByLabelText('Seu nome'), 'Conceição')
    await userEvent.click(screen.getByRole('radio', { name: 'Minha mãe' }))
    const texto = buildFamilyMessage({ name: 'Conceição', recipient: 'mae' })
    const previa = screen.getByTestId('message-preview')
    expect(previa.textContent).toBe(texto)
    const href = screen.getByRole('link', { name: /Enviar no WhatsApp/ }).getAttribute('href')
    expect(href).toBe(buildWhatsAppUrl(texto))
    await userEvent.click(screen.getByRole('button', { name: 'Copiar texto' }))
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(texto)
    expect(await screen.findByText('Texto copiado!')).toBeInTheDocument()
  })

  it('copiar sem a API de área de transferência mostra aviso em vez de falhar', async () => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined })
    render(<ComoSerDoador />)
    await userEvent.click(screen.getByRole('button', { name: 'Copiar texto' }))
    expect(await screen.findByText(/Não foi possível copiar/)).toBeInTheDocument()
  })

  it('o guia da conversa vem antes do gerador e não há cartão AEDO', () => {
    render(<ComoSerDoador />)
    const guia = screen.getByRole('heading', { level: 4, name: familia.titulo })
    const gerador = screen.getByRole('heading', { level: 4, name: /Gerador de Cartão/ })
    expect(guia.compareDocumentPosition(gerador) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    for (const d of familia.dicas) expect(screen.getByText(d.titulo)).toBeInTheDocument()
    expect(screen.getByText(familia.legitimo.titulo)).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: /AEDO/ })).toBeNull()
  })

  it('mostra o aviso de privacidade', () => {
    render(<ComoSerDoador />)
    expect(
      screen.getAllByText('O que você digita aqui fica só neste aparelho: nada é enviado.').length,
    ).toBeGreaterThan(0)
  })

  it('a mensagem para a família avisa que o texto só sai do aparelho se a pessoa tocar em Enviar no WhatsApp', () => {
    render(<ComoSerDoador />)
    expect(screen.getByText(/Só sai dele se você tocar em .Enviar no WhatsApp./)).toBeInTheDocument()
  })

  it('sem speechSynthesis, nenhum botão Ouvir', () => {
    render(<ComoSerDoador />)
    expect(screen.queryByRole('button', { name: /Ouvir/ })).toBeNull()
  })

  it('não grava nada no localStorage', async () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem')
    render(<ComoSerDoador />)
    await userEvent.type(screen.getByLabelText('Seu nome'), 'Ana')
    await userEvent.click(screen.getByRole('button', { name: 'Copiar texto' }))
    expect(setItem).not.toHaveBeenCalled()
  })
})
