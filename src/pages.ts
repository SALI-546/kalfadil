import type { IconName } from './components/Icon'

export type Page = 'accueil' | 'garantie' | 'reprise' | 'reparable' | 'boutiques' | 'commander' | 'revendeur'

export const pages: Page[] = ['accueil', 'garantie', 'reprise', 'reparable', 'boutiques', 'commander', 'revendeur']

export const titles: Record<Page, string> = {
  accueil: 'Une lumière d’ici. Qui dure.',
  garantie: 'Vérifier ma garantie',
  reprise: 'Une seconde vie commence ici.',
  reparable: 'L’ampoule réparable',
  boutiques: 'Tout près de chez vous',
  commander: 'Votre prochaine lumière',
  revendeur: 'Espace revendeur',
}

export const nav: { page: Page; label: string; icon: IconName }[] = [
  { page: 'accueil', label: 'Accueil', icon: 'home' },
  { page: 'garantie', label: 'Garantie', icon: 'shield' },
  { page: 'reprise', label: 'Reprise', icon: 'recycle' },
  { page: 'boutiques', label: 'Boutiques', icon: 'pin' },
]

export const secondaryNav: { page: Page; label: string }[] = [
  { page: 'reparable', label: 'L’ampoule réparable' },
  { page: 'commander', label: 'Commander' },
  { page: 'revendeur', label: 'Espace revendeur' },
]

export type Go = (page: Page) => void
