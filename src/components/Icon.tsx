import type { ReactNode } from 'react'

export type IconName =
  | 'home' | 'shield' | 'recycle' | 'pin' | 'arrow' | 'bulb' | 'check'
  | 'phone' | 'minus' | 'plus' | 'close' | 'tools' | 'bag' | 'sun'

const paths: Record<IconName, ReactNode> = {
  home: <><path d="m3 10 9-7 9 7v10H3Z" /><path d="M9 20v-7h6v7" /></>,
  shield: <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z" /><path d="m8 12 3 3 5-6" /></>,
  recycle: <path d="m8 4 4-2 4 7M16 4v5h-5M21 12v5l-8 1M19 21l-6-3 3-4M8 21H3l3-9M2 13l4-1 3 4" />,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  bulb: <path d="M8 16c0-3-3-3-3-7a7 7 0 0 1 14 0c0 4-3 4-3 7Zm0 3h8m-6 3h4" />,
  check: <path d="m5 12 4 4L20 5" />,
  phone: <path d="m4 3 4 1 1 5-3 2c2 4 3 5 7 7l2-3 5 1 1 4c-9 5-23-9-17-17Z" />,
  minus: <path d="M5 12h14" />,
  plus: <path d="M5 12h14M12 5v14" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  tools: <path d="m14 7 3 3 4-4a7 7 0 0 1-8 9l-7 7-4-4 7-7a7 7 0 0 1 9-8Z" />,
  bag: <path d="M4 7h16l1 14H3ZM8 8V6a4 4 0 0 1 8 0v2" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" /></>,
}

export function Icon({ name, className = 'h-6 w-6' }: { name: IconName; className?: string }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
