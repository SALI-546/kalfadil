import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  onClick?: () => void
  secondary?: boolean
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
}

export function Button({ children, onClick, secondary = false, type = 'button', disabled = false, className = '' }: Props) {
  const tone = secondary ? 'border border-line bg-white text-navy hover:bg-mist' : 'bg-navy text-white hover:bg-ocean'
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-2 text-center text-base font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${tone} ${className}`}
    >
      {children}
    </button>
  )
}
