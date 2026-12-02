import { nav, type Page } from '../pages'
import { Icon } from './Icon'

export function BottomNav({ page }: { page: Page }) {
  return (
    <nav aria-label="Navigation mobile" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-white/95 pb-safe shadow-nav backdrop-blur lg:hidden">
      {nav.map((n) => {
        const active = page === n.page
        return (
          <a
            key={n.page}
            href={`#${n.page}`}
            aria-current={active ? 'page' : undefined}
            className={`flex min-h-16 flex-col items-center justify-center gap-1 text-xs ${active ? 'font-bold text-navy' : 'text-muted'}`}
          >
            <span className={`flex h-8 w-14 items-center justify-center rounded-full ${active ? 'bg-light' : ''}`}>
              <Icon name={n.icon} className="h-5 w-5" />
            </span>
            {n.label}
          </a>
        )
      })}
    </nav>
  )
}
