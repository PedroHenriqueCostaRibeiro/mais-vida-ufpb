import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * A fala em curso no site, de qualquer instância de `useSpeech` (o navegador só lê uma por vez).
 * Cada instância só cancela a própria fala: desmontar um botão "Ouvir" ocioso não corta a de outro.
 */
let active: { utterance: SpeechSynthesisUtterance; finish: () => void } | null = null

/** Para a fala em curso, seja de quem for (ex.: ao trocar de página), e devolve o botão dela a "Ouvir". */
export function stopAllSpeech(): void {
  if (!active) return
  const { finish } = active
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  finish()
}

export type Speech = ReturnType<typeof useSpeech>

export function useSpeech() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [speaking, setSpeaking] = useState(false)
  const current = useRef<SpeechSynthesisUtterance | null>(null)

  const stop = useCallback(() => {
    if (!('speechSynthesis' in window)) return
    const own = current.current
    current.current = null
    setSpeaking(false)
    if (own && active?.utterance === own) {
      active = null
      window.speechSynthesis.cancel()
    }
  }, [])

  const speak = useCallback((text: string) => {
    if (!('speechSynthesis' in window)) return
    const synth = window.speechSynthesis
    synth.cancel()
    active?.finish() // a fala interrompida (desta ou de outra instância) volta a "Ouvir"
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'pt-BR'
    const voice = synth.getVoices().find((v) => v.lang.toLowerCase().startsWith('pt'))
    if (voice) utterance.voice = voice
    const finish = () => {
      if (active?.utterance === utterance) active = null
      if (current.current === utterance) {
        current.current = null
        setSpeaking(false)
      }
    }
    utterance.onend = finish
    utterance.onerror = finish
    current.current = utterance
    active = { utterance, finish }
    setSpeaking(true)
    synth.speak(utterance)
  }, [])

  // Ao desmontar, cancela só se a fala em curso for desta instância.
  useEffect(
    () => () => {
      const own = current.current
      current.current = null
      if (own && active?.utterance === own && 'speechSynthesis' in window) {
        active = null
        window.speechSynthesis.cancel()
      }
    },
    [],
  )

  return { supported, speaking, speak, stop }
}
