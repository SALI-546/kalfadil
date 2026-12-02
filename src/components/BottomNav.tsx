import { nav, type Page } from '../pages'
import { Icon } from './Icon'

export function BottomNav({ page }: { page: Page }) {
  return (
    <nav aria-label="Navigation mobile" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-white pb-safe shadow-nav lg:hidden">
      {nav.map((n) => (
        <a
          key={n.page}
          href={`#${n.page}`}
          aria-current={page === n.page ? 'page' : undefined}
          className={`flex min-h-16 flex-col items-center justify-center gap-1 text-sm ${page === n.page ? 'bg-mist font-bold text-navy' : 'text-muted'}`}
        >
          <Icon name={n.icon} />
          {n.label}
        </a>
      ))}
    </nav>
  )
}
