import { Square, Volume2 } from 'lucide-react'
import { useSpeech, type Speech } from './useSpeech'

interface ListenButtonProps {
  text: string
  label?: string
  className?: string
  /** Instância externa (ex.: a do Nav, sempre montada); sem ela o botão usa a sua. */
  speech?: Speech
}

/** "Ouvir"/"Parar" na pílula do elio. Some sem `speechSynthesis`; começar outro "Ouvir" interrompe este. */
export function ListenButton({ text, label = 'Ouvir', className = '', speech }: ListenButtonProps) {
  const own = useSpeech()
  const { supported, speaking, speak, stop } = speech ?? own
  if (!supported) return null
  const Icone = speaking ? Square : Volume2
  return (
    <button
      type="button"
      aria-pressed={speaking}
      onClick={() => (speaking ? stop() : speak(text))}
      className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#EFEFEF] px-4 text-[15px] font-medium text-ink transition-colors hover:bg-[#E4E4E4] aria-pressed:bg-ink aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-text ${className}`}
    >
      <Icone aria-hidden="true" className="size-4" />
      {speaking ? 'Parar' : label}
    </button>
  )
}
