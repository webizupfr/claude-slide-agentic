# Impulsion Design System

> Studio d'innovation opérationnelle pour patrons de PME (3 à 15 personnes).
> **On structure avant d'automatiser.**

Ce dossier regroupe la charte, les composants et les règles de rédaction d'**Impulsion**, prêts à être utilisés pour produire landings, posts, pitch decks, propositions et contenus clients fidèles à la marque.

---

## Sources

Design system d'origine : [`webizupfr/design-system`](https://github.com/webizupfr/design-system) (v1.0 — avril 2026).
Maintenu par Arthur Maréchaux — arthur@impulsion.studio.

Fichiers de référence importés depuis le repo :
- `DESIGN.md` — 9 sections canoniques, source de vérité
- `brand/voice-and-tone.md` — règles de voix détaillées
- `brand/positioning.md` — positionnement 1 page
- `brand/naming-and-glossary.md` — termes à utiliser / bannir
- `tokens/colors.json` + `tokens/typography.json` — tokens machine-readable
- `examples/home-variant-b.html` — prototype Home validé
- `prompts/` — prompts prêts à l'emploi par type de livrable

---

## Index du dossier

| Fichier | Usage |
|---|---|
| `README.md` | ce fichier |
| `DESIGN.md` | spécification complète du design system |
| `colors_and_type.css` | variables CSS prêtes à importer (colors, type, spacing, radii) |
| `SKILL.md` | invocation du skill Claude Code |
| `brand/` | voice-and-tone, positioning, naming-and-glossary |
| `tokens/` | tokens JSON (colors, typography) |
| `prompts/` | prompts par format (landing, LinkedIn, email, proposal, deck) |
| `examples/` | prototype Home + exemples de livrables |
| `assets/` | logos SVG, fonts |
| `preview/` | cartes de prévisualisation pour l'onglet Design System |
| `ui_kits/marketing_site/` | UI kit du site impulsion.studio |

---

## Contexte produit

**Impulsion** n'a qu'un seul produit public : son **site marketing** (`impulsion.studio`). Tout le reste (outils clients, propositions, décks) est produit par ce site, par Arthur, et par les équipes d'Impulsion sur la base de cette charte.

**ICP** : patrons de PME petite / TPE, 3 à 15 personnes, 32-50 ans, 200k–2M€ de CA. Phase critique de structuration.

**Offres** :
- 00 · **Diagnostic gratuit · 30 min** — CTA universel
- 01 · **Formation** — 1 à 3 jours, à partir de 1 500 € HT (OPCO)
- 02 · **Studio** — 2 à 6 semaines, à partir de 3 000 € HT

**Mantras**
- *On structure avant d'automatiser.*
- *L'IA n'est pas magique. C'est de l'ingénierie.*
- *Vous gardez la maîtrise. Nous structurons l'exécution.*
- *Outil métier. Data. IA.*

**Ennemi nommé** : *« L'IA va tout révolutionner »* — les promesses magiques des prestataires sans méthode.

---

## CONTENT FUNDAMENTALS

### Voix — piliers

1. **Clarté** avant effet. Chaque phrase lisible en une lecture.
2. **Énergie cadrée** — ponctuer avec un chiffre, un mot fort, une phrase courte. Jamais du spectacle.
3. **Premium opérationnel** — solide, contemporain, concret. Pas gadget, pas corporate froid, pas scolaire.

### Règles absolues de rédaction

- **Vouvoiement partout**. Jamais « tu ». Julien (l'ICP) a 45 ans et vouvoie son banquier.
- **Phrases courtes** : max 25 mots, idéal 12–18.
- **Verbes d'action** : « on structure », « on livre » > « nous vous accompagnons dans l'élaboration ».
- **Chiffres précis** : « 3h → 20 min », « 14 onglets → 1 outil », « 1 500 € HT ». Pas de « significatif », « quelques », « beaucoup ».
- **Outils réels nommés** : Excel, Google Sheets, Airtable, n8n, Notion, WhatsApp, Drive, ChatGPT, Claude, Next.js. Pas de « solutions collaboratives ».
- **Pas d'emoji** dans le produit, les docs clients, les pitchs, les emails pro. Toléré en newsletter ou LinkedIn très casual (max 1).
- **Pas d'anglicismes gratuits** : ❌ game-changer, scale, pipeline, stakeholders, ownership, delivery, insights, growth hack, setup, mindset.
- **Pas d'hyperbole** : ❌ révolutionner, réinventer, disrupter, magique, incroyable, 10×, booster, exploser, transformer (au sens hyperbolique).
- **CTA universel** : toujours **« Diagnostic gratuit · 30 min »** avec middle dot `·`.
- **Italique** réservé aux citations. Jamais décoratif.
- **Typographie française** : espaces insécables avant `:` `;` `!` `?` `»`, guillemets français `« »`, apostrophe courbe `'`, tirets cadratins `—` pour les incises.

### Nommer la cible

| Contexte | Terme |
|---|---|
| Copy marketing général | **patrons de PME** |
| Precision technique | TPE / petite PME 3 à 15 personnes |
| Persona storytelling | **Julien** (45 ans, agence 6–10 personnes) |
| Bannir | « les dirigeants », « les gens », « les PME » seul, « TPE » seul |

### Avant / après

| ❌ | ✅ |
|---|---|
| « Déléguez l'exécution. » | « Structurez votre boîte. Puis passez à l'ère de l'IA. » |
| « Un vrai game changer. » | « On a divisé par trois le temps passé à rédiger les devis. » |
| « Nos experts vous guident. » | « Arthur et son équipe construisent avec vous. » |
| « Solutions innovantes. » | « Outil métier sur-mesure. » |
| « Diagnostic offert. » | « Diagnostic gratuit · 30 min. » |
| « Notre Blog. » | « Le Journal Impulsion. » |

### Vibe en deux mots

**Éditorial premium français.** Entre Qonto, Pennylane, Shine, Alan, Doctolib Pro, Linear, Stripe Press. Dense mais rythmé. On dit beaucoup, on montre peu de décoration.

---

## VISUAL FOUNDATIONS

### Palette — ratio 70/20/10

70% **neutres** (surface-50 / surface-100 / surface-200) · 20% **navy** (navy-900) · 10% **yellow** (yellow-400). Le jaune est un **signal**, jamais un décor. Les neutres sont **tintés vers navy** (chroma 0.003–0.012) — jamais de pur `#FFF` ni `#000`.

- **Navy 900** `#1A2335` — primaire sombre, hero, sections éditoriales, texte sur surfaces claires.
- **Yellow 400** `#FCD62C` — accent, CTA primaire, filets structurels, chiffres forts, signal prioritaire.
- **Surface 50** `#FEFEFE` — fond général (blanc tinté navy).
- **Surface 100** `#F6F6F7` — cartes, panels secondaires.

**Interdits absolus** : `text-yellow` sur fond blanc (WCAG fail), glow shadow jaune, gradient text, jaune en fond dominant (>40% d'une vue).

### Type

**Pairing** : **General Sans** (display, Fontshare) + **Inter** (body, Google) + **JetBrains Mono** (ponctuel).
- Display : `clamp(40px, 6.2vw, 88px)`, weight 600, tracking -0.025em, line-height 1.02.
- H1 : `clamp(32px, 4.5vw, 56px)`, weight 600.
- Body : 16px / 1.6 / Inter 400.
- Kicker : 12px / 500 / uppercase / tracking 0.08em.

**Règles** : 5 tailles max par vue, line-length 65–75ch pour body, `font-weight: 800` banni en usage courant (réservé à 1–2 chiffres forts max par page).

### Spacing — échelle 4pt

4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 80 · 96 · 128. Sections fluides : `--section-sm / md / lg`. Max content 1120px, max reading 720px, gutter 24/32px.

### Backgrounds & imagery

- **Pas de gradient décoratif**. Pas de glassmorphism. Pas de blur ambiant.
- **Grilles de points** sur fonds navy (hero, CTA final) — `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)` 64x64 masquée en radial.
- **Mockups produit** sur fond navy avec bordure 1px `rgba(255,255,255,0.12)` + shadow -2.
- **Pas de photos stock ou SVG inventés**. Préférer les logos clients en texte (marquee) et les placeholders explicites.
- **Filet jaune 28–32px** avant les kickers éditoriaux (pattern magazine).

### Animation

- **Discrète**. Fades + translates de 6–12px, durées 150–500ms.
- Easing signature : `cubic-bezier(0.2, 0, 0, 1)` (ease-out).
- Floats/pulse sur noeuds hero (4–8s, ampleur 6px max).
- **Respecter `prefers-reduced-motion`** sur toutes les animations non-essentielles.
- **Pas de hover `translate-y`** sur cards (tell SaaS template).

### Hover states

- **Cards** : bordure seulement — passe de `navy 10%` à `navy 35%` + shadow-1 très atténuée. Pas de lift.
- **Buttons primary** : `yellow-400` → `yellow-500`. Active : `yellow-600`.
- **Buttons secondary** : transparent → fond `navy-900` + texte blanc.
- **Exception color-swap** : cartes offres Formation/Studio — l'ensemble de la carte change (fond navy ↔ jaune) au hover. Toléré documenté.
- **Liens nav** : opacity 75% → 100%, fond `rgba(255,255,255,0.1)`.

### Press / focus

- **Focus visible** : `outline: 2px solid var(--navy-900); outline-offset: 3px;` ou `box-shadow: 0 0 0 3px rgba(26,35,53,0.1)` sur inputs.
- **Pas de shrink au press** — on change la couleur, pas la taille.

### Borders

Préférence pour la **bordure** plutôt que la shadow. `1px solid color-mix(in oklch, var(--navy-900) 10%, transparent)` pour cards au repos. `20%` pour dividers. Jamais de bordure colorée décorative (pas de « left-border accent »).

### Elevation — système minimal

| Niveau | Shadow | Usage |
|---|---|---|
| 0 | `none` | base, cards au repos |
| 1 | `0 2px 12px rgba(26,35,53,0.06)` | cards hover |
| 2 | `0 30px 60px -20px rgba(0,0,0,0.5)` | mockups produit sur fond navy |
| 3 | `0 20px 60px -20px rgba(252,214,44,0.4)` | halo CTA massive jaune (exception unique) |

### Protection (texte sur image/couleur)

Pas de protection gradient sur imagery (on utilise peu de photo). Pour texte sur `yellow-400`, toujours `navy-900` ou `navy-700`. Pour texte sur `navy-900`, blanc ou `rgba(255,255,255,0.7)`.

### Transparency & blur

- **Transparency** : sur navy, textures de grille en `rgba(255,255,255,0.04–0.14)`. Sur yellow, idem en navy.
- **Blur** : jamais de `backdrop-blur` sur les badges ou les cards. Jamais de glassmorphism décoratif.

### Corner radii

6 · 10 · 16 · 24 · 28. Inputs et boutons 10px. Cards compactes 16px. Cards larges et sections 24px. CTA massives 28px. Chips / badges 999px (pill).

### Cards — anatomy

```
background: white (ou surface-100 sur fond blanc);
border: 1px solid rgba(26,35,53,0.1);
border-radius: 24px;
padding: clamp(28px, 3vw, 48px);

hover:
  border-color: rgba(26,35,53,0.35);
  box-shadow: 0 2px 12px rgba(26,35,53,0.06);
```

### Layout rules

- **Asymétrie bienvenue** : splits 1.15fr / 0.85fr plutôt que 50/50.
- **Varier les paddings** entre sections pour créer du rythme (section-sm / md / lg alternées).
- **Container queries > viewport queries** pour les composants réutilisés.
- **Touch targets** ≥ 48px CTA, ≥ 44px secondaires.
- **CTAs full-width** sur mobile.

### Imagery — couleur & vibe

Pas de photos pour l'instant dans le système officiel. Si photos : **propres, sans filtre défigurant**, vibe plutôt neutre / navy-tinted, pas de warm/cool extrême. Jamais de stock corporate avec poignée de main.

---

## ICONOGRAPHY

### Approche

**SVG inline, stroke-based, weight 2–2.5**, style Lucide / Feather. Pas d'icon font système. Pas d'emoji dans le produit. Pas de png.

Les icônes dans le prototype `examples/home-variant-b.html` sont inline SVG, stroke 2 à 2.5, rounded caps / joins, taille 14–28px selon contexte. Elles remplissent trois rôles :
1. **Nœuds hero** (database, device, settings, git-branch, zap) — 28px, stroke 2.
2. **Step-icons** dans les mockups de workflow (Airtable, ChatGPT, n8n, PDF) — 14px, stroke 2.5, sur fond carré coloré 28×28 rounded-md.
3. **Chevrons de flow** — `width: 14; M5 12h14M13 6l6 6-6 6` pattern, stroke 2.

### Règle de substitution

Si l'icône exacte n'existe pas dans le codebase, substituer **Lucide** (stroke-width 2, rounded). Jamais Material Icons (style Google trop marqué), jamais Font Awesome (style daté), jamais d'emoji.

### Usage recommandé — CDN

```html
<script src="https://unpkg.com/lucide@latest"></script>
<i data-lucide="database"></i>
<script>lucide.createIcons();</script>
```

### Logos et marques

- `assets/logo-impulsion.svg` — logo principal (carré jaune 24px + texte navy).
- `assets/logo-impulsion-white.svg` — variante sur fond sombre (texte blanc).
- `assets/logo-impulsion-mark.svg` — juste le carré jaune + « i » navy.

**Substitutions flaguées** : ces logos sont des recréations SVG par défaut (pas trouvés dans le repo source). Arthur doit fournir les SVG officiels pour remplacement exact.

### Unicode caractères utilisés comme icônes

- Middle dot `·` (U+00B7) — séparateur dans titres/CTA (« Diagnostic gratuit · 30 min »).
- Tiret cadratin `—` — incises.
- Flèche `→` (U+2192) — listes, transformations (« 3h → 20 min »), pointer une suite.
- Guillemets français `« »` — citations.

---

## Fonts

- **General Sans** — Fontshare, gratuit, usage commercial OK. Import : `https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap`.
- **Inter** — Google Fonts, SIL OFL. Import : `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap`.
- **JetBrains Mono** — Google Fonts, SIL OFL. Import : `https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap`.

**Substitution en cours** : aucune. Toutes les fonts sont chargées depuis les CDN officiels. Si l'on veut basculer en fichiers locaux `.woff2`, demander à Arthur les TTF via Fontshare (General Sans) et Google Fonts (Inter, JetBrains Mono).

---

## Comment utiliser

1. Importer `colors_and_type.css` dans tout nouveau livrable web.
2. Lire `DESIGN.md` pour la spécification exhaustive.
3. Lire `brand/voice-and-tone.md` + `brand/naming-and-glossary.md` avant de rédiger.
4. Choisir un prompt dans `prompts/` pour le format cible.
5. Regarder `examples/home-variant-b.html` pour le pattern visuel de référence.
6. Relire avec la checklist voice `brand/voice-and-tone.md` §9 avant publication.

---

*Version 1.0.0 — avril 2026 — « On structure avant d'automatiser. »*
