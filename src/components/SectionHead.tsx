import type { ReactNode } from 'react'

export function Eyebrow({ children, className = 'text-teal' }: { children: ReactNode; className?: string }) {
  return <p className={`mb-4 text-xs font-bold uppercase tracking-[0.16em] ${className}`}>{children}</p>
}

export function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-12 max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="text-title font-extrabold leading-[1.05] text-navy">{title}</h1>
      {children && <p className="mt-4 text-lg text-muted">{children}</p>}
    </div>
  )
}
