# Learnings — mémoire du générateur

> **Règles accumulées au fil des générations.** SlidesMaster lit ce fichier **AVANT** chaque
> présentation et applique ces règles automatiquement.
>
> Principe : « erreur deux fois = règle écrite ». Quand vous corrigez deux fois la même chose,
> on l'ajoute ici, datée, dans la bonne section.
>
> **Ce fichier est (ré)initialisé par `/onboarding`** avec la voix de VOTRE marque
> (langue, niveau de formalité, mots interdits, CTA). Les valeurs ci-dessous sont des
> défauts génériques — l'onboarding les remplace.

---

## Voice & tonalité
- La voix canonique vit dans `design_system/tokens.json` → bloc `voice` (langue, formalité,
  anglicismes, hyperboles). Le validateur (`scripts/validate-deck.mjs`) s'en sert.
- Phrases courtes (max 18-20 mots). Si plus long, couper en deux.
- Chiffres précis (« 3h → 20 min ») plutôt qu'un flou (« plusieurs heures »).
- Séparateur : middle dot `·` (U+00B7), jamais `•` ni `-` ni `|`.
- Zéro emoji dans le rendu final.

## CTA & signature
- Le CTA par défaut vit dans `tokens.json` → `meta.cta`. À utiliser en clôture des decks
  commerciaux. Sur une formation / un atelier, préférer un appel à l'action lié au contenu.

## Design — patterns gagnants
- Ratio couleurs ≈ 70% neutre / 20% foncé / 10% accent. L'accent = signal, jamais décor.
- Au minimum 2 composants visuels forts par présentation (sinon ça devient un document Word stylé).
- Animations < 500ms, respect `prefers-reduced-motion`.
- Filet d'accent (kicker) avant chaque titre de slide.

## Design — interdits
- Voir `tokens.json` → `forbidden`. Notamment : texte accent sur fond clair (WCAG),
  gradient text, glow, glassmorphism décoratif, hover translate-y sur cards.

## Composants — conventions
- « Une slide = une idée ». Deux idées → deux slides.
- Slides épurées : max 5-7 lignes de texte visible. Le détail va en notes orateur.

---

## Comment cette mémoire grandit
1. SlidesMaster lit ce fichier en Phase 0 et applique les règles.
2. Si vous corrigez quelque chose qui n'est pas listé → l'agent propose `« je l'ajoute ? »`.
3. Vous validez → règle ajoutée avec la date `[AAAA-MM-JJ]` dans la bonne section.
