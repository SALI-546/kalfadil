import { useState, type Dispatch, type FormEvent, type SetStateAction } from 'react'
import { Button } from '../components/Button'
import { Field } from '../components/Field'
import { Icon } from '../components/Icon'
import { Message } from '../components/Message'
import { SectionHead } from '../components/SectionHead'
import { CULOTS, PUISSANCE, type Sale } from '../data/demo'
import { endDate, formatDate, serial, today, validSerial } from '../lib/format'
import { titles } from '../pages'

const tabs = ['Vente', 'Échange', 'Reprises'] as const
type Tab = (typeof tabs)[number]

const headings: Record<Tab, string> = {
  Vente: 'Enregistrer une vente',
  Échange: 'Échanger sous garantie',
  Reprises: 'Compter les ampoules reprises',
}
const submitLabels: Record<Tab, string> = { Vente: 'la vente', Échange: 'l’échange', Reprises: 'les reprises' }
const variants = CULOTS.map((c) => `${PUISSANCE} · ${c}`)

type Props = {
  sales: Sale[]
  setSales: Dispatch<SetStateAction<Sale[]>>
  collected: number
  addCollected: (n: number) => void
  history: string[]
  addHistory: (s: string) => void
  reset: () => void
}

export function Revendeur({ sales, setSales, collected, addCollected, history, addHistory, reset }: Props) {
  const [tab, setTab] = useState<Tab>('Vente')
  const [id, setId] = useState('')
  const [newId, setNewId] = useState('')
  const [date, setDate] = useState(today)
  const [count, setCount] = useState(1)
  const [variant, setVariant] = useState(variants[0])
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null)

  const fail = (text: string) => setMessage({ text, ok: false })
  const succeed = (text: string) => setMessage({ text, ok: true })

  function submit(e: FormEvent) {
    e.preventDefault()
    const n = serial(id)
    const replacement = serial(newId)

    if (tab === 'Reprises') {
      if (!Number.isInteger(count) || count < 1 || count > 9999) return fail('Indiquez une quantité entre 1 et 9 999.')
      const s = count > 1 ? 's' : ''
      addCollected(count)
      addHistory(`${count} ampoule${s} reprise${s}`)
      return succeed(`${count} reprise${s} enregistrée${s}. Le compteur est à jour.`)
    }

    if (!validSerial(n)) return fail('Le numéro doit suivre le format RNS-00127.')
    if (!date || date > today()) return fail('La date ne peut pas être dans le futur.')

    if (tab === 'Vente') {
      if (sales.some((s) => s.id === n)) return fail('Ce numéro est déjà enregistré.')
      setSales((s) => [...s, { id: n, date, end: endDate(date) }])
      addHistory(`Vente ${n} · ${variant}`)
      succeed(`Vente enregistrée. Garantie jusqu’au ${formatDate(endDate(date))}.`)
      setId('')
      return
    }

    const old = sales.find((s) => s.id === n)
    if (!old) return fail('Ce numéro est inconnu.')
    if (old.exchanged) return fail('Cette ampoule a déjà été échangée.')
    if (old.end < date || old.end < today() || date < old.date) {
      return fail('La garantie doit être valide. La date doit être postérieure à la vente.')
    }
    if (!validSerial(replacement) || sales.some((s) => s.id === replacement)) {
      return fail('Le nouveau numéro doit être valide et ne pas être déjà utilisé.')
    }
    // Le nouveau numéro garde la date de fin de garantie de l'ancien.
    setSales((s) => [...s.map((x) => (x.id === n ? { ...x, exchanged: true } : x)), { id: replacement, date, end: old.end }])
    addHistory(`Échange ${n} → ${replacement}`)
    succeed(`Échange enregistré. La garantie reste valable jusqu’au ${formatDate(old.end)}.`)
    setId('')
    setNewId('')
  }

  const stats = [
    { label: 'Numéros enregistrés', value: sales.length },
    { label: 'Échanges effectués', value: sales.filter((s) => s.exchanged).length },
    { label: 'Ampoules reprises', value: collected },
  ]

  return (
    <>
      <SectionHead eyebrow="Au service des revendeurs" title={titles.revendeur}>
        Démonstration — sans connexion. Les données restent dans cette session.
      </SectionHead>
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {stats.map((x) => (
          <div key={x.label} className="rounded-3xl bg-white p-6 md:p-8">
            <p className="text-sm text-muted">{x.label}</p>
            <strong className="mt-2 block font-display text-title font-extrabold leading-[1.05]">{x.value.toLocaleString('fr-FR')}</strong>
          </div>
        ))}
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <section className="rounded-3xl bg-white p-6 md:p-8 lg:col-span-2">
          <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Type d’opération">
            {tabs.map((t) => (
              <button
                key={t}
                aria-pressed={tab === t}
                onClick={() => {
                  setTab(t)
                  setMessage(null)
                  setId('')
                  setNewId('')
                }}
                className={`min-h-12 rounded-full px-6 font-bold ${tab === t ? 'bg-navy text-white' : 'bg-paper hover:bg-sand'}`}
              >
                {t}
              </button>
            ))}
          </div>
          <h2 className="mb-4 text-card font-extrabold text-navy">{headings[tab]}</h2>
          <form onSubmit={submit} className="grid gap-4">
            {tab === 'Reprises' ? (
              <Field label="Nombre d’ampoules reprises">
                <input type="number" min="1" max="9999" required value={count} onChange={(e) => setCount(Number(e.target.value))} />
              </Field>
            ) : (
              <>
                <Field label={tab === 'Échange' ? 'Ancien numéro de série' : 'Numéro de série'}>
                  <input required value={id} onChange={(e) => setId(e.target.value)} placeholder="RNS-00128" />
                </Field>
                {tab === 'Échange' ? (
                  <Field label="Nouveau numéro de série" hint="L’échange conserve la date de fin de garantie initiale.">
                    <input value={newId} onChange={(e) => setNewId(e.target.value)} required placeholder="RNS-00129" />
                  </Field>
                ) : (
                  <Field label="Modèle vendu">
                    <select value={variant} onChange={(e) => setVariant(e.target.value)}>
                      {variants.map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                  </Field>
                )}
                <Field label={tab === 'Vente' ? 'Date de vente' : 'Date d’échange'}>
                  <input type="date" required value={date} max={today()} onChange={(e) => setDate(e.target.value)} />
                </Field>
              </>
            )}
            {message && <Message tone={message.ok ? 'success' : 'error'}>{message.text}</Message>}
            <Button type="submit"><Icon name="check" />Enregistrer {submitLabels[tab]}</Button>
          </form>
        </section>
        <aside className="rounded-3xl bg-white p-6 md:p-8">
          <h2 className="mb-4 text-card font-extrabold text-navy">Cette session</h2>
          {history.length ? (
            <ul className="grid gap-2">
              {history.map((s, i) => (
                <li key={`${i}-${s}`} className="break-words border-b border-line pb-2 text-sm">{s}</li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">Aucune opération pour le moment. Enregistrez une vente pour commencer.</p>
          )}
          <button onClick={reset} className="mt-4 min-h-11 text-sm font-semibold text-danger underline underline-offset-4">
            Réinitialiser la démonstration
          </button>
        </aside>
      </div>
    </>
  )
}
