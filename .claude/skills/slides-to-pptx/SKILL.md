---
name: slides-to-pptx
description: Convertit une présentation HTML Impulsion (générée par SlidesMaster, dans /PROJECTS/) en fichier .pptx 16:9. Capture chaque slide en image haute résolution avec Playwright, assemble le PPTX avec python-pptx, et place le texte de chaque slide en notes orateur. Trigger via /slides-to-pptx ou demande naturelle « convertis cette présentation en PowerPoint ».
---

# slides-to-pptx — Conversion HTML → PPTX

Skill complémentaire de SlidesMaster. Prend une présentation HTML auto-contenue (`PROJECTS/.../index.html`) et produit un `presentation.pptx` 16:9 pixel-perfect.

## 🎯 Quand ce skill se déclenche

- L'utilisateur tape `/slides-to-pptx [chemin]` (chemin optionnel)
- L'utilisateur demande « convertis cette présentation en PPTX / PowerPoint »
- L'utilisateur dit « exporte le deck en pptx » ou « j'ai besoin du .pptx »

## 🧠 Principe technique

**Approche screenshot-based** (choisie sur design system Impulsion qui utilise General Sans + Inter, OKLCH, grid, animations — un convertisseur HTML→PPTX natif type `html2pptx.js` massacrerait le rendu).

```
HTML (fidélité 100%)  →  PNG 1920×1080 par slide  →  PPTX 16:9 (image plein écran + notes orateur)
```

Le texte extrait de chaque slide va en notes orateur (champ "notes" PowerPoint) — utile pour recherche, accessibilité et rappel du contenu pour le présentateur.

## 📦 Fichiers du skill

```
.claude/skills/slides-to-pptx/
├── SKILL.md                    # ce fichier
├── scripts/
│   ├── capture.mjs             # Playwright : screenshots + extraction texte
│   ├── build-pptx.py           # python-pptx : assemblage 16:9
│   └── run.sh                  # orchestrateur : install + capture + build
├── package.json                # playwright
└── requirements.txt            # python-pptx
```

## 🔁 Workflow

### Phase 0 — Identifier la présentation source

1. Si l'utilisateur a passé un chemin explicite (`/slides-to-pptx PROJECTS/2026-05-22_xxx/`) → l'utiliser
2. Sinon → lister `PROJECTS/`, prendre le dossier le plus récent, **confirmer avec l'utilisateur**
3. Vérifier que `index.html` existe dans le dossier cible

### Phase 1 — Vérifier les prérequis (premier run seulement)

```bash
# Doit être présent
node --version    # >= 18
python3 --version # >= 3.9

# Sera installé par run.sh au premier appel
# - playwright (npm install -g) + chromium browser
# - python-pptx (pip3 install --user)
```

### Phase 2 — Lancer la conversion

```bash
bash .claude/skills/slides-to-pptx/scripts/run.sh PROJECTS/2026-05-22_xxx/
```

`run.sh` enchaîne :
1. Check / install dépendances (idempotent)
2. `node scripts/capture.mjs <project-dir>` → crée `_capture/slide-NN.png` + `texts.json`
3. `python3 scripts/build-pptx.py <project-dir>` → crée `presentation.pptx`

### Phase 3 — Livraison

Annoncer à l'utilisateur :
- Chemin du `.pptx` généré (à côté de `index.html`)
- Nombre de slides converties
- Commande d'ouverture : `open PROJECTS/.../presentation.pptx`
- Proposer : « Veux-tu que je supprime le dossier `_capture/` ? » (par défaut on le garde pour debug + ré-export rapide sans relancer la capture)

## ⚙️ Paramètres techniques

- **Format** : 16:9 widescreen — 13.333 × 7.5 inches (standard PPT)
- **Résolution capture** : 1920×1080 (px ratio 1) — équivalent qualité projection HD
- **Format image** : PNG (lossless, transparence supportée pour les fonds yellow/navy)
- **Notes orateur** : `innerText` nettoyé (titres, paragraphes, listes, captions — pas le mono SVG ni les patterns décoratifs)
- **Attente animations** : 800 ms après navigation pour laisser le fade stagger se terminer

## 🚫 Limites connues

- Le PPTX résultant **n'est pas éditable côté texte** (les slides sont des images). Pour éditer le contenu : modifier `content.md` + relancer SlidesMaster + reconvertir.
- Les liens hypertexte HTML ne sont pas conservés (peuvent être ré-ajoutés à la main dans PowerPoint si besoin critique).
- Les animations CSS sont aplaties (PPTX statique). C'est cohérent avec le mode présentation classique.
- Si une slide a un contenu dépassant la viewport, le screenshot capture la viewport visible — pas le scroll. Le design Impulsion étant en `clamp()`, ce cas est rare mais à surveiller.

## ✅ Checklist qualité avant livraison

- [ ] PPTX généré, taille cohérente (~5-20 Mo pour 46 slides)
- [ ] Nombre de slides PPTX = nombre de `.slide` dans le HTML
- [ ] Slide 1 ouvre correctement dans Keynote / PowerPoint / Slides
- [ ] Notes orateur présentes sur au moins quelques slides testées
- [ ] Dimensions 16:9 confirmées à l'ouverture

## 🧩 Dépendance avec SlidesMaster

Ce skill **suppose** que le HTML cible suit l'architecture SlidesMaster :
- Chaque slide est une `<section class="slide">`
- La première slide a la classe `.active`
- La navigation se fait via `#sN` dans l'URL (deep-link supporté par le JS de navigation)

Si ces conventions changent dans SlidesMaster, mettre à jour `capture.mjs` en conséquence.
