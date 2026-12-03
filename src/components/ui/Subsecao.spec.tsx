import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Section } from './Section'
import { Subsecao } from './Subsecao'

describe('Subsecao', () => {
  it('usa h3 com o título', () => {
    const { container } = render(
      <Subsecao id="x" eyebrow="Eyebrow" titulo="Meu título" intro="Intro">
        <p>filho</p>
      </Subsecao>,
    )
    expect(screen.getByRole('heading', { level: 3, name: 'Meu título' })).toBeInTheDocument()
    expect(screen.getByText('Eyebrow')).toBeInTheDocument()
    expect(screen.getByText('Intro')).toBeInTheDocument()
    expect(screen.getByText('filho')).toBeInTheDocument()
    expect(container.querySelector('#x')!.className).toMatch(/scroll-mt-16/)
  })

  it('dentro de uma Section cinza o eyebrow vira preto (coral-ink no painel fica abaixo de 4,5:1)', () => {
    render(
      <Section id="s" eyebrow="Bloco" titulo="Título" tom="cinza">
        <Subsecao eyebrow="Sub eyebrow" titulo="Sub">
          <p>filho</p>
        </Subsecao>
      </Section>,
    )
    const eyebrow = screen.getByText('Sub eyebrow')
    expect(eyebrow.closest('section')).toHaveAttribute('data-tom', 'cinza')
    expect(eyebrow).toHaveClass('text-coral-ink', 'in-data-[tom=cinza]:text-ink')
  })
})
