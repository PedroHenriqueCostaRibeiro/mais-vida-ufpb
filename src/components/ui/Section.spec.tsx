import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Section } from './Section'

describe('Section', () => {
  it('renderiza um region com o nome do título e margem de rolagem para o menu fixo', () => {
    render(
      <Section id="familia" eyebrow="Passo" titulo="A conversa com a família" intro="Intro">
        <p>conteúdo</p>
      </Section>,
    )
    const regiao = screen.getByRole('region', { name: 'A conversa com a família' })
    expect(regiao).toHaveAttribute('id', 'familia')
    expect(regiao.className).toMatch(/scroll-mt-/)
    expect(screen.getByRole('heading', { level: 2, name: 'A conversa com a família' })).toBeInTheDocument()
    expect(screen.getByText('conteúdo')).toBeInTheDocument()
  })
})
