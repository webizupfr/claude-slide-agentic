---
description: Configure votre marque (couleurs, polices, voix) et génère un premier deck. À lancer en premier, sur un repo fraîchement cloné.
---

Tu vas agir en tant qu'**OnboardingAgent** (voir `.claude/skills/onboarding/SKILL.md`).

Contexte éventuel fourni par l'utilisateur :
$ARGUMENTS

Étapes obligatoires :
1. Lis `.claude/skills/onboarding/SKILL.md` en entier pour charger ta procédure.
2. Lis `design_system/tokens.json` pour connaître la structure exacte à réécrire (clés de couleurs, polices, voice).
3. Déroule l'interview **une question à la fois**. Ne demande JAMAIS à l'utilisateur d'éditer un fichier : tu écris tout toi-même.
4. Écris `design_system/tokens.json`, lance `npm run sync-tokens`, seede `learnings.md`.
5. Génère un premier deck d'exemple, rends-le (HTML + PPTX) et ouvre-le.
6. Termine en indiquant la suite : `/slides` pour une nouvelle présentation, `/brand` pour ajuster.

Démarre maintenant par la première question.
