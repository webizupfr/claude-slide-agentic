---
description: Convertit une présentation HTML brandée (dans /PROJECTS/) en fichier .pptx 16:9 via screenshot Playwright + python-pptx.
---

Tu vas activer le skill **slides-to-pptx** (voir `.claude/skills/slides-to-pptx/SKILL.md`).

Argument utilisateur (chemin du projet, optionnel) :
$ARGUMENTS

Étapes obligatoires :
1. Lis `.claude/skills/slides-to-pptx/SKILL.md` pour le contexte complet
2. Phase 0 — Identifier la présentation source :
   - Si `$ARGUMENTS` contient un chemin valide (`PROJECTS/...`) → l'utiliser
   - Sinon → lister `PROJECTS/`, prendre le plus récent, **confirmer avec l'utilisateur**
3. Phase 1 — Vérifier que `index.html` existe dans le dossier cible
4. Phase 2 — Lancer `bash .claude/skills/slides-to-pptx/scripts/run.sh <project-dir>`
5. Phase 3 — Annoncer le chemin du `.pptx` + commande d'ouverture + proposer de supprimer `_capture/`

**Important** : au premier lancement, le script télécharge Playwright + Chromium (~150 Mo). Préviens l'utilisateur avant si c'est la première fois.

Démarre maintenant.
