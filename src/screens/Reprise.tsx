import { Button } from '../components/Button'
import { Icon, type IconName } from '../components/Icon'
import { SectionHead } from '../components/SectionHead'
import { REMISE_REPRISE } from '../data/demo'
import { money, reprisesLabel } from '../lib/format'
import { titles, type Go } from '../pages'

const steps: { title: string; desc: string; icon: IconName }[] = [
  { title: 'Rapportez votre ampoule', desc: 'Trouvez un point de reprise à Parakou. Apportez votre ampoule grillée.', icon: 'pin' },
  { title: 'Toutes les marques sont acceptées', desc: 'Kalfadil ou une autre marque. Chacune mérite une seconde vie.', icon: 'bulb' },
  { title: `Recevez ${money(REMISE_REPRISE)} de remise`, desc: 'La remise s’applique sur une ampoule Kalfadil.', icon: 'recycle' },
]

export function Reprise({ go, collected }: { go: Go; collected: number }) {
  return (
    <>
      <SectionHead eyebrow="Le bon geste, tout simplement" title={titles.reprise}>
        Votre ampoule ne s’allume plus ? Elle a encore de la valeur.
      </SectionHead>
      <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {steps.map((x, i) => (
          <div key={x.title} className="rounded-2xl border border-line bg-white p-6 md:last:col-span-2 lg:last:col-span-1">
            <div className="mb-6 flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal font-bold text-white">{i + 1}</span>
              <Icon name={x.icon} className="h-8 w-8 text-teal" />
            </div>
            <h2 className="mb-2 font-display text-card font-bold">{x.title}</h2>
            <p className="text-muted">{x.desc}</p>
          </div>
        ))}
      </div>
      <div className="grid items-center gap-8 rounded-3xl bg-teal p-6 text-white md:grid-cols-2 md:p-8">
        <div>
          <Icon name="recycle" className="mb-4 h-10 w-10" />
          <h2 className="font-display text-title font-bold">Ensemble, on fait la différence.</h2>
          <p className="mt-4">Les ampoules grillées sont reprises pour être recyclées.</p>
        </div>
        <div className="text-center">
          <strong className="font-display text-title">{collected.toLocaleString('fr-FR')}</strong>
          <p>{reprisesLabel(collected)}</p>
          <p className="mt-2 text-sm">Compteur de démonstration. Il démarre à zéro : le projet n’a pas encore commencé.</p>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button onClick={() => go('boutiques')}>Trouver un point de reprise<Icon name="pin" /></Button>
        <Button secondary onClick={() => go('commander')}>Commander avec une reprise<Icon name="arrow" /></Button>
      </div>
    </>
  )
}
