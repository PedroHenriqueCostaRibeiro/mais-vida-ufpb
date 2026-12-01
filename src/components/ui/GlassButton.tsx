import type { CSSProperties, ReactNode } from 'react'

type Props = {
  href: string
  children: ReactNode
  className?: string
  style?: CSSProperties
  pillStyle?: CSSProperties
}

/** Botão principal: pílula preta dentro de um anel de vidro. */
export function GlassButton({ href, children, className = '', style, pillStyle }: Props) {
  return (
    <a
      href={href}
      style={style}
      className={`group inline-flex rounded-full border border-white/90 bg-white/55 p-[0.35em] shadow-[0_14px_36px_-14px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-black/[0.06] backdrop-blur-md ${className}`}
    >
      <span
        style={pillStyle}
        className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-[1.4em] py-[0.8em] font-medium text-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.55)] transition-[transform,box-shadow] duration-200 ease-out group-hover:-translate-y-px group-hover:shadow-[0_14px_28px_-8px_rgba(0,0,0,0.6)] group-active:translate-y-0"
      >
        {children}
      </span>
    </a>
  )
}
