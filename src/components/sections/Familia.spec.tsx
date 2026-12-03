import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Familia } from './Familia'

describe('Familia', () => {
  it('não tem mais o cartão da AEDO', () => {
    render(<Familia />)
    expect(screen.queryByRole('heading', { name: /AEDO/ })).toBeNull()
  })

  it('mantém "Não doar também é uma escolha legítima"', () => {
    render(<Familia />)
    expect(screen.getByRole('heading', { name: 'Não doar também é uma escolha legítima' })).toBeInTheDocument()
  })
})
