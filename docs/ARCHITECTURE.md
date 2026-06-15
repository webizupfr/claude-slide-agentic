# Architecture — slides-agentique

## 🧠 Vue d'ensemble

```
┌─────────────────────────────────────────────────────────────────┐
│                         UTILISATEUR                              │
│              "/slides crée-moi une présentation..."              │
└─────────────────────────────┬───────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│           .claude/commands/slides.md (slash command)             │
│         → invoque le skill slides-master avec $ARGUMENTS         │
└─────────────────────────────┬───────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│       .claude/skills/slides-master/SKILL.md (prompt maître)      │
│                                                                  │
│   Phase 0 : Lecture du brief (inline ou inputs/)                │
│   Phase 1 : 2 questions max pour clarifier                      │
│   Phase 2 : Plan de slides → ATTENTE VALIDATION                 │
│   Phase 3 : Génération PROJECTS/[date]_[titre]/                 │
│   Phase 4 : Délégation subagents (optionnel)                    │
│   Phase 5 : Livraison + proposition d'audit                     │
└──────────┬────────────────────────────────────┬─────────────────┘
           │                                    │
           ▼                                    ▼
┌──────────────────────┐              ┌──────────────────────────┐
│ @component-builder   │              │ @design-reviewer         │
│ (si composant manque)│              │ (audit brand après gen)  │
│                      │              │                          │
│ Crée HTML standalone │              │ Rapport Critique/Majeur/ │
│ dans COMPONENT-LIB/  │              │ Mineur, lecture seule    │
└──────────────────────┘              └──────────────────────────┘
```

## 📂 Rôle de chaque dossier

### `.claude/` — Configuration Claude Code
- `commands/slides.md` : slash command `/slides` que tape l'utilisateur
- `skills/slides-master/SKILL.md` : prompt maître chargé automatiquement
- `agents/component-builder.md` : subagent invoqué via `@component-builder`
- `agents/design-reviewer.md` : subagent invoqué via `@design-reviewer`

### `design_system/` — Source de vérité brand (lecture seule)
Tout vient du repo `webizupfr/design-system` importé. **Ne pas modifier directement.**
- `DESIGN.md` — spec brand exhaustive (9 sections canoniques)
- `colors_and_type.css` — variables CSS prêtes à copier
- `brand/` — voice-and-tone, positioning, naming-and-glossary
- `tokens/` — JSON machine-readable (colors.json, typography.json)
- `examples/` — prototypes HTML de référence (home-variant-b.html)
- `prompts/` — prompts par format (landing, pitch, email...)
- `assets/` — logos SVG officiels

### `COMPONENT-LIBRARY/` — Composants HTML actionables
Différent de `docs/COMPONENT-LIBRARY.md` (catalogue, lecture humaine).
Ici, chaque composant est UN fichier `.html` standalone :
- `_base.css` — variables + classes utilitaires partagées
- `[nom-composant].html` — démo visible + snippet en commentaire

**Pourquoi `.html` standalone ?**
- Ouvrable directement au navigateur pour vérifier le rendu
- Pas besoin d'un build system
- L'agent peut copier le snippet et l'injecter dans `PROJECTS/[date]/index.html`

### `docs/`
- `PRD.md` — spec produit
- `COMPONENT-LIBRARY.md` — catalogue (description humaine de chaque composant)
- `ARCHITECTURE.md` — ce fichier

### `inputs/` — Briefs entrants
Briefs `.md` ou `.txt` déposés par l'utilisateur avant d'invoquer `/slides utilise inputs/X.md`.

### `PROJECTS/` — Sorties générées
Une présentation = un dossier daté :
```
PROJECTS/2026-05-22_pitch-studio-pme/
├── index.html       # Présentation complète, auto-contenue
├── content.md       # Texte source modifiable
├── brief-source.md  # Copie du brief original
└── assets/          # Images locales si pertinent
```

## 🔄 Flow détaillé

### 1. L'utilisateur invoque
```
/slides Crée-moi un pitch deck de 12 slides pour patrons de PME, ton premium opérationnel
```

### 2. Le slash command charge le contexte
`.claude/commands/slides.md` injecte le brief dans `$ARGUMENTS` et active le skill `slides-master`.

### 3. SlidesMaster lit ses sources de vérité
- `design_system/DESIGN.md`
- `BRAND-DESIGN-SYSTEM.md`
- `docs/COMPONENT-LIBRARY.md`
- Les composants pertinents dans `COMPONENT-LIBRARY/`

### 4. Phase 2 : plan + validation
SlidesMaster présente un tableau slide-par-slide. L'utilisateur valide ou ajuste.

### 5. Génération
SlidesMaster crée `PROJECTS/2026-05-22_pitch-pme/` avec `index.html` (composé en injectant les snippets de `COMPONENT-LIBRARY/`), `content.md`, `brief-source.md`.

### 6. Délégation (si besoin)
- Composant manquant → `@component-builder` crée le `.html` standalone, met à jour le catalogue, retourne le snippet
- QA finale → `@design-reviewer` audite, retourne un rapport priorisé

### 7. Itération
L'utilisateur demande des ajustements. SlidesMaster modifie `index.html` et `content.md` en place (pas de nouveau dossier).

## 🧩 Comment ajouter un composant

```
@component-builder crée un composant "funnel-conversion" qui montre un entonnoir
4 étapes avec taux de conversion animés. Inspire-toi de bar-chart-animated pour
le pattern d'animation et de value-prop pour la disposition des cartes.
```

ComponentBuilder :
1. Lit `design_system/DESIGN.md` + `_base.css` + 1-2 composants similaires existants
2. Crée `COMPONENT-LIBRARY/funnel-conversion.html`
3. Ajoute une ligne au catalogue `docs/COMPONENT-LIBRARY.md`
4. Retourne le snippet copy-paste

## 🔍 Comment auditer une présentation

```
@design-reviewer audite PROJECTS/2026-05-22_pitch-pme/index.html
```

DesignReviewer :
1. Lit le fichier en entier
2. Scanne patterns interdits (glow yellow, gradient text, hover translate-y, anglicismes...)
3. Évalue voice (vouvoiement, chiffres, mantra, CTA universel)
4. Retourne un rapport Critique / Majeur / Mineur priorisé

DesignReviewer **ne modifie jamais** le code. SlidesMaster gère les fix après revue.

## 🛡️ Principes de conception

1. **Zero build, zero framework** — du HTML pur, ouvrable partout
2. **Source de vérité unique** — `design_system/DESIGN.md` fait foi, jamais de divergence
3. **Composants standalone** — chaque fichier ouvrable, copiable, indépendant
4. **Brand-first** — l'agent refuse de générer hors design system
5. **Datation stricte** — chaque sortie est isolée, jamais d'écrasement
6. **Délégation claire** — SlidesMaster orchestre, ComponentBuilder construit, DesignReviewer audite
