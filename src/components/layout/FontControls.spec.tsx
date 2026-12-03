import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { FontControls } from './FontControls'

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
})

describe('FontControls', () => {
  it('aumenta até 150% e não passa disso', async () => {
    const user = userEvent.setup()
    render(<FontControls />)
    const aumentar = screen.getByRole('button', { name: 'Aumentar fonte' })
    await user.click(aumentar)
    await user.click(aumentar)
    await user.click(aumentar)
    await user.click(aumentar)
    expect(document.documentElement.style.fontSize).toBe('150%')
    expect(document.documentElement).toHaveAttribute('data-fonte-grande')
    expect(aumentar).toBeDisabled()
  })

  it('diminui até 87.5% e não passa disso', async () => {
    const user = userEvent.setup()
    render(<FontControls />)
    const diminuir = screen.getByRole('button', { name: 'Diminuir fonte' })
    for (let i = 0; i < 5; i++) await user.click(diminuir)
    expect(document.documentElement.style.fontSize).toBe('87.5%')
    expect(document.documentElement).not.toHaveAttribute('data-fonte-grande')
  })

  it('lembra o tamanho escolhido', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<FontControls />)
    await user.click(screen.getByRole('button', { name: 'Diminuir fonte' }))
    unmount()
    document.documentElement.style.fontSize = ''
    render(<FontControls />)
    expect(document.documentElement.style.fontSize).toBe('100%')
  })

  it('com localStorage bloqueado, remontar (abrir o menu de novo) mantém o tamanho escolhido', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    const user = userEvent.setup()
    const { unmount } = render(<FontControls />)
    await user.click(screen.getByRole('button', { name: 'Aumentar fonte' }))
    expect(document.documentElement.style.fontSize).toBe('125%')
    unmount()
    render(<FontControls />)
    expect(document.documentElement.style.fontSize).toBe('125%')
    expect(screen.getByRole('button', { name: 'Aumentar fonte' })).not.toBeDisabled()
  })

  it('funciona em memória quando o localStorage lança erro', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    const user = userEvent.setup()
    render(<FontControls />)
    await user.click(screen.getByRole('button', { name: 'Aumentar fonte' }))
    expect(document.documentElement.style.fontSize).toBe('125%')
  })
})
