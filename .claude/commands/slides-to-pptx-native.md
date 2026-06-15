---
description: Génère un PPTX 16:9 100% éditable (text frames natifs) à partir d'un deck.json structuré. Alternative à /slides-to-pptx (qui produit des PPTX-images).
---

Tu vas activer le skill **slides-to-pptx-native** (voir `.claude/skills/slides-to-pptx-native/SKILL.md`).

Argument utilisateur :
$ARGUMENTS

Étapes obligatoires :
1. Lis `.claude/skills/slides-to-pptx-native/SKILL.md` pour le contexte complet
2. Phase 1 — Identifier le deck.json :
   - Si `$ARGUMENTS` pointe sur un fichier `.deck.json` → l'utiliser
   - Sinon → lister `.claude/skills/slides-to-pptx-native/decks/`, demander à l'utilisateur de choisir, OU proposer d'en générer un depuis un HTML existant
3. Phase 2 — Lancer la conversion :
   ```bash
   python3 .claude/skills/slides-to-pptx-native/scripts/build-native.py \
     <deck.json> [output.pptx]
   ```
4. Phase 3 — Livrer :
   - Chemin du `.pptx`
   - Commande d'ouverture (`open ...`)
   - Précision sur Inter (fallback Arial si non installée)

Démarre maintenant.
