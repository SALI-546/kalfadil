import { Button } from './Button'
import { Icon } from './Icon'

export type Preview = 'normal' | 'chargement' | 'vide' | 'erreur'

const previews: Preview[] = ['normal', 'chargement', 'vide', 'erreur']

const content = {
  chargement: { icon: 'sun', title: 'Chargement de la démonstration…', action: 'Revenir au contenu' },
  vide: { icon: 'bulb', title: 'Rien à afficher pour le moment', action: 'Revenir au contenu' },
  erreur: { icon: 'tools', title: 'Une erreur est survenue', action: 'Réessayer' },
} as const

export function PreviewState({ preview, screen, back }: { preview: Exclude<Preview, 'normal'>; screen: string; back: () => void }) {
  const c = content[preview]
  return (
    <div className="rounded-3xl border border-line bg-white px-6 py-16 text-center" aria-live="polite">
      <Icon name={c.icon} className={`mx-auto mb-4 h-10 w-10 ${preview === 'chargement' ? 'motion-safe:animate-pulse' : ''}`} />
      <h1 className="mb-4 text-title font-extrabold leading-[1.05] text-navy">{c.title}</h1>
      <p className="mb-6 text-muted">État simulé de l’écran « {screen} ». Vos données ne changent pas.</p>
      <Button onClick={back}>{c.action}</Button>
    </div>
  )
}

export function DemoStates({ preview, setPreview }: { preview: Preview; setPreview: (p: Preview) => void }) {
  return (
    <details className="rounded-2xl border border-dashed border-line px-4 py-2 text-sm text-muted">
      <summary className="flex min-h-11 cursor-pointer items-center font-semibold">États de démonstration</summary>
      <div className="flex flex-wrap gap-2 pb-4">
        {previews.map((x) => (
          <button
            key={x}
            aria-pressed={preview === x}
            onClick={() => setPreview(x)}
            className={`min-h-11 rounded-full border px-4 capitalize ${preview === x ? 'border-navy bg-navy text-white' : 'border-line bg-white'}`}
          >
            {x}
          </button>
        ))}
      </div>
      <p className="pb-2">États simulés. Données temporaires, réinitialisées au rechargement.</p>
    </details>
  )
}
