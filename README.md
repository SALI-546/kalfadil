# Renaissance — Au coeur de la lumière

Prototype de démonstration du projet Renaissance : une ampoule LED de 15 W assemblée à Parakou (Bénin), garantie 6 mois, réparable, et reprise quand elle grille.

## Ce que montre ce prototype

Le site présente le service tel qu'il fonctionnera, en sept écrans :

- **Accueil** : le produit, son prix et les trois engagements.
- **Vérifier ma garantie** : recherche par numéro de série (format `RNS-00127`).
- **Reprise** : une ampoule grillée de toute marque donne 150 FCFA de remise.
- **L'ampoule réparable** : le boîtier se garde, la carte LED se remplace.
- **Points de vente** : boutiques de vente et de reprise à Parakou.
- **Commander** : choix du culot (B22 ou E27), quantité, reprises, total.
- **Espace revendeur** : enregistrer une vente, un échange sous garantie, des reprises.

## À savoir avant de l'utiliser

**Ceci est une démonstration.** Le projet n'a pas encore démarré : aucune ampoule n'est vendue et aucune ampoule n'a été reprise.

- Les boutiques, les téléphones et les numéros de série sont fictifs.
- Aucune commande n'est envoyée et aucun paiement n'est possible.
- Rien n'est enregistré : les données s'effacent quand on recharge la page.
- Le compteur des ampoules reprises démarre à zéro.
- Les photos d'emballage sont d'anciens visuels. Les caractéristiques à retenir sont celles du site : un seul modèle, 15 W.

## Installer et lancer

Il faut [Node.js](https://nodejs.org) 20.19 ou plus récent, et [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Le site s'ouvre ensuite à l'adresse affichée dans le terminal (par défaut `http://localhost:5173`).

Pour vérifier le code et construire la version à mettre en ligne :

```bash
pnpm exec tsc --noEmit
pnpm build
```

Le résultat se trouve dans le dossier `dist`.

## Organisation du code

| Dossier ou fichier | Contenu |
|---|---|
| `src/screens/` | Un fichier par écran |
| `src/components/` | Les composants communs (boutons, champs, en-tête, navigation) |
| `src/data/demo.ts` | Le prix, la remise et toutes les données fictives |
| `src/lib/format.ts` | La mise en forme des prix, des dates et des numéros de série |
| `src/index.css` | Les couleurs, les polices et les tailles de texte |
| `public/images/renaissance/` | Le logo et les photos du produit |

Le prix de l'ampoule se change à un seul endroit : la constante `PRIX_AMPOULE` dans `src/data/demo.ts`.

## Technique

React 19, Vite, TypeScript et Tailwind CSS v4. Polices : Merriweather et Source Sans 3.
