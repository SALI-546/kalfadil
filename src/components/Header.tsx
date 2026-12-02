import { nav, type Go, type Page } from '../pages'
import { Icon } from './Icon'
import { Picture } from './Picture'

export function Header({ page, go }: { page: Page; go: Go }) {
  return (
    <>
      <div className="bg-navy text-white">
        <div className="mx-auto flex max-w-content flex-wrap items-center justify-center gap-2 px-4 py-2 text-center text-sm md:px-8">
          <span className="h-2 w-2 rounded-full bg-mint" />
          Assemblée à Parakou. Pensée pour durer.
          <span className="rounded border border-white/40 px-2 font-semibold">Démonstration</span>
        </div>
      </div>
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex min-h-24 max-w-content items-center justify-between gap-4 px-4 md:px-8">
          <a href="#accueil" aria-label="Kalfadil, accueil" className="flex min-w-0 items-center gap-2">
            <Picture file="logo.jpeg" alt="Logo officiel Kalfadil, Au coeur de la lumière." className="h-16 w-16 shrink-0" />
            <span className="font-display text-card font-bold">
              Kalfadil
              <span className="block font-sans text-sm font-normal text-muted">La lumière de Parakou</span>
            </span>
          </a>
          <nav aria-label="Navigation principale" className="hidden items-center gap-2 lg:flex">
            {nav.map((n) => (
              <a
                key={n.page}
                href={`#${n.page}`}
                aria-current={page === n.page ? 'page' : undefined}
                className={`flex min-h-12 items-center rounded-lg px-4 text-base font-semibold ${page === n.page ? 'bg-mist text-navy' : 'text-muted hover:text-navy'}`}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <button
            onClick={() => go('commander')}
            aria-label="Commander"
            className="flex min-h-12 min-w-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-navy px-4 text-base font-bold text-white hover:bg-ocean"
          >
            <Icon name="bag" />
            <span className="hidden sm:inline">Commander</span>
          </button>
        </div>
      </header>
    </>
  )
}
