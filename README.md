# AEP‑WEPLIN • Plateforme (React)

Site vitrine/plateforme pour l’association d’éleveurs de porcs en Côte d’Ivoire.
Vente de **porcs vivants entiers**. Le client choisit de les **élever** ou de **consommer**.

## Démarrage (local)

1. Installer Node.js >= 18
2. Dans ce dossier :

```bash
npm install
npm run dev
```

Ouvrir ensuite `http://localhost:5173`.

## Structure

- `src/pages` : pages principales (Accueil, Porcs, Détails, Éleveurs, Partenaire, Contact)
- `src/data/*.json` : données de démonstration (à remplacer par une API plus tard)
- Envois de formulaires stockés en local (`localStorage`) pour la démo

## Déploiement rapide

- GitHub: poussez le repo puis activez GitHub Pages avec un workflow Vite (ou utilisez Netlify/Vercel).
- Remplacez les images/données par les vôtres.
- Ajoutez une vraie API (Node/Express + base de données) si besoin.

## Avertissement

- Les ventes portent sur des **animaux vivants**. Respectez les **réglementations locales** (transport, bien-être, abattage).
- Les paiements/logistique sont **hors plateforme** dans cette version démo.

## Déploiement GitHub Pages

1. Poussez ce dépôt sur GitHub, branche `main`.
2. Assurez-vous que `vite.config.js` contient `base: './'` (déjà configuré).
3. Allez dans **Settings → Pages** et sélectionnez **Source: GitHub Actions**.
4. À chaque `git push`, le site sera construit et déployé automatiquement.
