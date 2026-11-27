# Comprendre WordPress

Cours interactif en français pour une séance de 12 à 18 minutes. Les douze chapitres suivent Atelier Campus, de la première requête HTTP à une commande fictive.

## Démarrage local

Utilisez Node.js 22.12 ou supérieur, ou Node.js 20.19 ou supérieur dans la branche 20.

```sh
npm install
npm run dev
```

Ouvrez l’adresse locale affichée par Vite, généralement `http://localhost:5173/`. Un chapitre peut être ouvert directement, par exemple `/#architecture`. Le bouton **Mode présentation** agrandit le contenu et demande le plein écran lorsque le navigateur le permet.

## Build et vérifications

```sh
npm run typecheck
npm run build
npm run preview
```

Le build statique se trouve dans `dist/`. Il peut être servi localement avec ses images et ses polices. Les liens de documentation s’ouvrent à la demande.

```sh
npx playwright install chromium --only-shell
npm test
```

Les tests Playwright utilisent le build de production et démarrent leur propre aperçu sur le port 4173. Ils vérifient les simulations, la navigation, les tailles d’écran demandées, le rendu imprimé et des règles WCAG automatisées.

## Structure

- `src/App.tsx` gère la navigation, les préférences et les états partagés entre les scènes.
- `src/chapters/` regroupe les simulations et exercices. Les données restent en mémoire pendant la visite. Le pied de page permet de réinitialiser la démo.
- `src/diagrams/` contient les illustrations du cours et le modèle commun aux étapes de la requête, aux scénarios et à la carte finale.
- `public/assets/` rassemble les visuels des produits et les notices de licences.
- Le bouton **Imprimer la fiche mémo**, au chapitre 12, imprime une fiche A4 à l’aide de la feuille de styles d’impression.
- [Sources officielles](docs/sources.md) et [inventaire des visuels](docs/assets.md).
