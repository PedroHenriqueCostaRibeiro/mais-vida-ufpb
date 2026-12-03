import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { termo } from '../../content/termo'
import { LINHA } from '../../lib/termo'
import { TermoConsentimento } from './TermoConsentimento'

const previa = () => within(screen.getByRole('region', { name: termo.rotuloPrevia }))

describe('TermoConsentimento', () => {
  beforeEach(() => {
    window.print = vi.fn()
  })

  it('mostra o aviso de modelo educativo e os avisos de privacidade e de celular', () => {
    render(<TermoConsentimento />)
    // o aviso também sai no rodapé da folha (prévia e impressão); na tela ele é o role="note"
    expect(screen.getByRole('note')).toHaveTextContent(termo.aviso)
    expect(screen.getByText(termo.privacidade)).toBeInTheDocument()
    expect(screen.getByText(termo.celular)).toBeInTheDocument()
  })

  it('não tem campo de CPF/RG; todo campo tem rótulo', () => {
    render(<TermoConsentimento />)
    expect(screen.queryByLabelText(/CPF/)).toBeNull()
    expect(screen.queryByLabelText(/\bRG\b/)).toBeNull()
    expect(screen.getAllByRole('textbox')).toHaveLength(1) // só o nome: sem CPF/RG nem cidade
    expect(screen.getByLabelText(termo.rotuloNome)).toBeInTheDocument()
    expect(screen.getByRole('group', { name: termo.rotuloOrgaos })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: termo.rotuloFamiliares })).toBeInTheDocument()
  })

  it('o nome digitado aparece na prévia', async () => {
    const user = userEvent.setup()
    render(<TermoConsentimento />)
    await user.type(screen.getByLabelText(termo.rotuloNome), 'Maria Silva')
    expect(previa().getByText(/Maria Silva/)).toBeInTheDocument()
  })

  it('"Só os que eu marcar" mostra as caixas, e as marcadas aparecem na prévia', async () => {
    const user = userEvent.setup()
    render(<TermoConsentimento />)
    expect(screen.queryByRole('checkbox', { name: 'Rins' })).toBeNull()
    await user.click(screen.getByRole('radio', { name: termo.opcaoAlguns }))
    await user.click(screen.getByRole('checkbox', { name: 'Rins' }))
    await user.click(screen.getByRole('checkbox', { name: 'Córneas' }))
    expect(previa().getByText(/rins e córneas/)).toBeInTheDocument()
  })

  it('"Imprimir ou salvar em PDF" imprime com os dados', async () => {
    const user = userEvent.setup()
    let impresso = ''
    window.print = vi.fn(() => {
      impresso = document.getElementById('termo-impressao')!.textContent ?? ''
    })
    render(<TermoConsentimento />)
    await user.type(screen.getByLabelText(termo.rotuloNome), 'Maria Silva')
    await user.click(screen.getByRole('button', { name: termo.imprimir }))
    expect(window.print).toHaveBeenCalledOnce()
    expect(impresso).toContain('Maria Silva')
  })

  it('modelo em branco não leva o nome digitado; mexer no formulário volta aos dados', async () => {
    const user = userEvent.setup()
    let impresso = ''
    window.print = vi.fn(() => {
      impresso = document.getElementById('termo-impressao')!.textContent ?? ''
    })
    render(<TermoConsentimento />)
    await user.type(screen.getByLabelText(termo.rotuloNome), 'Maria Silva')
    await user.click(screen.getByRole('button', { name: termo.imprimirBranco }))
    expect(impresso).not.toContain('Maria Silva')
    expect(impresso).toContain(LINHA)
    // o afterprint não volta o modo (no celular ele pode disparar cedo); mexer no formulário volta
    act(() => {
      window.dispatchEvent(new Event('afterprint'))
    })
    expect(document.getElementById('termo-impressao')!.textContent).not.toContain('Maria Silva')
    await user.type(screen.getByLabelText(termo.rotuloNome), 'x')
    expect(document.getElementById('termo-impressao')!.textContent).toContain('Maria Silvax')
  })

  it('a folha de impressão é filha direta do body (o CSS de impressão depende disso)', () => {
    render(<TermoConsentimento />)
    expect(document.getElementById('termo-impressao')?.parentElement).toBe(document.body)
  })

  it('nada é gravado no navegador', async () => {
    const user = userEvent.setup()
    const grava = vi.spyOn(Storage.prototype, 'setItem')
    render(<TermoConsentimento />)
    await user.type(screen.getByLabelText(termo.rotuloNome), 'Maria')
    await user.click(screen.getByRole('radio', { name: termo.opcaoAlguns }))
    expect(grava).not.toHaveBeenCalled()
    grava.mockRestore()
  })
})
