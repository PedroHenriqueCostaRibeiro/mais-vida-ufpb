import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import { MotionGlobalConfig } from 'motion/react'

// Animações do Motion terminam na hora nos testes (saídas do AnimatePresence incluídas).
MotionGlobalConfig.skipAnimations = true

declare global {
  // eslint-disable-next-line no-var
  var __REDUCED_MOTION__: boolean | undefined
}

function criarMatchMedia(query: string): MediaQueryList {
  const reduz = /prefers-reduced-motion:\s*reduce/.test(query)
  return {
    matches: reduz ? Boolean(globalThis.__REDUCED_MOTION__) : false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  } as MediaQueryList
}

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  configurable: true,
  value: criarMatchMedia,
})

class IntersectionObserverFalso {
  readonly root = null
  readonly rootMargin = ''
  readonly thresholds = []
  private cb: IntersectionObserverCallback
  constructor(cb: IntersectionObserverCallback) {
    this.cb = cb
  }
  observe(el: Element) {
    this.cb(
      [{ isIntersecting: true, target: el, intersectionRatio: 1 } as unknown as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    )
  }
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}

class ResizeObserverFalso {
  observe() {}
  unobserve() {}
  disconnect() {}
}

Object.assign(globalThis, {
  IntersectionObserver: IntersectionObserverFalso,
  ResizeObserver: ResizeObserverFalso,
})
window.scrollTo = (() => {}) as typeof window.scrollTo

afterEach(() => {
  cleanup()
  globalThis.__REDUCED_MOTION__ = false
  document.documentElement.style.fontSize = ''
})
