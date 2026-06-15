# Slides OS

> **Un template Claude Code pour générer des présentations brandées à VOTRE marque.**
> Vous décrivez votre marque une fois, Claude configure le design system, puis chaque brief
> devient une présentation HTML animée + un PowerPoint éditable. Aucun fichier à éditer à la main.

[![Use this template](https://img.shields.io/badge/Use%20this%20template-2ea44f?style=for-the-badge&logo=github)](https://github.com/webizupfr/claude-slide-agentic/generate)

---

## Ce que ça fait

- 🎨 **Brandé à votre image** — `/onboarding` vous interviewe (couleurs, polices, voix) et écrit le design system lui-même.
- 📝 **Du brief au deck** — `/slides` + un brief → présentation complète, validée, cohérente.
- 📤 **Deux formats** — HTML navigable au clavier **et** `.pptx` éditable (PowerPoint / Keynote / Google Slides).
- 🧠 **Une mémoire** — l'agent apprend vos règles au fil des decks (`learnings.md`).
- 🔌 **Zéro clé API, zéro service** — tout est local (polices via CDN).

---

## Démarrer en 3 étapes

> Pré-requis : **Node.js ≥ 18**, **Python 3.9+** (pour l'export PPTX), et **Claude Code**.

### Étape 1 — Récupérer le template
Cliquez **« Use this template »** ci-dessus pour créer votre dépôt, puis ouvrez Claude Code dans un dossier vide et collez :

```
Clone ce dépôt GitHub sur mon ordinateur dans un nouveau dossier, puis ouvre-le et installe les dépendances :

https://github.com/webizupfr/claude-slide-agentic

Étapes :
1. git clone https://github.com/webizupfr/claude-slide-agentic mon-générateur
2. cd mon-générateur
3. npm install

Ensuite, confirme-moi que c'est prêt et lance /onboarding.
```

### Étape 2 — Configurer votre marque
Une fois le projet ouvert dans Claude Code, collez :

```
Tu es mon assistant pour configurer Slides OS, un template qui génère mes présentations brandées.

Lis d'abord CLAUDE.md pour comprendre l'architecture, puis lance la commande /onboarding.

Pendant l'onboarding, tu vas :
1. M'interviewer sur ma marque (nom, ce que je vends, ma langue et mon ton)
2. Me demander mes couleurs et mes polices, une question à la fois (avec des défauts si je n'ai pas d'idée)
3. Écrire toi-même design_system/tokens.json et régénérer le design system (npm run sync-tokens)
4. Générer un premier deck d'exemple à ma marque, puis l'ouvrir dans le navigateur

Va étape par étape, pose une question à la fois, et ne me demande jamais d'éditer un fichier moi-même.
```

### Étape 3 — Générer vos présentations
- `/slides Crée un pitch de 10 slides sur …` (ou déposez un brief dans `inputs/` et `/slides utilise inputs/mon-brief.md`)
- `/preview` pour rouvrir le dernier deck
- `/slides-to-pptx` pour exporter en PowerPoint
- `/brand` à tout moment pour ajuster couleurs, polices ou voix

---

## Les commandes

| Commande | Rôle |
|---|---|
| `/onboarding` | Configure votre marque + génère un premier deck (à lancer en premier) |
| `/slides` | Génère une présentation depuis un brief |
| `/preview` | Ouvre le dernier deck dans le navigateur |
| `/brand` | Ajuste la marque (couleurs, polices, voix) |
| `/slides-to-pptx`, `/slides-to-pptx-native` | Exports PowerPoint |

## Sous le capot

- **`design_system/tokens.json`** — source unique de la marque (couleurs, polices, voix). Tout en découle via `npm run sync-tokens`.
- **`deck.json`** — source structurée d'une présentation → `scripts/render.mjs` produit HTML + PPTX.
- **`scripts/validate-deck.mjs`** — vérifie la voix (selon `tokens.voice`) et le schéma avant le rendu.
- **SlidesMaster** + sous-agents (`component-builder`, `design-reviewer`, `polish-agent`) orchestrent la génération.

Architecture détaillée : [`CLAUDE.md`](CLAUDE.md) · [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

---

> Thème par défaut et exemple de marque (« Impulsion ») fournis dans `design_system/` à titre de référence — `/onboarding` les remplace par les vôtres.
>
> Propulsé par [Impulsion](https://impulsion.studio).
