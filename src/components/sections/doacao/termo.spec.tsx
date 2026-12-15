import { act, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CONSENT_LISTEN_LABEL, CONSENT_SPEECH } from '../../../content/consent'
import { DISCLAIMERS } from '../../../content/geral'
import { BLANK, organsLine, type ConsentTerm } from '../../../lib/consentTerm'
import { Termo } from './Termo'

// carga.falhar simula o chunk do gerador que sumiu do servidor (aba aberta antes de uma publicação nova)
const carga = vi.hoisted(() => ({ falhar: false, exportar: vi.fn(async (_termo: unknown) => new Blob(['x'])) }))
vi.mock('../../../lib/consentDocx', () => ({
  get exportConsentDocx() {
    if (carga.falhar) throw new TypeError('Failed to fetch dynamically imported module')
    return carga.exportar
  },
}))
vi.mock('../../../lib/download', () => ({ downloadBlob: vi.fn() }))

import { exportConsentDocx } from '../../../lib/consentDocx'
import { downloadBlob } from '../../../lib/download'

const exportar = vi.mocked(exportConsentDocx)
const baixar = vi.mocked(downloadBlob)
const NOME = 'Nome completo do(a) autorizante / declarante'

function previa() {
  return document.getElementById('termo-previa') as HTMLElement
}

beforeEach(() => {
  exportar.mockClear()
  baixar.mockClear()
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  Reflect.deleteProperty(window, 'speechSynthesis')
})

describe('Termo', () => {
  it('termo: preenche, baixa e não guarda dados', async () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem')
    render(<Termo />)
    await userEvent.type(screen.getByLabelText(NOME), 'João Conceição')
    await userEvent.type(screen.getByLabelText('CPF ou RG'), '12.345.678-9')
    await userEvent.click(screen.getByRole('button', { name: 'Desmarcar todos' }))
    await userEvent.click(screen.getByRole('checkbox', { name: 'Rins' }))
    await userEvent.click(screen.getByRole('checkbox', { name: 'Córneas' }))
    expect(previa()).toHaveTextContent('João Conceição')
    await userEvent.click(screen.getByRole('button', { name: 'Baixar .docx' }))
    await waitFor(() => expect(baixar).toHaveBeenCalledTimes(1))
    expect(exportar).toHaveBeenCalledTimes(1)
    const termo = exportar.mock.calls[0][0] as ConsentTerm
    expect(termo.fields[0].value).toBe('João Conceição')
    expect(termo.fields[1].value).toBe('12.345.678-9')
    expect(organsLine(termo.organs)).toContain('[X] Rins')
    expect(organsLine(termo.organs)).toContain('[X] Córneas')
    expect(organsLine(termo.organs)).toContain('[ ] Fígado')
    expect(setItem).not.toHaveBeenCalled()
  })

  it('aba em branco: cada campo vira BLANK', async () => {
    render(<Termo />)
    await userEvent.type(screen.getByLabelText(NOME), 'Maria')
    await userEvent.click(screen.getByRole('tab', { name: 'Em branco' }))
    expect(previa()).toHaveTextContent(BLANK)
    expect(previa()).not.toHaveTextContent('Maria')
    expect(previa()).not.toHaveTextContent('[X]')
    await userEvent.click(screen.getByRole('button', { name: 'Baixar .docx' }))
    await waitFor(() => expect(baixar).toHaveBeenCalledTimes(1))
    const termo = exportar.mock.calls[0][0] as ConsentTerm
    expect(termo.fields.every((f) => f.value === BLANK)).toBe(true)
  })

  it('abas: só a ativa tem aria-controls e o painel liga de volta', async () => {
    render(<Termo />)
    const preencher = screen.getByRole('tab', { name: 'Preencher' })
    const painel = screen.getByRole('tabpanel')
    expect(preencher).toHaveAttribute('aria-controls', painel.id)
    expect(painel).toHaveAttribute('aria-labelledby', preencher.id)
    await userEvent.click(screen.getByRole('tab', { name: 'Em branco' }))
    expect(screen.getByRole('tabpanel')).toHaveAttribute(
      'aria-labelledby',
      screen.getByRole('tab', { name: 'Em branco' }).id,
    )
  })

  it('marcar e desmarcar todos os órgãos', async () => {
    render(<Termo />)
    expect(previa()).toHaveTextContent('[X] Rins')
    await userEvent.click(screen.getByRole('button', { name: 'Desmarcar todos' }))
    expect(previa()).not.toHaveTextContent('[X]')
    await userEvent.click(screen.getByRole('button', { name: 'Marcar todos' }))
    expect(previa()).toHaveTextContent('[X] Rins')
  })

  it('.docx pelo teclado: enquanto gera, o botão fica aria-disabled, ignora cliques e mantém o foco', async () => {
    let terminar: (b: Blob) => void = () => {}
    exportar.mockImplementationOnce(() => new Promise<Blob>((r) => (terminar = r)))
    render(<Termo />)
    const botao = screen.getByRole('button', { name: 'Baixar .docx' })
    botao.focus()
    await userEvent.keyboard('{Enter}')
    await waitFor(() => expect(botao).toHaveAttribute('aria-disabled', 'true'))
    expect(document.activeElement).toBe(botao)
    await userEvent.keyboard('{Enter}')
    expect(exportar).toHaveBeenCalledTimes(1)
    await act(async () => terminar(new Blob(['x'])))
    expect(botao).not.toHaveAttribute('aria-disabled')
    expect(document.activeElement).toBe(botao)
  })

  it('exportação com erro mostra mensagem e reabilita o botão; o alerta sai na tentativa seguinte', async () => {
    exportar.mockRejectedValueOnce(new Error('falhou'))
    render(<Termo />)
    const botao = screen.getByRole('button', { name: 'Baixar .docx' })
    expect(screen.queryByRole('alert')).toBeNull()
    await userEvent.click(botao)
    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível gerar o arquivo')
    expect(botao).not.toHaveAttribute('aria-disabled')
    await userEvent.click(botao)
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull())
    expect(baixar).toHaveBeenCalledTimes(1)
  })

  it('se o gerador não carrega, pede para recarregar a página em vez de tentar de novo', async () => {
    carga.falhar = true
    try {
      render(<Termo />)
      await userEvent.click(screen.getByRole('button', { name: 'Baixar .docx' }))
      expect(await screen.findByRole('alert')).toHaveTextContent('Recarregue a página')
      expect(exportar).not.toHaveBeenCalled()
      expect(baixar).not.toHaveBeenCalled()
    } finally {
      carga.falhar = false
    }
  })

  it('aviso do modelo educativo visível', () => {
    render(<Termo />)
    expect(screen.getAllByText(DISCLAIMERS.consentNotice).length).toBeGreaterThan(0)
  })

  it('tem o alvo #termo e a prévia #termo-previa', () => {
    const { container } = render(<Termo />)
    expect(container.querySelector('#termo')).toContainElement(previa())
  })

  it('Ouvir termo lê CONSENT_SPEECH; sem speechSynthesis o botão some', async () => {
    const { unmount } = render(<Termo />)
    expect(screen.queryByRole('button', { name: CONSENT_LISTEN_LABEL })).toBeNull()
    unmount()
    const speak = vi.fn()
    class Fala {
      constructor(public text = '') {}
    }
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: { speak, cancel() {}, getVoices: () => [], speaking: false },
    })
    vi.stubGlobal('SpeechSynthesisUtterance', Fala)
    render(<Termo />)
    await userEvent.click(screen.getByRole('button', { name: CONSENT_LISTEN_LABEL }))
    expect(speak.mock.calls[0][0].text).toBe(CONSENT_SPEECH)
  })

  it('campos com borda de contraste', () => {
    render(<Termo />)
    for (const campo of document.querySelectorAll('input[type="text"], select')) {
      expect(campo.className).toMatch(/border-black\/(5[5-9]|[6-9]0?)\b/)
    }
  })
})
