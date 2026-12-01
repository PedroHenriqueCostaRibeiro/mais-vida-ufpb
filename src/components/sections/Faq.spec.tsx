import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { faq } from '../../content/faq'
import { normalizar } from '../../lib/busca'
import { Faq } from './Faq'

const perguntas = () => screen.queryAllByRole('button', { expanded: false }).concat(screen.queryAllByRole('button', { expanded: true }))

describe('Faq', () => {
  it('cada pergunta é um botão com aria-expanded', () => {
    render(<Faq />)
    for (const item of faq.itens) {
      expect(screen.getByRole('button', { name: item.pergunta })).toHaveAttribute('aria-expanded', 'false')
    }
  })

  it('clicar abre e fecha a resposta', async () => {
    const user = userEvent.setup()
    render(<Faq />)
    const [item] = faq.itens
    const botao = screen.getByRole('button', { name: item.pergunta })
    await user.click(botao)
    expect(botao).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(item.resposta)).toBeInTheDocument()
    await user.click(botao)
    expect(botao).toHaveAttribute('aria-expanded', 'false')
    await waitFor(() => expect(screen.queryByText(item.resposta)).not.toBeInTheDocument())
  })

  it('buscar "orgao" mostra só as perguntas que falam de "órgão"', async () => {
    const user = userEvent.setup()
    render(<Faq />)
    await user.type(screen.getByRole('searchbox', { name: faq.rotuloBusca }), 'orgao')
    const esperadas = faq.itens.filter((i) =>
      normalizar([i.pergunta, i.resposta, ...(i.tags ?? [])].join(' ')).includes('orgao'),
    )
    expect(esperadas.length).toBeGreaterThan(0)
    expect(esperadas.length).toBeLessThan(faq.itens.length)
    await waitFor(() => expect(perguntas()).toHaveLength(esperadas.length))
    for (const e of esperadas) expect(screen.getByRole('button', { name: e.pergunta })).toBeInTheDocument()
  })

  it('consulta sem resultado mostra "Nenhuma pergunta encontrada"', async () => {
    const user = userEvent.setup()
    render(<Faq />)
    await user.type(screen.getByRole('searchbox', { name: faq.rotuloBusca }), 'xyzzy')
    expect(await screen.findByText(faq.nenhum)).toBeInTheDocument()
    await waitFor(() => expect(perguntas()).toHaveLength(0))
  })
})
