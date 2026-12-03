import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { FAQ, FAQ_COPY } from '../../../content/mv/faq'
import { MYTHS } from '../../../content/mv/myths'
import { searchFaq } from '../../../lib/mv/faqSearch'
import { BlocoDuvidas } from './BlocoDuvidas'

afterEach(() => {
  globalThis.__REDUCED_MOTION__ = false
  Reflect.deleteProperty(window, 'speechSynthesis')
})

const busca = () => screen.getByRole('searchbox', { name: FAQ_COPY.searchLabel })

describe('BlocoDuvidas', () => {
  it('tem a seção #duvidas com h2 e a busca em #faq', () => {
    const { container } = render(<BlocoDuvidas />)
    expect(container.querySelector('section#duvidas')).not.toBeNull()
    expect(container.querySelector('#faq')).not.toBeNull()
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)
  })

  it('Mito ou Verdade revela a resposta e conta acertos', async () => {
    render(<BlocoDuvidas />)
    const card = screen.getAllByTestId('myth-card')[0] // MYTHS[0] é um mito
    await userEvent.click(within(card).getByRole('button', { name: 'Verdade' }))
    expect(within(card).getByText('Não é bem assim')).toBeInTheDocument()
    expect(within(card).getByText(MYTHS[0].explanation)).toBeInTheDocument()
    expect(screen.getByText(`Você acertou 0 de ${MYTHS.length}`)).toBeInTheDocument()
  })

  it('acerto soma ponto, resposta não muda e foco vai ao verso', async () => {
    globalThis.__REDUCED_MOTION__ = true
    render(<BlocoDuvidas />)
    const card = screen.getAllByTestId('myth-card')[0]
    await userEvent.click(within(card).getByRole('button', { name: 'Mito' }))
    expect(within(card).getByText('Você acertou!')).toBeInTheDocument()
    expect(screen.getByText(`Você acertou 1 de ${MYTHS.length}`)).toBeInTheDocument()
    expect(within(card).queryByRole('button', { name: 'Verdade' })).toBeNull()
    expect(card.contains(document.activeElement)).toBe(true)
    expect(document.activeElement).not.toBe(document.body)
  })

  it('Revelar todos não conta como acerto', async () => {
    globalThis.__REDUCED_MOTION__ = true
    render(<BlocoDuvidas />)
    const cards = screen.getAllByTestId('myth-card')
    await userEvent.click(within(cards[0]).getByRole('button', { name: 'Mito' }))
    const revelar = screen.getByRole('button', { name: 'Revelar todos' })
    await userEvent.click(revelar)
    expect(screen.getByText(`Você acertou 1 de ${MYTHS.length}`)).toBeInTheDocument()
    expect(screen.getAllByText('Revelado')).toHaveLength(MYTHS.length - 1)
    expect(within(cards[3]).getByText(MYTHS[3].explanation)).toBeInTheDocument()
    expect(revelar).toHaveAttribute('aria-disabled', 'true')
    expect(revelar).toBeEnabled()
  })

  it('o cartão que sai fica aria-hidden e inert logo após o clique', async () => {
    render(<BlocoDuvidas />)
    const card = screen.getAllByTestId('myth-card')[1]
    const frente = () => card.querySelector('.face')!
    expect(frente()).not.toHaveAttribute('inert')
    await userEvent.click(within(card).getByRole('button', { name: 'Mito' }))
    expect(frente()).toHaveAttribute('aria-hidden', 'true')
    expect(frente()).toHaveAttribute('inert')
  })

  it('busca no FAQ destaca o termo e mostra estado vazio', async () => {
    render(<BlocoDuvidas />)
    await userEvent.type(busca(), 'rim')
    const esperados = searchFaq(FAQ, 'rim')
    expect(screen.getAllByTestId('faq-item')).toHaveLength(esperados.length)
    expect(document.querySelector('#faq mark')?.textContent?.toLowerCase()).toBe('rim')
    await userEvent.clear(busca())
    await userEvent.type(busca(), 'xyzw')
    expect(screen.queryAllByTestId('faq-item')).toHaveLength(0)
    expect(screen.getByText(FAQ_COPY.empty('xyzw'))).toBeInTheDocument()
  })

  it('a busca abre a resposta com o termo e o usuário ainda pode fechá-la', async () => {
    render(<BlocoDuvidas />)
    await userEvent.type(busca(), 'velorio')
    const item = screen.getByTestId('faq-item')
    const gatilho = within(item).getByRole('button', { name: /corpo do doador/ })
    expect(gatilho).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(gatilho)
    expect(gatilho).toHaveAttribute('aria-expanded', 'false')
  })

  it('abas de categoria sincronizam com o filtro', async () => {
    render(<BlocoDuvidas />)
    const todas = screen.getAllByTestId('faq-item').length
    const aba = screen.getByRole('tab', { name: FAQ_COPY.categories.doacao })
    await userEvent.click(aba)
    expect(aba).toHaveAttribute('aria-selected', 'true')
    expect(screen.getAllByTestId('faq-item').length).toBe(FAQ.filter((i) => i.category === 'doacao').length)
    expect(screen.getAllByTestId('faq-item').length).toBeLessThan(todas)
    const painel = screen.getByRole('tabpanel', { name: FAQ_COPY.categories.doacao })
    expect(aba.getAttribute('aria-controls')).toBe(painel.id)
    await userEvent.type(busca(), 'velorio')
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(FAQ_COPY.count(1)))
  })

  it('Ouvir na resposta do FAQ some sem speechSynthesis', async () => {
    render(<BlocoDuvidas />)
    await userEvent.click(screen.getAllByTestId('faq-item')[0].querySelector('button')!)
    expect(screen.queryByRole('button', { name: 'Ouvir' })).toBeNull()
  })
})
