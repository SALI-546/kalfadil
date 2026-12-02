import type { ReactNode } from 'react'

type Tone = 'info' | 'success' | 'error' | 'warning'

const tones: Record<Tone, string> = {
  info: 'border-line bg-paper text-ink',
  success: 'border-success/30 bg-success-soft text-success',
  error: 'border-danger/30 bg-danger-soft text-danger',
  warning: 'border-warning/30 bg-warning-soft text-warning',
}

export function Message({ children, tone = 'info' }: { children: ReactNode; tone?: Tone }) {
  return (
    <div role="status" className={`rounded-2xl border p-4 text-base ${tones[tone]}`}>
      {children}
    </div>
  )
}
