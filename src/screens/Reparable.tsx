import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { Message } from '../components/Message'
import { Picture } from '../components/Picture'
import { SectionHead } from '../components/SectionHead'
import { PUISSANCE } from '../data/demo'
import { titles, type Go } from '../pages'

const parts = [
  { image: 'boitier.png', title: 'Un boîtier que l’on garde', desc: `Modèle ${PUISSANCE}. Hauteur : 11 cm. Largeur : 6,5 cm, bague incluse. Ouverture supérieure : 2,5 cm.` },
  { image: 'carte-led.png', title: 'Une carte LED remplaçable', desc: `La carte de ${PUISSANCE} est remplacée. Le boîtier continue sa vie si elle peut tenir. Moins de pièces à jeter.` },
]

const boxes = [
  { file: 'boite-verte.png', title: 'La boîte verte' },
  { file: 'boite-noire.png', title: 'La boîte noire' },
  { file: 'emballage.png', title: 'L’emballage à plat' },
]

export function Reparable({ go, openImage }: { go: Go; openImage: (title: string, image: string) => void }) {
  return (
    <>
      <SectionHead eyebrow="Garder l’essentiel" title={titles.reparable}>
        Quand la carte grille, on la remplace et on garde ou on récycle le boîtier.
      </SectionHead>
      <figure className="mb-6 overflow-hidden rounded-3xl bg-white">
        <Picture cover file="reparation.jpg" alt="Une personne répare une ampoule LED avec un fer à souder" className="aspect-[5/3] w-full md:aspect-[2/1]" />
        <figcaption className="px-6 py-4 text-muted md:px-8">Une ampoule ouverte et réparée au fer à souder.</figcaption>
      </figure>
      <div className="grid gap-6 md:grid-cols-2">
        {parts.map((x) => (
          <article key={x.image} className="rounded-3xl bg-white p-6 md:p-8">
            <button
              onClick={() => openImage(x.title, x.image)}
              className="mb-4 flex min-h-product w-full items-center justify-center rounded-2xl bg-paper p-4"
              aria-label={`Agrandir : ${x.title}`}
            >
              <Picture file={x.image} alt={x.title} className="h-72 w-full" />
            </button>
            <h2 className="text-card font-extrabold text-navy">{x.title}</h2>
            <p className="mt-2 text-muted">{x.desc}</p>
          </article>
        ))}
      </div>
      <div className="my-6">
        <Message tone="warning">
          Pour votre sécurité, confiez la réparation à un professionnel. Toute intervention se fait courant coupé.
        </Message>
      </div>
      <h2 className="mb-4 text-card font-extrabold text-navy">Les emballages Renaissance</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {boxes.map((x) => (
          <button
            key={x.file}
            onClick={() => openImage(x.title, x.file)}
            aria-label={`Agrandir : ${x.title}`}
            className="rounded-3xl bg-white p-6 md:p-8 text-left hover:border-teal md:last:col-span-2 lg:last:col-span-1"
          >
            <Picture file={x.file} alt={x.title} className="mb-4 h-48 w-full" />
            <span className="flex items-center justify-between font-bold">
              {x.title}
              <Icon name="plus" />
            </span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">
        Anciens visuels d’emballage. Les caractéristiques du prototype sont indiquées sur cette page.
      </p>
      <div className="mt-8">
        <Button onClick={() => go('boutiques')}>Trouver une boutique<Icon name="arrow" className="h-5 w-5" /></Button>
      </div>
    </>
  )
}
