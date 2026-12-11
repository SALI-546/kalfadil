import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Icon, type IconName } from '../components/Icon'
import { Picture } from '../components/Picture'
import { Eyebrow } from '../components/SectionHead'
import { CULOTS, PRIX_AMPOULE, PUISSANCE, REMISE_REPRISE, type Culot } from '../data/demo'
import { money, reprisesLabel } from '../lib/format'
import type { Go, Page } from '../pages'

const facts: { icon: IconName; title: string; text: string }[] = [
  { icon: 'shield', title: '9 mois', text: 'de garantie, échange immédiat' },
  { icon: 'tools', title: 'Réparable', text: 'la carte LED se remplace' },
  { icon: 'recycle', title: money(REMISE_REPRISE), text: 'de remise par ampoule rapportée' },
]

const services: { page: Page; eyebrow: string; title: string; text: string; image: string; tone: string }[] = [
  { page: 'garantie', eyebrow: '01 · Garantie', title: 'Neuf mois. Échange immédiat.', text: 'Chaque ampoule a son numéro de série. Vous vérifiez votre garantie en un instant.', image: 'e27.png', tone: 'bg-white text-ink' },
  { page: 'reparable', eyebrow: '02 · Réparable', title: 'On change la carte, on garde le boîtier.', text: 'Quand la carte LED grille, un professionnel la remplace. Moins de déchets.', image: 'carte-led.png', tone: 'bg-navy text-white' },
  { page: 'reprise', eyebrow: '03 · Reprise', title: 'Votre ampoule grillée vaut 100 FCFA.', text: 'Toutes marques acceptées. Rapportez-la, elle sera recyclée.', image: 'boitier.png', tone: 'bg-light text-ink' },
]

const culotText: Record<Culot, string> = { B22: 'Culot à baïonnette', E27: 'Culot à vis' }

export function Accueil({ go, collected }: { go: Go; collected: number }) {
  return (
    <>
      <section className="relative overflow-hidden bg-teal text-white">
        <Container className="grid items-center gap-8 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow className="text-light">Assemblée à Parakou · Bénin</Eyebrow>
            <h1 className="text-display font-extrabold leading-[0.95]">
              La lumière d’ici. <span className="text-light">Qui dure.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">
              Une ampoule LED de {PUISSANCE}, garantie 9 mois, réparable, et reprise quand elle grille.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="light" onClick={() => go('commander')}>Commander<Icon name="arrow" className="h-5 w-5" /></Button>
              <Button variant="ghost" onClick={() => go('garantie')}><Icon name="shield" className="h-5 w-5" />Vérifier ma garantie</Button>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-white/75">
              <Icon name="check" className="h-4 w-4 text-light" />
              Paiement à la livraison. Jamais en ligne.
            </p>
          </div>
          <div className="relative lg:col-span-5">
            <div className="glow absolute inset-0 scale-125" />
            <div className="relative flex min-h-product items-end justify-center gap-2">
              <Picture cover file="b22.png" alt={`Ampoule Renaissance ${PUISSANCE}, culot B22`} className="h-72 w-1/2 -rotate-6 drop-shadow-2xl" />
              <Picture file="e27.png" alt={`Ampoule Renaissance ${PUISSANCE}, culot E27`} className="h-72 w-1/2 rotate-6 drop-shadow-2xl" />
            </div>
            <div className="absolute right-0 top-0 flex h-28 w-28 rotate-6 flex-col items-center justify-center rounded-full bg-light text-center text-ink shadow-soft">
              <strong className="font-display text-card font-extrabold leading-none">{PRIX_AMPOULE}</strong>
              <span className="text-xs font-bold">FCFA l’ampoule</span>
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="Nos engagements" className="border-b border-line bg-paper">
        <Container className="grid gap-px md:grid-cols-3">
          {facts.map((f) => (
            <div key={f.title} className="flex items-center gap-4 py-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-soft text-teal">
                <Icon name={f.icon} />
              </span>
              <p className="text-muted">
                <strong className="block font-display text-card font-extrabold text-navy">{f.title}</strong>
                {f.text}
              </p>
            </div>
          ))}
        </Container>
      </section>

      <Container className="py-8">
        <p className="flex items-start gap-2 rounded-2xl bg-light-soft px-4 py-4 text-ink">
          <Icon name="bulb" className="mt-0.5 h-5 w-5 text-warning" />
          <span><strong>Projet en préparation.</strong> Aucune ampoule n’est encore vendue. Ce site montre comment le service fonctionnera.</span>
        </p>
      </Container>

      <section className="py-16">
        <Container>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Trois promesses</Eyebrow>
              <h2 className="max-w-2xl text-title font-extrabold leading-[1.05] text-navy">Une ampoule pensée pour durer, du début à la fin.</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <button
                key={s.page}
                onClick={() => go(s.page)}
                className={`group flex flex-col overflow-hidden rounded-3xl text-left transition-transform hover:-translate-y-1 md:last:col-span-2 lg:last:col-span-1 ${s.tone}`}
              >
                <div className="p-8 pb-0">
                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] opacity-70">{s.eyebrow}</p>
                  <h3 className="text-card font-extrabold leading-tight">{s.title}</h3>
                  <p className="mt-2 opacity-80">{s.text}</p>
                </div>
                <div className="relative mt-auto h-72 p-4 pt-8">
                  <Picture cover={s.image !== 'e27.png'} file={s.image} alt="" className={`h-full w-full ${s.image === 'e27.png' ? '' : 'rounded-2xl'}`} />
                  <span className="absolute bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy shadow-soft transition-transform group-hover:translate-x-1">
                    <Icon name="arrow" className="h-5 w-5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand py-24">
        <Container className="text-center">
          <Eyebrow>Notre conviction</Eyebrow>
          <h2 className="mx-auto max-w-4xl text-display font-extrabold leading-[0.95] text-navy">
            Réparer plutôt que <span className="text-teal">jeter.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            La plupart des ampoules vendues finissent à la poubelle au premier problème. Celle-ci s’ouvre, se répare et revient.
          </p>
          <Picture cover file="reparation.jpg" alt="Une personne répare une ampoule LED avec un fer à souder" className="mx-auto mt-12 aspect-[5/3] w-full max-w-4xl rounded-3xl shadow-soft" />
          <div className="mt-8 flex justify-center">
            <Button onClick={() => go('reparable')}>Voir comment elle fonctionne<Icon name="arrow" className="h-5 w-5" /></Button>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="mb-12">
            <Eyebrow>Un seul modèle</Eyebrow>
            <h2 className="text-title font-extrabold leading-[1.05] text-navy">Renaissance {PUISSANCE}, deux culots.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {CULOTS.map((c) => (
              <article key={c} className="grid grid-cols-5 items-center gap-4 rounded-3xl bg-white p-6 md:p-8">
                <div className="col-span-2 flex h-48 items-center justify-center rounded-2xl bg-paper p-4">
                  <Picture cover={c === 'B22'} file={`${c.toLowerCase()}.png`} alt={`Ampoule Renaissance ${PUISSANCE}, culot ${c}`} className="h-full w-full" />
                </div>
                <div className="col-span-3">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">{culotText[c]}</p>
                  <h3 className="mt-2 text-card font-extrabold text-navy">Renaissance {PUISSANCE} · {c}</h3>
                  <p className="mt-2 text-muted">Garantie 9 mois · Réparable</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <strong className="font-display text-card font-extrabold text-navy">{money(PRIX_AMPOULE)}</strong>
                    <button onClick={() => go('commander')} aria-label={`Commander la ${c}`} className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white hover:bg-ocean">
                      <Icon name="arrow" className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="grid overflow-hidden rounded-3xl bg-navy text-white md:grid-cols-2">
            <div className="p-8 md:p-12">
              <Eyebrow className="text-light">Moins de déchets, plus de lumière</Eyebrow>
              <h2 className="text-title font-extrabold leading-[1.05]">Une ampoule grillée ? Ce n’est pas la fin.</h2>
              <p className="mb-8 mt-4 text-white/80">
                Rapportez-la, même d’une autre marque. Repartez avec {money(REMISE_REPRISE)} de remise sur une ampoule Renaissance.
              </p>
              <Button variant="light" onClick={() => go('reprise')}>Découvrir la reprise<Icon name="arrow" className="h-5 w-5" /></Button>
            </div>
            <div className="flex flex-col items-center justify-center bg-ocean p-12 text-center">
              <strong className="font-display text-display font-extrabold leading-none text-light">{collected.toLocaleString('fr-FR')}</strong>
              <p className="mt-4 text-lg">{reprisesLabel(collected)}</p>
              <p className="mt-2 text-sm text-white/70">Compteur de démonstration. Il démarre à zéro.</p>
            </div>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <Icon name="package" className="h-4 w-4" />
            Les photos d’emballage sont d’anciens visuels. Les caractéristiques à retenir sont celles de ce site.
          </p>
        </Container>
      </section>
    </>
  )
}
