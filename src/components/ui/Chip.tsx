import type { ReactNode } from 'react'

/** Chip lavanda com texto violeta (contraste AA). */
export function Chip({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-linear-to-b from-lavender-1 to-lavender-2 px-[0.75em] py-[0.3em] text-[0.85em] leading-none font-medium whitespace-nowrap text-violet-text ${className}`}
    >
      {children}
    </span>
  )
}
