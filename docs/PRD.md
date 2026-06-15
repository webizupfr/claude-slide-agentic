# PRD — slides-agentique

## 📋 Vue d'ensemble

**Nom du projet** : slides-agentique
**Version** : 1.0 (MVP)
**Owner** : Arthur Maréchaux · Impulsion
**Stack** : Claude Code (VS Code / Cursor) + HTML pur, zéro framework, zéro build
**Modèle cible** : claude-opus-4-7 ou claude-sonnet-4-6

---

## 🎯 Problème à résoudre

Créer des présentations visuellement professionnelles prend du temps. Les outils classiques (PowerPoint, Gamma, Pitch) sont lents, coûteux, et produisent du contenu générique hors brand. Ce projet permet de **déposer un brief** (ou de le décrire inline) et d'obtenir automatiquement une **présentation HTML animée, branded Impulsion**, en 5 minutes, sans toucher au code.

---

## 👤 Utilisateur cible

- Fondateur / consultant Impulsion (Arthur)
- Usage : propositions clients, supports de formation, pitchs internes, présentations stratégiques
- Niveau technique : travaille dans Cursor/VS Code, lit du HTML
- Flux habituel : rédige des docs Markdown, veut un rendu pro signature en quelques minutes

---

## Scope V1 (MVP)

### In scope
- Brief inline (`/slides ma demande...`) OU fichier dans `inputs/` (.md, .txt)
- Slash command `/slides` qui invoque SlidesMaster
- Génération automatique dans `PROJECTS/YYYY-MM-DD_titre-court/`
- Application automatique du design system Impulsion (couleurs, fonts, voice)
- Slides avec animations CSS, navigation clavier (← → espace Home End)
- Progress indicator
- Librairie de 10 composants HTML standalone (brand-hero, big-stat, radar-chart, agent-loop, etc.)
- Subagent `@component-builder` pour étendre la librairie
- Subagent `@design-reviewer` pour audit brand

### Out of scope V1
- Interface web de modification interactive (V2)
- Export PDF automatique (V2)
- Conversion depuis `.pptx` (V2)
- Partage en ligne / hosting (V2)
- Versioning interne (V2)

---

## 🏗️ Architecture

```
slides-agentique/
├── README.md
├── CLAUDE.md
├── BRAND-DESIGN-SYSTEM.md
│
├── .claude/
│   ├── commands/
│   │   └── slides.md                 # Slash command /slides
│   ├── skills/
│   │   └── slides-master/
│   │       └── SKILL.md              # Prompt maître
│   └── agents/
│       ├── component-builder.md      # Subagent composants
│       └── design-reviewer.md        # Subagent QA brand
│
├── design_system/                    # Source de vérité brand
│   ├── DESIGN.md
│   ├── colors_and_type.css
│   ├── brand/  tokens/  examples/  prompts/  preview/  assets/  ui_kits/
│
├── COMPONENT-LIBRARY/                # Composants HTML standalone
│   ├── README.md
│   ├── _base.css
│   ├── brand-hero.html
│   ├── agenda.html
│   ├── big-stat.html
│   ├── value-prop.html
│   ├── radar-chart.html
│   ├── agent-loop.html
│   ├── process-flow.html
│   ├── timeline.html
│   ├── cta-massive.html
│   └── thank-you.html
│
├── docs/
│   ├── PRD.md
│   ├── COMPONENT-LIBRARY.md          # Catalogue
│   └── ARCHITECTURE.md               # Flow agent + subagents
│
├── inputs/                           # Briefs entrants
│   └── exemple-brief.md
│
└── PROJECTS/                         # Sorties datées
    └── YYYY-MM-DD_titre-court/
        ├── index.html
        ├── content.md
        ├── brief-source.md
        └── assets/
```

---

## 🔄 Workflow utilisateur

```
1. RÉDIGER   → Brief inline ou fichier dans /inputs/
2. INVOQUER  → Taper /slides + le brief (ou /slides utilise inputs/X.md)
3. VALIDER   → SlidesMaster propose le plan, l'utilisateur valide
4. GÉNÉRER   → SlidesMaster crée PROJECTS/[date]_[titre]/
5. PRÉSENTER → Ouvrir index.html dans Chrome (F11 = plein écran)
6. ITÉRER    → Demander des ajustements ou lancer @design-reviewer
```

---

## 🧩 Composants V1 livrés

10 composants HTML standalone dans `COMPONENT-LIBRARY/` :

| Composant | Usage typique |
|---|---|
| `brand-hero` | Slide d'ouverture corporate |
| `agenda` | Table des matières numérotée |
| `big-stat` | Chiffre clé animé |
| `value-prop` | 3-4 cartes proposition de valeur |
| `radar-chart` | Positionnement / diagnostic |
| `agent-loop` | Boucle agentique IA animée |
| `process-flow` | Méthode 4 étapes |
| `timeline` | Roadmap chronologique |
| `cta-massive` | Clôture jaune signature |
| `thank-you` | Contact + mantra |

Catalogue complet (30+ composants prévus) : [`docs/COMPONENT-LIBRARY.md`](COMPONENT-LIBRARY.md)

---

## ✅ Critères d'acceptation V1

- [ ] `/slides` invoque SlidesMaster correctement
- [ ] Brief inline ou fichier → HTML valide généré dans `PROJECTS/`
- [ ] Navigation clavier (← → espace Home End) fonctionnelle
- [ ] Design system Impulsion respecté à 100%
- [ ] Chaque génération = nouveau sous-dossier daté (jamais d'écrasement)
- [ ] Brief source copié dans le dossier de sortie
- [ ] Au moins 2 composants V2 utilisés par présentation
- [ ] Score `@design-reviewer` ≥ 8/10 sur une présentation type
- [ ] Temps de génération < 5 min pour 10 slides
- [ ] Fichier HTML s'ouvre sans dépendance réseau (hors fonts CDN)

---

## 🚀 Roadmap V2

- Conversion `.pptx` → HTML branded
- Interface web locale pour modifier slide par slide
- Export PDF automatique (Playwright/Puppeteer)
- Galerie des présentations générées (index visuel)
- Mode présentation avec timer + notes orateur
- Versioning automatique (`v1`, `v2`...) dans chaque dossier
- Composants V3 (charts D3, mockups produits, vidéo embed)
