import { secondaryNav } from '../pages'

export function Footer() {
  return (
    <footer className="border-t border-line bg-white pb-24 lg:pb-8">
      <div className="mx-auto flex max-w-content flex-col justify-between gap-6 px-4 py-8 md:px-8 lg:flex-row">
        <div>
          <span className="font-display text-card font-bold">Kalfadil</span>
          <p className="mt-2 text-sm text-muted">Au coeur de la lumière.</p>
          <p className="mt-2 text-sm text-muted">Parakou, Bénin · Prototype de démonstration</p>
        </div>
        <nav aria-label="Liens complémentaires" className="flex flex-wrap items-start gap-x-6 gap-y-2">
          {secondaryNav.map((x) => (
            <a key={x.page} href={`#${x.page}`} className="inline-flex min-h-11 items-center text-sm font-semibold hover:underline">
              {x.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
