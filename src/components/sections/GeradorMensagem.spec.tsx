import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { linkWhatsApp } from '../../lib/mensagem'
import { GeradorMensagem } from './GeradorMensagem'

const previa = () => screen.getByLabelText('Prévia da mensagem') as HTMLTextAreaElement

async function preencher() {
  const user = userEvent.setup()
  render(<GeradorMensagem />)
  await user.type(screen.getByLabelText(/Seu nome/), 'Ana')
  await user.click(screen.getByRole('radio', { name: 'mãe' }))
  await user.click(screen.getByRole('radio', { name: 'Ainda estou pensando' }))
  return user
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('GeradorMensagem', () => {
  it('a prévia reflete nome, destinatário e escolha', async () => {
    await preencher()
    expect(previa().value).toContain('ainda estou pensando')
    expect(previa().value).toContain('mãe')
    expect(previa().value).toContain('Ana')
  })

  it('o link do WhatsApp usa a prévia e abre em nova janela', async () => {
    await preencher()
    const link = screen.getByRole('link', { name: /Abrir no WhatsApp/ })
    expect(link).toHaveAttribute('href', linkWhatsApp(previa().value))
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'))
  })

  it('"Copiar" copia a prévia e mostra "Copiado!"', async () => {
    const user = await preencher()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
    await user.click(screen.getByRole('button', { name: 'Copiar' }))
    expect(writeText).toHaveBeenCalledWith(previa().value)
    expect(await screen.findByText('Copiado!')).toBeInTheDocument()
  })

  it('se a cópia falhar, pede para selecionar e seleciona a prévia', async () => {
    const user = await preencher()
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: vi.fn().mockRejectedValue(new Error('negado')) },
    })
    Object.defineProperty(document, 'execCommand', { configurable: true, value: vi.fn().mockReturnValue(false) })
    await user.click(screen.getByRole('button', { name: 'Copiar' }))
    expect(await screen.findByText('Selecione e copie o texto')).toBeInTheDocument()
    const p = previa()
    expect(p).toHaveFocus()
    expect(p.selectionStart).toBe(0)
    expect(p.selectionEnd).toBe(p.value.length)
  })

  it('antes de escolher o que dizer, não há mensagem para enviar', () => {
    render(<GeradorMensagem />)
    expect(previa().value).toBe('')
    expect(screen.queryByRole('link', { name: /Abrir no WhatsApp/ })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Copiar' })).toBeDisabled()
  })
})
