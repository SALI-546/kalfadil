import { nav, type Go, type Page } from '../pages'
import { Icon } from './Icon'
import { Picture } from './Picture'

export function Header({ page, go }: { page: Page; go: Go }) {
  return (
    <>
      <div className="bg-night text-white">
        <p className="mx-auto flex max-w-content flex-wrap items-center justify-center gap-2 px-4 py-2 text-center text-sm">
          <span className="rounded-full bg-light px-2 text-xs font-bold uppercase tracking-wider text-ink">Démonstration</span>
          Prototype : données fictives, aucune vente réelle.
        </p>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex min-h-20 max-w-content items-center justify-between gap-4 px-4 md:px-8">
          <a href="#accueil" aria-label="Renaissance, accueil" className="flex min-w-0 items-center gap-2">
            <Picture file="logo.jpeg" alt="" className="h-12 w-12 shrink-0 rounded-full" />
            <span className="font-display text-card font-extrabold tracking-tight text-navy">Renaissance</span>
          </a>
          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <a
                key={n.page}
                href={`#${n.page}`}
                aria-current={page === n.page ? 'page' : undefined}
                className={`flex min-h-11 items-center rounded-full px-4 text-base font-medium transition-colors ${page === n.page ? 'bg-navy text-white' : 'text-ink hover:bg-sand'}`}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <button
            onClick={() => go('commander')}
            aria-label="Commander"
            className="flex min-h-12 min-w-12 shrink-0 items-center justify-center gap-2 rounded-full bg-navy px-4 text-base font-bold text-white hover:bg-ocean sm:px-6"
          >
            <Icon name="bag" className="h-5 w-5" />
            <span className="hidden sm:inline">Commander</span>
          </button>
        </div>
      </header>
    </>
  )
}
