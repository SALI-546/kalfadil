import { useState } from 'react'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { Message } from '../components/Message'
import { SectionHead } from '../components/SectionHead'
import { shops } from '../data/demo'
import { titles } from '../pages'

const filters = ['Tous', 'Vente', 'Reprise'] as const
type Filter = (typeof filters)[number]

export function Boutiques({ onCall }: { onCall: (text: string) => void }) {
  const [filter, setFilter] = useState<Filter>('Tous')
  const filtered = shops.filter((s) => filter === 'Tous' || (filter === 'Vente' ? s.sale : s.take))

  return (
    <>
      <SectionHead eyebrow="À Parakou" title={titles.boutiques}>
        Acheter une ampoule, faire un échange ou rapporter une ampoule grillée.
      </SectionHead>
      <Message>Adresses, boutiques et téléphones fictifs. Aucun appel réel dans cette démonstration.</Message>
      <div className="my-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer les boutiques">
        {filters.map((x) => (
          <button
            key={x}
            aria-pressed={filter === x}
            onClick={() => setFilter(x)}
            className={`min-h-11 rounded-full border px-6 font-semibold ${filter === x ? 'border-navy bg-navy text-white' : 'border-line bg-white'}`}
          >
            {x}
          </button>
        ))}
        <p className="ml-auto text-sm text-muted" aria-live="polite">
          {filtered.length} point{filtered.length > 1 ? 's' : ''} disponible{filtered.length > 1 ? 's' : ''}
        </p>
      </div>
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white p-8 text-center">
          <p className="mb-4 text-muted">Aucun point ne correspond à ce filtre.</p>
          <Button secondary onClick={() => setFilter('Tous')}>Voir tous les points</Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <article key={s.name} className="flex flex-col rounded-3xl bg-white p-6 md:p-8">
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-soft text-teal">
                  <Icon name="pin" />
                </span>
                <span className="rounded-full bg-light-soft px-4 py-1 text-xs font-bold uppercase tracking-wider text-warning">Démonstration</span>
              </div>
              <h2 className="text-card font-extrabold text-navy">{s.name}</h2>
              <p className="mb-4 mt-2 font-semibold text-teal">{s.area} · Parakou</p>
              <p className="text-muted">{s.hours}</p>
              <p className="mt-2 break-words text-muted">{s.phone}</p>
              <div className="mb-6 mt-4 flex flex-wrap gap-2">
                {s.sale && <span className="rounded-full bg-paper px-4 py-1 text-sm">Vente et échange</span>}
                {s.take && <span className="rounded-full bg-teal-soft px-4 py-1 text-sm text-teal">Reprise</span>}
              </div>
              <Button
                secondary
                className="mt-auto w-full"
                onClick={() => onCall(`${s.name} : ${s.phone}. Numéro fictif. Aucun appel n’est lancé dans cette démonstration.`)}
              >
                <Icon name="phone" />
                Appeler
              </Button>
            </article>
          ))}
        </div>
      )}
    </>
  )
}
