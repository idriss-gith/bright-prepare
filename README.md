# Bright Prepare

Application web (Desktop & Mobile) de préparation aux tests de français universitaires, sans compte ni connexion requise, avec synthèse vocale française locale (TTS, 0 jeton API) et sauvegarde automatique dans le navigateur.

**Application en ligne :** https://idriss-gith.github.io/bright-prepare/

## Contenu inclus (`20h 19m` d'épreuves chronométrées)

- **Bright Language — Français** : 2 simulations officielles complètes (240 questions : écrit, grammaire & compréhension orale TTS, barème `0 à 5`) + 4 séries ciblées pièges (60 questions).
- **DELF (A1, A2, B1, B2 — Réforme 2020)** : 4 examens complets (Compréhension orale, Compréhension des écrits, Production écrite avec compteur de mots & grille FEI, Production orale avec minuteurs & enregistrement local).
- **DALF (C1 & C2)** : Textes d'idées approfondis, Synthèse stricte `200–240 mots`, Essai argumenté, dossier critique `700+ mots` et épreuves orales.
- **TCF Tout Public / DAP & TEF Études** : 76 QCM progressifs A1–C2 (écoute unique stricte) + 2 tâches rédactionnelles DAP et 60 QCM TEF Études (barème `0–699`).

**Total :** 648 items (625 QCM expliqués, 11 sujets de production écrite avec corrigés modèles, 12 épreuves orales), 195 pistes audio TTS françaises et 22 documents de lecture.

## Développement local

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
npm run preview
```

## Déploiement

Le code source est sur la branche `main` et la version statique compilée (`dist/`) est déployée sur la branche `gh-pages` pour GitHub Pages.
