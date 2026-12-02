import { Button } from '../components/Button'
import { Icon, type IconName } from '../components/Icon'
import { Message } from '../components/Message'
import { Picture } from '../components/Picture'
import { PRIX_AMPOULE, PUISSANCE, REMISE_REPRISE } from '../data/demo'
import { money, reprisesLabel } from '../lib/format'
import type { Go } from '../pages'

const engagements: { icon: IconName; title: string; desc: string }[] = [
  { icon: 'shield', title: '6 mois de tranquillité', desc: 'Un souci ? Un échange immédiat sous garantie.' },
  { icon: 'tools', title: 'Réparer, pas tout jeter', desc: 'Une carte remplaçable. Un boîtier que l’on garde.' },
  { icon: 'recycle', title: 'Votre ancienne ampoule compte', desc: `Toutes marques. ${money(REMISE_REPRISE)} de remise à la reprise.` },
]

export function Accueil({ go, collected }: { go: Go; collected: number }) {
  return (
    <>
      <section className="grid items-center gap-8 pb-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-soft px-4 py-2 text-sm font-semibold text-teal">
            <span className="h-2 w-2 rounded-full bg-teal" />
            Née ici, pour éclairer chez vous
          </p>
          <h1 className="max-w-xl font-display text-title font-bold leading-tight">
            Une lumière d’ici. <span className="text-ocean">Qui dure.</span>
          </h1>
          <p className="mt-4 max-w-lg text-base text-muted">
            L’ampoule de Parakou : garantie 6 mois, réparable, reprise quand elle grille.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Button onClick={() => go('garantie')}><Icon name="shield" />Vérifier ma garantie</Button>
            <Button secondary onClick={() => go('reprise')}><Icon name="recycle" />Rapporter une ampoule grillée</Button>
            <Button secondary onClick={() => go('boutiques')}><Icon name="pin" />Points de vente</Button>
            <Button secondary onClick={() => go('commander')}><Icon name="bag" />Commander</Button>
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted">
            <Icon name="check" className="h-4 w-4 text-teal" />
            Paiement à la livraison. Tout simplement.
          </p>
        </div>
        <div className="overflow-hidden rounded-3xl border border-line bg-hero p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-teal shadow-sm">Assemblée au Bénin</span>
            <Picture file="logo.jpeg" alt="Kalfadil. Au coeur de la lumière." className="h-20 w-20 rounded-xl bg-white p-1" />
          </div>
          <div className="relative flex min-h-product items-end justify-center gap-2 py-4">
            <div className="absolute bottom-6 left-6 right-6 h-10 rounded-full bg-navy/10 blur-xl" />
            <Picture cover file="b22.png" alt={`Ampoule Kalfadil ${PUISSANCE}, culot B22 à baïonnette`} className="relative h-56 w-1/2 -rotate-12 drop-shadow-lg" />
            <Picture file="e27.png" alt={`Ampoule Kalfadil ${PUISSANCE}, culot E27 à vis`} className="relative h-56 w-1/2 rotate-12 drop-shadow-lg" />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-4">
            <span className="text-sm font-semibold">Un seul modèle : {PUISSANCE}, culot B22 ou E27.</span>
            <span className="rounded-2xl bg-white px-4 py-2 shadow-sm">
              <strong className="text-card">{money(PRIX_AMPOULE)}</strong>
              <span className="text-sm text-muted"> l’ampoule</span>
            </span>
          </div>
        </div>
      </section>

      <div className="mb-8">
        <Message>
          <strong>Projet en préparation.</strong> Aucune ampoule n’est encore vendue. Ce site montre comment le service fonctionnera.
        </Message>
      </div>

      <section aria-label="Nos engagements" className="mb-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {engagements.map((x) => (
          <div key={x.title} className="flex gap-4 rounded-2xl border border-line bg-white p-6 md:last:col-span-2 lg:last:col-span-1">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal">
              <Icon name={x.icon} />
            </span>
            <div>
              <h2 className="text-card font-bold">{x.title}</h2>
              <p className="mt-2 text-base text-muted">{x.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="grid overflow-hidden rounded-3xl bg-teal text-white md:grid-cols-2">
        <div className="p-6 md:p-8">
          <p className="mb-2 text-sm font-semibold">Moins de déchets, plus de lumière</p>
          <h2 className="font-display text-title font-bold">Une ampoule grillée ? Ce n’est pas la fin.</h2>
          <p className="mb-6 mt-4">
            Rapportez-la, même d’une autre marque. Repartez avec {money(REMISE_REPRISE)} de remise sur une ampoule Kalfadil.
          </p>
          <Button secondary onClick={() => go('reprise')}>Découvrir la reprise<Icon name="arrow" /></Button>
        </div>
        <div className="flex flex-col items-center justify-center border-t border-white/20 p-8 text-center md:border-l md:border-t-0">
          <Icon name="recycle" className="mb-4 h-10 w-10 text-mint" />
          <strong className="font-display text-title">{collected.toLocaleString('fr-FR')}</strong>
          <p className="mt-2">{reprisesLabel(collected)}</p>
          <span className="mt-2 text-sm">Compteur de démonstration</span>
        </div>
      </section>

      <section className="mt-12 grid items-center gap-6 rounded-2xl border border-line bg-white p-6 md:grid-cols-3">
        <div className="flex justify-center rounded-xl bg-mist p-4">
          <Picture file="boite-verte.png" alt="Boîte verte Kalfadil, ancien visuel d’emballage" className="h-48 w-full" />
        </div>
        <div className="md:col-span-2">
          <p className="mb-2 text-sm font-bold text-teal">Pensée pour une seconde vie</p>
          <h2 className="font-display text-card font-bold">À l’intérieur, tout change.</h2>
          <p className="my-4 text-muted">
            Quand la carte grille, on la remplace et on garde le boîtier. Découvrez notre ampoule réparable de {PUISSANCE}.
          </p>
          <Button secondary onClick={() => go('reparable')}>Voir comment elle fonctionne<Icon name="arrow" /></Button>
          <p className="mt-4 text-sm text-muted">
            Ancien visuel d’emballage. Les caractéristiques du prototype sont indiquées sur cette page.
          </p>
        </div>
      </section>
    </>
  )
}
