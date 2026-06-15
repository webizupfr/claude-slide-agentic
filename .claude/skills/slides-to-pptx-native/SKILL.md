---
name: slides-to-pptx-native
description: Génère un PPTX 16:9 100% éditable à partir d'un deck.json structuré. Construit chaque slide en primitives PowerPoint natives (text frames, shapes, tables) — texte modifiable dans PowerPoint/Keynote/Google Slides. Skill complémentaire à slides-to-pptx (qui produit des PPTX-images fidèles). Trigger via /slides-to-pptx-native ou « génère un PPTX éditable / modifiable ».
---

# slides-to-pptx-native — PPTX éditable

Skill alternatif à `slides-to-pptx`. Au lieu de capturer le HTML en PNG, on construit le PPTX en **primitives PowerPoint natives** (text frames, shapes, tables) à partir d'un `deck.json` structuré.

## 🎯 Différence avec slides-to-pptx

| | slides-to-pptx | slides-to-pptx-native |
|---|---|---|
| Source | HTML existant | `deck.json` structuré |
| Mécanisme | Screenshot Playwright | python-pptx primitives |
| Fidélité visuelle | Pixel-perfect HTML | « PowerPoint Impulsion » sobre |
| Texte éditable | ❌ Images | ✅ Oui, native |
| Cas d'usage | Export gelé pour partage | Édition par le client / co-présentation |

## 🎯 Quand ce skill se déclenche

- `/slides-to-pptx-native [chemin/deck.json]`
- « génère un PPTX éditable / modifiable »
- « j'ai besoin d'un PowerPoint que je peux modifier »
- « convertis ce HTML en slides éditables »

## 📦 Structure du skill

```
.claude/skills/slides-to-pptx-native/
├── SKILL.md
├── requirements.txt              # python-pptx >= 0.6.23
├── scripts/
│   ├── build-native.py           # orchestrateur principal
│   ├── theme.py                  # couleurs, polices, dimensions Impulsion
│   ├── helpers.py                # utilitaires shapes + textes
│   └── templates/                # 12 templates
│       ├── __init__.py
│       ├── cover_hero.py
│       ├── divider.py
│       ├── agenda.py
│       ├── quote_big.py
│       ├── content_text.py
│       ├── comparison_table.py
│       ├── process_flow.py
│       ├── cards_grid.py
│       ├── code_block.py
│       ├── exercise.py
│       ├── fiche_form.py
│       └── cta_closing.py
└── decks/
    └── atelier-ia.deck.json       # exemple : deck atelier IA
```

## 🧩 Templates disponibles

| Template | Usage | Champs principaux |
|---|---|---|
| `cover_hero` | Couverture navy + titre + 3 stats | `kicker`, `title`, `title_accent`, `lead`, `stats[]` |
| `divider` | Séparateur de module (n° géant) | `kicker`, `num`, `title`, `lead`, `tags[]` |
| `agenda` | Sommaire numéroté | `kicker`, `title`, `items[{num,title,meta,active}]` |
| `quote_big` | Manifesto plein écran (yellow/navy) | `bg`, `kicker`, `quote`, `lead` |
| `content_text` | Slide texte structuré (sections + bullets) | `kicker`, `title`, `lead`, `sections[]`, `callout` |
| `comparison_table` | Tableau comparatif header navy | `kicker`, `title`, `headers[]`, `rows[][]`, `col_widths[]`, `callout` |
| `process_flow` | 3-5 étapes horizontales + flèches | `kicker`, `title`, `steps[{num,title,body,meta}]`, `callout` |
| `cards_grid` | Grille 2-4 colonnes de cartes | `kicker`, `title`, `cols`, `cards[{num,title,body,featured}]`, `callout` |
| `code_block` | Bloc prompt mono navy + filet jaune | `bg`, `kicker`, `title`, `prompt` (str ou runs[]), `callout` |
| `exercise` | Atelier avec steps + timer | `kicker`, `title`, `timer`, `timer_label`, `steps[]` |
| `fiche_form` | Formulaire à lignes à remplir | `kicker`, `title`, `lead`, `items[]` |
| `cta_closing` | Slide finale (yellow/navy) | `bg`, `kicker`, `title`, `lead`, `bullets[]`, `sign` |

## 🔁 Workflow

### Phase 1 — Identifier ou créer le deck.json

Trois cas :

1. **Le deck.json existe déjà** (`decks/atelier-ia.deck.json`) → l'utiliser directement
2. **L'utilisateur a un HTML SlidesMaster** → proposer de générer le `deck.json` correspondant (intervention manuelle, ~30 min pour 40-50 slides)
3. **L'utilisateur part de zéro** → construire le `deck.json` à partir de son brief

### Phase 2 — Lancer la conversion

```bash
python3 .claude/skills/slides-to-pptx-native/scripts/build-native.py \
  .claude/skills/slides-to-pptx-native/decks/atelier-ia.deck.json \
  PROJECTS/2026-05-22_atelier-ia-creation-entreprise/presentation-editable.pptx
```

### Phase 3 — Livraison

- Chemin du `.pptx` éditable
- Commande d'ouverture
- Préciser : « Inter sera rendue nativement par Google Slides. Sur PowerPoint, installez Inter (gratuit, fonts.google.com/specimen/Inter) pour la fidélité max — sinon fallback Arial automatique. »

## 🎨 Conventions de design (vs HTML)

**Ce qu'on garde** :
- Couleurs Impulsion exactes (navy `#1A2335`, yellow `#FCD62C`)
- Filet jaune kicker
- Header navy pour les tableaux
- Cartes avec coins arrondis + featured navy
- Bloc prompt monospace navy + filet jaune

**Ce qu'on simplifie** :
- Polices : Inter (au lieu de General Sans) — Google Font, rendu natif partout
- Pas de grille fluide `clamp()` — positions absolues en points
- Pas d'animations
- Pas de SVG icons (texte uniquement ou `→` `★` unicode)
- Tableaux plus sobres (pas de coins arrondis sur le container)

## 🚫 Limites connues

- Inter doit être installée pour la fidélité max (sinon fallback Arial)
- Les bullets sont des `→` en texte, pas des vraies puces PowerPoint (volontaire — design Impulsion utilise → et non •)
- Les filets jaunes sous les mots dans `quote_big` ne sont pas implémentés (positionnement word-level trop fragile)
- L'overflow texte n'est pas géré : si un body de carte est trop long, il déborde. Garder les textes courts.

## ✅ Checklist qualité avant livraison

- [ ] PPTX généré sans erreurs (vérifier les `⚠` dans la sortie)
- [ ] Nombre de slides PPTX = nombre dans `deck.json`
- [ ] Ouverture OK dans Google Slides (cible principale)
- [ ] Ouverture OK dans Keynote / PowerPoint
- [ ] Dimensions 16:9 confirmées (12192000 × 6858000 EMU)
- [ ] Texte effectivement éditable (cliquer sur une slide → modifier)
