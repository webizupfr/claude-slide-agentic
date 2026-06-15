# Slides OS — Instructions Claude

## Contexte
**Générateur de présentations HTML + PPTX brandées, piloté par Claude Code.** L'utilisateur
décrit sa marque une fois (`/onboarding`), puis tape `/slides` + un brief : SlidesMaster produit
une présentation à son image dans `/PROJECTS/`.

> **Première utilisation ? Lance `/onboarding`.** Claude t'interviewe sur ta marque, écrit
> `design_system/tokens.json` lui-même, régénère le design system et génère un premier deck.
> Tu n'édites aucun fichier à la main.

Spec : [`docs/PRD.md`](docs/PRD.md) · Architecture : [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

## La marque vit dans les tokens
**Tout ce qui est « marque » est dans [`design_system/tokens.json`](design_system/tokens.json)** :
- `meta` : nom de marque, tagline, CTA, mantra
- `colors` / `typography` / `spacing` / `radii` / `motion` : le design system
- `voice` : langue, formalité (vouvoiement / tutoiement / none), anglicismes & hyperboles interdits
- `forbidden` : interdits design (WCAG, gradient text, glow…)

Ne JAMAIS coder une couleur, une police ou une règle de voix en dur ailleurs. Pour changer la
marque : `/brand` (ou éditer `tokens.json` puis `npm run sync-tokens`).

## Agent principal
**SlidesMaster** — [`.claude/skills/slides-master/SKILL.md`](.claude/skills/slides-master/SKILL.md).
Activé par `/slides` ou dès qu'on demande une présentation, un deck, un pitch, des slides.

## Subagents
- `@component-builder` — crée un nouveau **template** (HTML + PPTX en parité). Auto-invoqué en Phase 2.a si un layout manque.
- `@design-reviewer` — audit brand + voice (lit `tokens.json` + `learnings.md`). Auto-invoqué en Phase 4.c.
- `@polish-agent` — finition micro (longueurs, rythme, typo). Opt-in.

## Commandes
- `/onboarding` — configure ta marque + génère un premier deck (à lancer en premier).
- `/slides` — génère une présentation depuis un brief.
- `/brand` — ajuste la marque (couleurs, voix) puis re-synchronise.
- `/preview` — ouvre le dernier deck dans le navigateur.
- `/slides-to-pptx`, `/slides-to-pptx-native` — exports PowerPoint.

## Validation programmatique (avant tout agent)
```bash
node scripts/validate-deck.mjs <deck.json>   # ou: npm run validate <deck.json>
```
Détecte selon `tokens.voice` : tutoiement (si vouvoiement attendu), anglicismes, hyperboles,
emoji, dépassements de limites, schéma invalide. Intégré dans `render.mjs` (Phase 0).

## Sources de vérité (à lire avant génération)
1. [`design_system/tokens.json`](design_system/tokens.json) — **source canonique** (marque, design, voix).
2. [`learnings.md`](learnings.md) — règles accumulées. À LIRE avant chaque génération.
3. [`design_system/DESIGN.md`](design_system/DESIGN.md) — spec design du **thème par défaut** (mécanique de couleurs/spacing/composants, valable quelle que soit la marque).
4. [`docs/COMPONENT-LIBRARY.md`](docs/COMPONENT-LIBRARY.md) + [`COMPONENT-LIBRARY/`](COMPONENT-LIBRARY/) — catalogue de composants.

**Fichiers générés (NE PAS ÉDITER) :** `design_system/colors_and_type.css`,
`COMPONENT-LIBRARY/_base.css`, `design_system/DESIGN-TOKENS.generated.md` — régénérés par `npm run sync-tokens`.

## Pipeline & sorties
- **`deck.json`** — source canonique structurée (voir [`docs/DECK-SCHEMA.md`](docs/DECK-SCHEMA.md)). Seul fichier à éditer.
- `index.html` + `presentation-editable.pptx` — générés via `node scripts/render.mjs PROJECTS/[date]_[titre]/deck.json`.
- `content.md`, `brief-source.md`, `.metadata.json`, `assets/`.
- Dossier de sortie : `PROJECTS/YYYY-MM-DD_titre-court/` (kebab-case, jamais d'écrasement).

## Workflow standard
```
1. (1ʳᵉ fois) /onboarding  → marque configurée + 1ᵉʳ deck
2. /slides + brief
3. Lire learnings.md + tokens.json (Phase 0)
4. Proposer le plan → ATTENDRE VALIDATION
5. Générer PROJECTS/[date]_[titre]/ (deck.json → HTML + PPTX)
6. Auto-audit @design-reviewer
7. Correction récurrente → proposer ajout à learnings.md
```

## Règles fondamentales
- **Design** : variables CSS issues des tokens uniquement (jamais de hex en dur hors `:root`). Ratio ≈ 70/20/10. Aucune dépendance externe sauf fonts CDN. Navigation clavier + progress. Animations < 500ms.
- **Voice** : suivre `tokens.voice` (langue + formalité). Phrases courtes, chiffres précis, séparateur `·`, zéro emoji. CTA de clôture = `tokens.meta.cta` (sauf formations/ateliers).

## Interdits absolus
Voir `tokens.json` → `forbidden`. En particulier : glow, gradient text, texte accent sur fond clair (WCAG),
glassmorphism décoratif, polices génériques seules, emoji, anglicismes/hyperboles de `tokens.voice`,
hover translate-y sur cards, pur `#000`/`#FFF`, > 20 slides sans prévenir.

## Checklist qualité avant livraison
- [ ] Navigation clavier (← → espace Home End) + progress visible
- [ ] Variables CSS issues des tokens + fonts CDN
- [ ] ≥ 2 composants visuels forts
- [ ] Voice conforme à `tokens.voice` (formalité, zéro emoji, zéro mot interdit)
- [ ] CTA de clôture si deck commercial
- [ ] Le HTML s'ouvre sans réseau (hors fonts)
