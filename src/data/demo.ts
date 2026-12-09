// Données fictives du prototype : rien ici ne décrit une vente réelle.
export const PRIX_AMPOULE = 800
export const REMISE_REPRISE = 100
export const PUISSANCE = '15\u00a0W'
export const CULOTS = ['B22', 'E27'] as const
export const GARANTIE_MOIS = 9
export const REPRISES_DEPART = 0

export type Culot = (typeof CULOTS)[number]
export type Sale = { id: string; date: string; end: string; exchanged?: boolean }
export type Shop = { name: string; area: string; hours: string; phone: string; sale: boolean; take: boolean }

export const EXEMPLES_GARANTIE = [
  { id: 'RNS-00127', label: 'Valide' },
  { id: 'RNS-00042', label: 'Expirée' },
  { id: 'RNS-99999', label: 'Inconnu' },
]

export const shops: Shop[] = [
  { name: 'La Lumière du quartier', area: 'Zongo', hours: 'Lun. – sam. · 8 h – 19 h', phone: '+229 01 00 00 10 01', sale: true, take: true },
  { name: 'Le Comptoir du soleil', area: 'Albarika', hours: 'Lun. – sam. · 9 h – 18 h', phone: '+229 01 00 00 10 02', sale: true, take: false },
  { name: 'La Maison éclairée', area: 'Banikanni', hours: 'Lun. – sam. · 8 h – 18 h', phone: '+229 01 00 00 10 03', sale: true, take: true },
  { name: 'Le Relais circulaire', area: 'Guéma', hours: 'Mar. – sam. · 9 h – 17 h', phone: '+229 01 00 00 10 04', sale: false, take: true },
]
