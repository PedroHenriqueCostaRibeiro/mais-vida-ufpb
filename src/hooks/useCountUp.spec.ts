import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useCountUp } from './useCountUp'

describe('useCountUp', () => {
  it('com movimento reduzido, devolve o valor final já no primeiro render', () => {
    globalThis.__REDUCED_MOTION__ = true
    const { result } = renderHook(() => useCountUp(6697, true))
    expect(result.current).toBe(6697)
  })

  it('com movimento reduzido, devolve o valor final mesmo inativo', () => {
    globalThis.__REDUCED_MOTION__ = true
    const { result } = renderHook(() => useCountUp(45, false))
    expect(result.current).toBe(45)
  })

  it('com movimento normal e inativo, devolve 0', () => {
    globalThis.__REDUCED_MOTION__ = false
    const { result } = renderHook(() => useCountUp(6697, false))
    expect(result.current).toBe(0)
  })
})
