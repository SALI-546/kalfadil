import type { Page } from '../pages'
import { Icon, type IconName } from './Icon'
import { Picture } from './Picture'

const columns: { title: string; links: { page: Page; label: string }[] }[] = [
  { title: 'Le produit', links: [{ page: 'reparable', label: 'L’ampoule réparable' }, { page: 'commander', label: 'Commander' }] },
  { title: 'Services', links: [{ page: 'garantie', label: 'Vérifier ma garantie' }, { page: 'reprise', label: 'Reprise des ampoules' }, { page: 'boutiques', label: 'Points de vente' }] },
  { title: 'Professionnels', links: [{ page: 'revendeur', label: 'Espace revendeur' }] },
]

const contact: { icon: IconName; text: string }[] = [
  { icon: 'pin', text: 'Atelier d’Amanwignon, Parakou, Bénin' },
  { icon: 'chat', text: 'WhatsApp : +229\u00a001\u00a000\u00a000\u00a000\u00a000' },
  { icon: 'clock', text: 'Lun. – sam. · 8 h – 18 h' },
]

export function Footer() {
  return (
    <footer className="bg-night pb-24 text-white lg:pb-0">
      <div className="mx-auto max-w-content px-4 md:px-8">
        <div className="grid gap-12 border-b border-white/15 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2">
              <Picture file="logo.jpeg" alt="" className="h-12 w-12 rounded-full bg-white" />
              <span className="font-display text-card font-extrabold">Renaissance</span>
            </div>
            <p className="mt-6 font-display text-title font-extrabold leading-tight text-light">Au coeur de la lumière.</p>
            <p className="mt-4 max-w-sm text-white/70">Une ampoule LED de 15 W assemblée à Parakou. Garantie, réparable, reprise quand elle grille.</p>
          </div>
          <nav aria-label="Plan du site" className="grid gap-8 sm:grid-cols-3 lg:col-span-5">
            {columns.map((c) => (
              <div key={c.title}>
                <h2 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-white/50">{c.title}</h2>
                <ul className="grid gap-1">
                  {c.links.map((l) => (
                    <li key={l.page}>
                      <a href={`#${l.page}`} className="inline-flex min-h-11 items-center text-white/85 hover:text-light">{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="lg:col-span-3">
            <h2 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-white/50">Nous trouver</h2>
            <ul className="grid gap-4">
              {contact.map((c) => (
                <li key={c.text} className="flex gap-2 text-white/85">
                  <Icon name={c.icon} className="mt-0.5 h-5 w-5 text-light" />
                  {c.text}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-white/50">Coordonnées fictives de démonstration.</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Renaissance · Parakou, Bénin</p>
          <p>Prototype de démonstration · Données fictives · Aucune vente réelle</p>
        </div>
      </div>
    </footer>
  )
}
