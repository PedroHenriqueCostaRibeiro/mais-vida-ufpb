import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Nav } from './Nav'

describe('Nav', () => {
  it('o menu desktop só aparece a partir de lg', () => {
    render(<Nav />)
    const lista = screen.getAllByRole('link', { name: 'Transplantes' })[0].closest('ul')!
    expect(lista).toHaveClass('hidden', 'lg:flex')
  })
})
