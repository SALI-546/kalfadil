import { useState } from 'react'
import { Button } from '../components/Button'
import { Field } from '../components/Field'
import { Icon } from '../components/Icon'
import { Message } from '../components/Message'
import { SectionHead } from '../components/SectionHead'
import { EXEMPLES_GARANTIE, REMISE_REPRISE, type Sale } from '../data/demo'
import { formatDate, money, serial, today, validSerial } from '../lib/format'
import { titles, type Go } from '../pages'

export function Garantie({ sales, go }: { sales: Sale[]; go: Go }) {
  const [value, setValue] = useState('')
  const [searched, setSearched] = useState<string | null>(null)
  const [error, setError] = useState('')

  const result = sales.find((s) => s.id === searched)
  const active = !!result && !result.exchanged && result.end >= today()

  const search = (input: string) => {
    const id = serial(input)
    setValue(id)
    if (!validSerial(id)) {
      setError('Saisissez un numéro comme RNS-00127.')
      setSearched(null)
      return
    }
    setError('')
    setSearched(id)
  }

  const verdict = active
    ? { tone: 'success' as const, title: 'Votre ampoule est sous garantie', text: `Garantie jusqu’au ${formatDate(result.end)}. Un souci ? Rendez-vous en boutique pour un échange immédiat.` }
    : result
      ? result.exchanged
        ? { tone: 'warning' as const, title: 'Cette ampoule a déjà été échangée', text: 'Elle a été remplacée sous garantie. Vérifiez le numéro de série de la nouvelle ampoule.' }
        : { tone: 'warning' as const, title: 'Votre garantie a expiré', text: `Fin de garantie : ${formatDate(result.end)}. Rapportez une ampoule grillée et profitez de ${money(REMISE_REPRISE)} de remise.` }
      : { tone: 'error' as const, title: 'Numéro inconnu', text: 'Vérifiez le numéro et réessayez. Une boutique peut aussi vous aider.' }
  const toShops = active || !result || !!result.exchanged

  return (
    <>
      <SectionHead eyebrow="Votre lumière, notre engagement" title={titles.garantie}>
        Une ampoule Renaissance est garantie 6 mois. Gardez son numéro de série.
      </SectionHead>
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <section className="rounded-3xl bg-white p-6 md:p-8 lg:col-span-2">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              search(value)
            }}
            className="grid gap-4"
          >
            <Field label="Numéro de série" hint="Vous le trouverez sur votre ampoule ou votre preuve de vente.">
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Exemple : RNS-00127"
                aria-invalid={!!error}
                aria-describedby={error ? 'serial-error' : undefined}
              />
            </Field>
            {error && <p id="serial-error" role="alert" className="text-danger">{error}</p>}
            <Button type="submit"><Icon name="shield" />Vérifier ma garantie</Button>
          </form>
          <div className="mt-6 border-t border-line pt-4">
            <p className="mb-2 text-sm text-muted">Essayez un exemple de démonstration :</p>
            <div className="flex flex-wrap gap-2">
              {EXEMPLES_GARANTIE.map((x) => (
                <button key={x.id} onClick={() => search(x.id)} className="min-h-11 rounded-full bg-paper px-4 text-sm font-semibold hover:bg-sand">
                  {x.id} · {x.label}
                </button>
              ))}
            </div>
          </div>
          {searched && (
            <div className="mt-6">
              <Message tone={verdict.tone}>
                <h2 className="mb-2 text-card font-bold">{verdict.title}</h2>
                <p>{verdict.text}</p>
              </Message>
              <div className="mt-4">
                <Button secondary onClick={() => go(toShops ? 'boutiques' : 'reprise')}>
                  {toShops ? 'Trouver une boutique' : 'Découvrir la reprise'}
                  <Icon name="arrow" className="h-5 w-5" />
                </Button>
              </div>
            </div>
          )}
        </section>
        <aside className="rounded-3xl bg-teal-soft p-6 md:p-8">
          <Icon name="shield" className="mb-4 h-8 w-8 text-teal" />
          <h2 className="text-card font-extrabold text-navy">6 mois, sans détour.</h2>
          <p className="mt-4 text-muted">
            Votre ampoule ne fonctionne plus pendant sa garantie ? Nous l’échangeons immédiatement en boutique.
          </p>
          <p className="mt-4 text-sm text-muted">Tous les numéros présentés ici sont fictifs.</p>
        </aside>
      </div>
    </>
  )
}
