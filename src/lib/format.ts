import { GARANTIE_MOIS, type Sale } from '../data/demo'

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export const money = (n: number) => `${n.toLocaleString('fr-FR')}\u00a0FCFA`
export const today = () => iso(new Date())

export function dateOffset(months: number) {
  const d = new Date()
  d.setMonth(d.getMonth() + months)
  return iso(d)
}

export function endDate(date: string) {
  const d = new Date(`${date}T12:00:00`)
  d.setMonth(d.getMonth() + GARANTIE_MOIS)
  return iso(d)
}

export const formatDate = (s: string) =>
  new Date(`${s}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

export const serial = (s: string) => s.trim().toUpperCase()
export const validSerial = (s: string) => /^RNS-\d{5,}$/.test(s)

// Dates calculées à partir du jour courant pour que les exemples restent valables.
export const initialSales = (): Sale[] => [
  { id: 'RNS-00127', date: dateOffset(-2), end: endDate(dateOffset(-2)) },
  { id: 'RNS-00042', date: dateOffset(-12), end: endDate(dateOffset(-12)) },
]

export const reprisesLabel = (n: number) =>
  n > 1 ? 'ampoules reprises et recyclées' : 'ampoule reprise et recyclée'
