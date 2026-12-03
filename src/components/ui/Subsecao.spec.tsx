import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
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
})
