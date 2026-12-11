import { useState, type FormEvent } from 'react'
import { Button } from '../components/Button'
import { Field } from '../components/Field'
import { Icon } from '../components/Icon'
import { Message } from '../components/Message'
import { Picture } from '../components/Picture'
import { SectionHead } from '../components/SectionHead'
import { CULOTS, PRIX_AMPOULE, PUISSANCE, REMISE_REPRISE, type Culot } from '../data/demo'
import { money } from '../lib/format'
import { titles } from '../pages'

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, Math.floor(n) || min))
const culotLabel: Record<Culot, string> = { B22: 'À baïonnette', E27: 'À vis' }

export function Commander() {
  const [base, setBase] = useState<Culot>('B22')
  const [qty, setQty] = useState(1)
  const [returns, setReturns] = useState(0)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [reference, setReference] = useState('')

  const subtotal = qty * PRIX_AMPOULE
  const discount = Math.min(returns * REMISE_REPRISE, subtotal)
  const total = subtotal - discount

  function submit(e: FormEvent) {
    e.preventDefault()
    const digits = phone.replace(/[\s().-]/g, '').replace(/^(?:\+229|00229)/, '')
    if (name.trim().length < 2 || !/^01\d{8}$/.test(digits)) {
      setError('Indiquez votre nom et un numéro béninois à 10 chiffres commençant par 01.')
      return
    }
    setError('')
    setReference(`RNS-DEMO-${Date.now().toString().slice(-6)}`)
    window.scrollTo({ top: 0 })
  }

  if (reference) {
    return (
      <>
        <SectionHead eyebrow="Une lumière pour chez vous" title="Votre demande est confirmée">
          Ceci est une simulation. Aucune commande n’a été envoyée.
        </SectionHead>
        <div className="mx-auto max-w-2xl rounded-3xl bg-white p-6 md:p-8 md:p-8">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-soft text-teal">
            <Icon name="check" />
          </div>
          <h2 className="text-card font-extrabold text-navy">Merci, {name.trim()}.</h2>
          <p className="my-4 text-muted">Dans une vraie commande, le revendeur vous rappellerait pour convenir de la livraison.</p>
          <div className="my-6 grid gap-2 rounded-2xl bg-paper p-4">
            <p className="text-sm">Référence : {reference}</p>
            <p>{qty} × Renaissance {PUISSANCE} · {base}</p>
            <p>Reprises prévues : {returns} · Remise : {money(discount)}</p>
            <p>Téléphone : {phone}</p>
            <p className="border-t border-line pt-2 text-card font-bold">Total : {money(total)}</p>
            <p className="text-sm">Paiement à la livraison</p>
          </div>
          <Button onClick={() => setReference('')}>Modifier la demande</Button>
          <p className="mt-4 text-sm text-muted">Les coordonnées ne sont ni envoyées, ni enregistrées durablement.</p>
        </div>
      </>
    )
  }

  return (
    <>
      <SectionHead eyebrow="Une lumière pour chez vous" title={titles.commander}>
        Choisissez votre ampoule. Payez à la livraison, jamais en ligne.
      </SectionHead>
      <form onSubmit={submit} className="grid items-start gap-6 lg:grid-cols-3">
        <div className="grid gap-6 lg:col-span-2">
          <section className="rounded-3xl bg-white p-6 md:p-8">
            <h2 className="mb-2 text-card font-extrabold text-navy">1. Votre ampoule</h2>
            <p className="mb-6 text-muted">Ampoule LED Renaissance de {PUISSANCE} · {money(PRIX_AMPOULE)} l’ampoule.</p>
            <fieldset>
              <legend className="mb-2 font-semibold">Votre culot</legend>
              <div className="grid grid-cols-2 gap-4">
                {CULOTS.map((b) => (
                  <button
                    type="button"
                    key={b}
                    onClick={() => setBase(b)}
                    aria-pressed={base === b}
                    className={`relative rounded-2xl border-2 bg-white p-4 ${base === b ? 'border-navy' : 'border-line'}`}
                  >
                    {base === b && (
                      <span className="absolute right-2 top-2 rounded-full bg-navy p-1 text-white">
                        <Icon name="check" className="h-4 w-4" />
                      </span>
                    )}
                    <Picture cover={b === 'B22'} file={`${b.toLowerCase()}.png`} alt={`Ampoule ${PUISSANCE} avec culot ${b}`} className="mb-2 h-40 w-full" />
                    <strong className="block font-display text-card font-extrabold text-navy">{b}</strong>
                    <span className="text-sm text-muted">{culotLabel[b]}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <label htmlFor="quantity" className="font-semibold">Quantité</label>
              <div className="flex items-center rounded-full border border-line bg-white">
                <button type="button" aria-label="Diminuer la quantité" disabled={qty === 1} onClick={() => setQty(clamp(qty - 1, 1, 99))} className="flex h-12 w-12 items-center justify-center disabled:opacity-40">
                  <Icon name="minus" />
                </button>
                <input id="quantity" type="number" min="1" max="99" value={qty} onChange={(e) => setQty(clamp(Number(e.target.value), 1, 99))} className="w-16 border-0 px-0 text-center" />
                <button type="button" aria-label="Augmenter la quantité" disabled={qty === 99} onClick={() => setQty(clamp(qty + 1, 1, 99))} className="flex h-12 w-12 items-center justify-center disabled:opacity-40">
                  <Icon name="plus" />
                </button>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-teal-soft p-6 md:p-8">
            <h2 className="mb-2 flex items-center gap-2 text-card font-extrabold text-navy">
              <Icon name="recycle" />
              Une ampoule à rapporter ?
            </h2>
            <p className="mb-4 text-muted">{money(REMISE_REPRISE)} de remise par ampoule grillée rapportée. Toute marque acceptée.</p>
            <Field label="Nombre d’ampoules grillées">
              <input type="number" value={returns} min="0" max="99" onChange={(e) => setReturns(clamp(Number(e.target.value), 0, 99))} />
            </Field>
          </section>

          <section className="rounded-3xl bg-white p-6 md:p-8">
            <h2 className="mb-4 text-card font-extrabold text-navy">2. Vos coordonnées</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Votre nom">
                <input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} placeholder="Exemple : Amina" />
              </Field>
              <Field label="Votre téléphone" hint="10 chiffres, commençant par 01.">
                <input type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="+229 01 00 00 00 00" />
              </Field>
            </div>
            <p className="mt-4 text-sm text-muted">Données de démonstration uniquement. Rien n’est envoyé.</p>
          </section>
        </div>

        <aside className="rounded-3xl bg-white p-6 md:p-8 lg:sticky lg:top-6">
          <h2 className="mb-6 text-card font-extrabold text-navy">Votre récapitulatif</h2>
          <div className="grid gap-4">
            <p className="flex justify-between gap-4">
              <span>{qty} × {PUISSANCE} · {base}</span>
              <strong>{money(subtotal)}</strong>
            </p>
            <p className="flex justify-between gap-4 text-teal">
              <span>Reprise ({returns})</span>
              <strong>− {money(discount)}</strong>
            </p>
            <div className="flex flex-wrap justify-between gap-4 border-t border-line pt-4 text-card font-bold">
              <span>Total</span>
              <span>{money(total)}</span>
            </div>
          </div>
          <div className="my-6 rounded-2xl bg-paper p-4 text-sm">
            <strong className="block">Paiement à la livraison</strong>
            Aucun paiement en ligne. Le revendeur vous rappelle pour convenir de la livraison.
          </div>
          {error && (
            <div className="mb-4">
              <Message tone="error">{error}</Message>
            </div>
          )}
          <Button type="submit" className="w-full">Confirmer ma demande<Icon name="arrow" className="h-5 w-5" /></Button>
          <p className="mt-2 text-center text-sm text-muted">Simulation, sans engagement.</p>
        </aside>
      </form>
    </>
  )
}
