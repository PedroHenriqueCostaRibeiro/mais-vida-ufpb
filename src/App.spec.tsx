import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renderiza o título principal', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('todo link interno aponta para um elemento que existe', () => {
    const { container } = render(<App />)
    const alvos = new Set([...container.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')!).filter((h) => h.length > 1))
    for (const h of alvos) expect(document.getElementById(h.slice(1)), h).not.toBeNull()
  })
})
