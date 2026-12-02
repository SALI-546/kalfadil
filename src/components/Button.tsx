import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'light' | 'ghost'

const variants: Record<Variant, string> = {
  primary: 'bg-navy text-white hover:bg-ocean',
  secondary: 'border border-line bg-white text-navy hover:border-navy',
  light: 'bg-light text-ink hover:bg-white',
  ghost: 'border border-white/50 text-white hover:bg-white/10',
}

type Props = {
  children: ReactNode
  onClick?: () => void
  secondary?: boolean
  variant?: Variant
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
}

export function Button({ children, onClick, secondary = false, variant, type = 'button', disabled = false, className = '' }: Props) {
  const tone = variants[variant ?? (secondary ? 'secondary' : 'primary')]
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-2 text-center text-base font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${tone} ${className}`}
    >
      {children}
    </button>
  )
}
