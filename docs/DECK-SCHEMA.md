# `deck.json` — Schéma canonique d'une présentation

> **Source structurée unique** qui pilote la génération HTML **et** PPTX.
> Modifier `deck.json` → re-render → HTML et PPTX restent synchronisés.

---

## Structure racine

```json
{
  "title": "L'IA au service de la création d'entreprise",
  "subject": "Atelier 4h · Impulsion",
  "author": "Impulsion",
  "date": "2026-05-22",
  "slides": [
    { "n": 1, "template": "cover_hero", ... },
    { "n": 2, "template": "agenda", ... },
    ...
  ]
}
```

| Champ | Type | Requis | Description |
|---|---|---|---|
| `title` | string | ✅ | Titre du deck. Apparaît dans `<title>` HTML et propriétés PPTX. |
| `subject` | string | — | Contexte / sous-titre. PPTX `core.subject`. |
| `author` | string | — | Auteur. PPTX `core.author`. Défaut : `Impulsion`. |
| `date` | string (YYYY-MM-DD) | — | Date de référence (pas de modification). |
| `slides` | array | ✅ | Liste ordonnée des slides. |

## Slide

Chaque slide a obligatoirement :
- `n` (number) : numéro de slide (1-indexé). Utilisé pour debug + ordre canonique.
- `template` (string) : nom du template à utiliser (voir liste ci-dessous).
- Les champs spécifiques au template.

Optionnellement :
- `notes` (string) : notes orateur. Apparaît en notes PPTX + en commentaire HTML caché.
- `id` (string) : identifiant stable pour deep-link HTML (`#sN` par défaut).

---

## Les 12 templates

### `cover_hero`
Couverture navy avec kicker + grand titre + lead + 3 stats.

```json
{
  "n": 1,
  "template": "cover_hero",
  "kicker": "Atelier · Impulsion",
  "title": "L'IA au service de la création d'entreprise",
  "title_accent": "création d'entreprise",
  "lead": "Comprendre, utiliser, activer l'IA…",
  "stats": [
    { "num": "3", "label": "modules pédagogiques" },
    { "num": "4h", "label": "d'atelier interactif" },
    { "num": "1", "label": "plan d'action 7 jours" }
  ]
}
```

| Champ | Type | Notes |
|---|---|---|
| `kicker` | string | Optionnel, défaut « Impulsion ». |
| `title` | string | Le titre principal. |
| `title_accent` | string | Sous-string de `title` qui sera coloré yellow. Si absent → pas de coloration. |
| `lead` | string | Sous-titre, 1-2 phrases. |
| `stats` | array | 3 stats `{num, label}`. Si > 3, on prend les 3 premiers. |

---

### `divider`
Séparateur de section avec n° géant jaune + titre + tags meta.

```json
{
  "n": 5,
  "template": "divider",
  "kicker": "Module 01 · 45 min",
  "num": "01",
  "title": "Comprendre l'IA.",
  "lead": "Démystifier le fonctionnement…",
  "tags": ["3 briques", "1 modèle mental", "1 triangle"]
}
```

| Champ | Type | Notes |
|---|---|---|
| `num` | string | Affiché en très grand jaune. Peut être un chiffre ou une lettre. |
| `tags` | array of strings | 3 max. Affichés en pills navy. |

---

### `agenda`
Sommaire numéroté avec item actif en filet jaune.

```json
{
  "template": "agenda",
  "kicker": "Sommaire",
  "title": "Ce que nous allons faire ensemble.",
  "items": [
    { "num": "00", "title": "Ouverture", "meta": "20 min" },
    { "num": "01", "title": "Comprendre l'IA", "meta": "45 min", "active": true }
  ]
}
```

| Champ d'item | Type | Notes |
|---|---|---|
| `num` | string | Numéro court (mono). |
| `title` | string | Titre du chapitre. |
| `meta` | string | Durée ou meta affichée à droite. |
| `active` | boolean | Si `true`, item en surbrillance jaune. Un seul par agenda. |

---

### `quote_big`
Slide manifesto plein écran (yellow ou navy).

```json
{
  "template": "quote_big",
  "bg": "yellow",
  "kicker": "Pourquoi prendre 45 min",
  "quote": "On utilise mieux ce qu'on comprend.",
  "lead": "Avant de sauter à la pratique…"
}
```

| Champ | Type | Notes |
|---|---|---|
| `bg` | `"yellow"` ou `"navy"` | Défaut `"yellow"`. |
| `quote` | string | La citation. Max 18 mots recommandé. |
| `lead` | string | Lead explicatif sous la citation. |

---

### `content_text`
Slide texte structuré (titre + lead + sections + callout).

```json
{
  "template": "content_text",
  "kicker": "Brique 02 · Des mots aux vecteurs",
  "title": "La carte géante du sens.",
  "lead": "Optionnel",
  "alt": false,
  "sections": [
    {
      "h3": "L'IA ne lit pas",
      "body": "Un ordinateur manipule…",
      "bullets": ["Une bullet", "Une autre"]
    }
  ],
  "callout": "Optionnel · cartouche jaune en bas"
}
```

| Champ | Type | Notes |
|---|---|---|
| `alt` | boolean | Si `true` : fond `surface-100` (slide alternée). |
| `sections` | array | Liste d'objets `{h3?, body?, bullets?}`. Tous optionnels. |
| `callout` | string | Cartouche éditorial bas de slide avec filet jaune. |

---

### `comparison_table`
Tableau comparatif avec header navy + alternance de lignes + callout.

```json
{
  "template": "comparison_table",
  "kicker": "Panorama · 10 familles",
  "title": "« IA » n'est pas un mot unique.",
  "col_widths": [22, 35, 43],
  "headers": ["Famille", "Ce qu'elle fait", "Outils"],
  "rows": [
    ["Conversationnels", "Écrire, raisonner", "ChatGPT, Claude"],
    ["Answer engines", "Trouver, sourcer", "Perplexity, Exa.ai"]
  ],
  "callout": "Optionnel"
}
```

| Champ | Type | Notes |
|---|---|---|
| `col_widths` | array of numbers | Pourcentages relatifs des colonnes. Total ≈ 100. Si absent : équipartition. |
| `headers` | array of strings | Affichés en uppercase navy. |
| `rows` | array of arrays | Chaque row = même longueur que headers. Première colonne = bold navy. |

**Limites** : 4 colonnes max, 10 lignes max sinon ça déborde.

---

### `process_flow`
3 à 5 étapes horizontales avec flèches jaunes + callout.

```json
{
  "template": "process_flow",
  "kicker": "Vue d'ensemble",
  "title": "Comment l'IA apprend.",
  "steps": [
    { "num": "01", "title": "Exposition", "body": "On lui montre…", "meta": "Optionnel" }
  ],
  "callout": "Optionnel"
}
```

| Champ d'étape | Type | Notes |
|---|---|---|
| `num` | string | Affiché en grand jaune. Peut être chiffre ou lettre (CRISP). |
| `title` | string | Titre étape. |
| `body` | string | Description courte (max 28 caractères/ligne idéal). |
| `meta` | string | Meta optionnelle (durée, badge). |

**Limites** : 5 étapes max.

---

### `cards_grid`
Grille 2, 3 ou 4 colonnes de cartes courtes (bento, value-prop, triangle).

```json
{
  "template": "cards_grid",
  "kicker": "6 limites à connaître",
  "title": "Ce que l'IA fait mal.",
  "alt": false,
  "cols": 3,
  "cards": [
    { "num": "01", "title": "Les hallucinations", "body": "Elle invente…", "featured": false }
  ],
  "callout": "Optionnel"
}
```

| Champ | Type | Notes |
|---|---|---|
| `cols` | 2, 3 ou 4 | Nombre de colonnes. Défaut 3. |
| `cards` | array | Multiple de `cols` idéal pour rythme. `featured: true` = fond navy. |
| `card.num` | string | Mono jaune en haut de carte. |

**Limites** : 8 cartes max par slide. Au-delà : splitter.

---

### `code_block`
Slide template de prompt (fond navy + filet jaune + texte mono).

```json
{
  "template": "code_block",
  "bg": "dark",
  "kicker": "Template prompt",
  "title": "Transformer un dump en grille.",
  "prompt": "Tu es un consultant…",
  "callout": "Optionnel"
}
```

OU avec runs typés (mots-clés jaunes, commentaires italiques) :

```json
{
  "prompt": [
    { "text": "Tu es", "role": "tag" },
    { "text": " un consultant…\n\n", "role": null },
    { "text": "Termine par…\n", "role": "muted" },
    { "text": "N'invente rien", "role": "tag" }
  ]
}
```

| Rôle | Couleur |
|---|---|
| `tag` | yellow-400 (mot-clé) |
| `muted` | navy-200 italique (commentaire) |
| `null` ou absent | blanc (texte normal) |

| Champ | Type | Notes |
|---|---|---|
| `bg` | `"dark"` ou `"light"` | Défaut `"dark"`. |
| `prompt` | string OU array de runs | Si string : texte simple. Si array : runs typés. |

---

### `exercise`
Atelier avec steps numérotés + timer card.

```json
{
  "template": "exercise",
  "kicker": "Exercice · 30 min",
  "title": "Votre veille en 30 minutes.",
  "timer": "30:00",
  "timer_label": "Atelier en silence concentré",
  "steps": [
    "Perplexity · 3 questions structurées…",
    "Notez les acteurs qui reviennent.",
    "Exa.ai · recherche sémantique."
  ]
}
```

| Champ | Type | Notes |
|---|---|---|
| `timer` | string | Format `MM:SS`. |
| `timer_label` | string | Légende sous le timer. |
| `steps` | array of strings | 4-6 idéal, 8 max. Format impératif (« Identifiez… »). |

---

### `fiche_form`
Formulaire avec lignes à remplir (engagement, plan d'action).

```json
{
  "template": "fiche_form",
  "kicker": "Engagement · 10 min",
  "title": "Votre plan d'action 7 jours.",
  "lead": "Sans plan court, l'apprentissage s'évapore en 48h.",
  "items": [
    "La structure de ma base projet sera créée d'ici le",
    "Je vais brancher mon IA à ma base via"
  ]
}
```

| Champ | Type | Notes |
|---|---|---|
| `items` | array of strings | Chaque item = label. Une ligne pointillée en bas pour remplir. 7 max. |

---

### `cta_closing`
Slide finale yellow ou navy avec titre manifeste + bullets + signature.

```json
{
  "template": "cta_closing",
  "bg": "yellow",
  "kicker": "Mot de la fin",
  "title": "L'IA ne va pas remplacer…",
  "lead": "Mais ceux qui sauront l'intégrer…",
  "bullets": [
    "Le terrain reste roi.",
    "Le jugement reste vôtre."
  ],
  "sign": "Merci d'avoir été là."
}
```

| Champ | Type | Notes |
|---|---|---|
| `bg` | `"yellow"` ou `"navy"` | Défaut `"yellow"`. |
| `bullets` | array of strings | Affichés centrés. |
| `sign` | string | Phrase de fin en italique. |

---

## Validation

Le renderer HTML et le builder PPTX **vérifient** :
- `template` est dans la liste des 12 connus
- Les champs requis sont présents (sinon erreur explicite)
- `cards_grid.cards.length` ≤ 8
- `comparison_table.headers.length` ≤ 4
- `comparison_table.rows[i].length` === `headers.length`
- `process_flow.steps.length` ≤ 5

---

### `bar_chart`
Barres horizontales avec valeurs + unité.

```json
{
  "template": "bar_chart",
  "kicker": "Résultats Q2",
  "title": "Adoption par équipe.",
  "unit": "%",
  "data": [
    { "label": "Commercial", "value": 87 },
    { "label": "Marketing",  "value": 64, "featured": true },
    { "label": "Produit",    "value": 41 }
  ],
  "axis_min": 0,
  "axis_max": 100,
  "callout": "Optionnel"
}
```

| Champ | Type | Notes |
|---|---|---|
| `data` | array de `{label, value, featured?}` | 8 max. `featured: true` colore la barre en jaune. |
| `unit` | string | Suffixe sur les valeurs (« % », « min », « € »). |
| `axis_min` / `axis_max` | number | Optionnel · affiche une ligne de référence en bas. |

**Limites** : 8 barres max, labels ≤ 28 caractères pour ne pas wrapper.

---

### `timeline`
Chronologie verticale avec jalons + cards.

```json
{
  "template": "timeline",
  "kicker": "Roadmap 2026",
  "title": "Le chemin jusqu'au MVP.",
  "milestones": [
    { "date": "Mai", "title": "Découverte terrain", "body": "10 entretiens + cartographie.", "done": true },
    { "date": "Juin", "title": "Prototype v1", "body": "MVP testé sur 3 clients pilotes." }
  ],
  "callout": "Optionnel"
}
```

| Champ | Type | Notes |
|---|---|---|
| `milestones` | array de `{date, title, body?, done?}` | 6 max. `done: true` = puce remplie jaune. |
| `date` | string | Format libre (« Mai », « 2026-Q2 », « S12 »). Affiché en mono uppercase. |

**Limites** : 6 jalons max. Body ≤ 100 caractères par jalon.

---

### `agent_loop`
4 nodes en cercle + liste descriptive à droite. Idéal pour pitcher l'IA agentic.

```json
{
  "template": "agent_loop",
  "kicker": "Boucle agentique",
  "title": "Comment votre App Métier apprend.",
  "center_label": "Cycle",
  "nodes": [
    { "title": "Observer", "body": "Capter les signaux terrain." },
    { "title": "Analyser", "body": "Détecter les patterns émergents.", "featured": true },
    { "title": "Décider",  "body": "Choisir l'action prioritaire." },
    { "title": "Agir",     "body": "Déclencher le workflow." }
  ],
  "callout": "Optionnel"
}
```

| Champ | Type | Notes |
|---|---|---|
| `nodes` | array de `{title, body?, featured?}` | **Exactement 4 nodes** (top, right, bottom, left). Si moins, les autres slots sont vides. |
| `center_label` | string | Optionnel, texte au centre du cercle. |
| `featured` | boolean | Sur un node = celui-ci en jaune. |

**Limites** : 4 nodes (hard limit imposé par le layout circulaire).

---

### `device_mockup`
Frame device (macbook ou iphone) + features à droite.

```json
{
  "template": "device_mockup",
  "kicker": "Aperçu produit",
  "title": "L'App Métier en action.",
  "device": "macbook",
  "screen_title": "Dashboard commercial",
  "screen_body": "Pipeline temps réel · alertes priorité · génération de devis",
  "screenshot": "assets/screenshot-dashboard.png",
  "alt": "Capture du dashboard commercial",
  "features": [
    { "title": "Pipeline auto", "body": "Vos opportunités classées sans rien renseigner." },
    { "title": "Alertes priorité", "body": "Le plus urgent en haut, toujours." }
  ],
  "callout": "Optionnel"
}
```

| Champ | Type | Notes |
|---|---|---|
| `device` | `"macbook"` ou `"iphone"` | Défaut `"macbook"`. |
| `screenshot` | string (path) | Optionnel · chemin relatif vers une image. Si absent → placeholder texte. |
| `screen_title` / `screen_body` | string | Placeholder affiché si pas de `screenshot`. |
| `features` | array de `{title, body?}` | 4 max. |

**Limites** : 4 features. Body ≤ 80 caractères.

---

## Évolutions futures

- `template: "custom"` avec champ `html_raw` pour slides hors-grammaire (rares)
- Champ `theme_overrides` par slide (ex : `bg_color` custom)
- Champ `transitions` pour effets entre slides
- Schema JSON formel (`docs/deck-schema.json`) pour validation auto via `ajv`
