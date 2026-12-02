import type { ReactNode } from 'react'

export function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-8">
      <p className="mb-2 flex items-center gap-2 text-sm font-bold text-teal">
        <span className="h-1 w-6 rounded-full bg-teal" />
        {eyebrow}
      </p>
      <h1 className="font-display text-title font-bold leading-tight text-navy">{title}</h1>
      {children && <p className="mt-4 max-w-2xl text-base text-muted">{children}</p>}
    </div>
  )
}
