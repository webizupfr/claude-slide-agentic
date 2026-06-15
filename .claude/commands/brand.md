---
description: Ajuste la marque (couleurs, polices, voix, CTA) puis régénère le design system. Sans réinstaller, sans regénérer de deck.
---

L'utilisateur veut ajuster sa marque. Contexte / demande :
$ARGUMENTS

Procédure (réutilise la logique de `.claude/skills/onboarding/SKILL.md`, Phases 0, 2 et 3) :

1. Lis `design_system/tokens.json` (état actuel de la marque).
2. Demande **ce qu'il veut changer** (couleur d'accent, police de titre, passer au tutoiement, nouveau CTA…). Une chose à la fois si plusieurs.
3. **Écris toi-même** les nouvelles valeurs dans `tokens.json` (mêmes clés, valeurs changées). Pour une couleur, régénère les nuances de la famille concernée.
4. Lance `npm run sync-tokens` et vérifie l'absence d'erreur.
5. Si la voix change (langue/formalité/CTA), mets à jour `learnings.md` en conséquence.
6. Propose : « Voulez-vous que je régénère un deck d'exemple pour voir le rendu ? » (via `/slides` ou en re-rendant un deck existant : `node scripts/render.mjs PROJECTS/<dossier>/deck.json`).

Ne demande jamais à l'utilisateur d'éditer un fichier. Ne touche pas aux CSS générés à la main.
