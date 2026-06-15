---
description: Ouvre le dernier deck généré dans le navigateur.
---

Ouvre la présentation la plus récente :

1. Trouve le dossier le plus récent dans `PROJECTS/` (par date, ex. `ls -t PROJECTS/`).
2. Vérifie qu'il contient `index.html`. Sinon, propose de lancer `node scripts/render.mjs` sur son `deck.json`.
3. Ouvre-le : `open "PROJECTS/<dossier>/index.html"`.
4. Rappelle la navigation : flèches ← →, espace, `Home`/`End`, et `F11` pour le plein écran.

Si `PROJECTS/` est vide : invite à lancer `/onboarding` (1ʳᵉ fois) ou `/slides` + un brief.
