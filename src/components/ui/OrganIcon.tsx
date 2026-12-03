import { Bone, Eye, Heart, HeartPulse, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import type { DonatableId } from '../../content/mv/types'

const LUCIDE: Partial<Record<DonatableId, LucideIcon>> = {
  coracao: Heart,
  corneas: Eye,
  ossos: Bone,
  valvas: HeartPulse,
}

const KIDNEY = 'M7.5 3.5C4.5 3.5 2.5 7 2.5 12s2 8.5 5 8.5c2.2 0 3.5-1.6 3.5-3.5 0-1.6-2-2.6-2-5s2-3.4 2-5c0-1.9-1.3-3.5-3.5-3.5z'
const LUNG = 'M8.6 6.4C5.6 7.2 3 11.4 3 16.6c0 2 1 3.4 2.9 3.4 2.6 0 3.6-1.6 3.6-4V7.4c0-.7-.4-1.1-.9-1z'
const MIRROR = 'matrix(-1 0 0 1 24 0)'

/** Desenhos próprios (grade 24 × 24, traço 2) para o que o lucide não cobre. */
const CUSTOM: Partial<Record<DonatableId, ReactNode>> = {
  rins: (
    <>
      <path d={KIDNEY} />
      <path d={KIDNEY} transform={MIRROR} />
    </>
  ),
  pulmoes: (
    <>
      <path d="M12 3v6.5m0 0L9.6 12m2.4-2.5 2.4 2.5" />
      <path d={LUNG} />
      <path d={LUNG} transform={MIRROR} />
    </>
  ),
  figado: (
    <>
      <path d="M3 9c0-2.6 2.6-4.3 6-4 3.6.4 6.6-.1 9.6-.6 2-.3 3 1 2.4 2.8-1.3 3.6-6 8.2-11.4 10.9C6 19.8 3 17.2 3 13z" />
      <path d="M12.6 5.1c-.4 3.6-1.6 6.5-3.6 9.3" />
    </>
  ),
  pancreas: (
    <path d="M3.4 14.6c-1-2.2.3-4.6 2.8-5 1.9-.3 2.8.8 4.5.8 2 0 4-1.8 6.7-2.3 2.2-.4 3.8.6 3.5 2-.3 1.5-2.4 2-4.6 2.6-2.6.7-3.8 2.6-6.4 3.1-2.6.5-5.5.6-6.5-1.2z" />
  ),
  intestino: <path d="M3 5h12.5a3.5 3.5 0 0 1 0 7h-7a3.5 3.5 0 0 0 0 7H21" />,
  pele: (
    <>
      <path d="M3 7.5c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0" />
      <path d="M3 12.5h18M3 18.5h18M8 12.5v6m8-6v6" />
    </>
  ),
}

/** Ícone decorativo do órgão ou tecido (o nome sempre aparece em texto ao lado). */
export function OrganIcon({ id, className }: { id: DonatableId; className?: string }) {
  const Lucide = LUCIDE[id]
  if (Lucide) return <Lucide aria-hidden="true" className={className} />
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {CUSTOM[id]}
    </svg>
  )
}
