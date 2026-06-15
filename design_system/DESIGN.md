# Design System — Impulsion

> Studio d'innovation opérationnelle pour patrons de PME en croissance (3 à 15 personnes).
> On structure avant d'automatiser.

**Purpose of this file** : tout ce dont Claude Design a besoin pour produire une interface, un document, un visuel ou un contenu **fidèle à Impulsion**. Format markdown, 9 sections, tokens et règles au même endroit.

---

## 1. Visual Theme & Atmosphere

**Mood** : éditorial premium, français business moderne, sobre et assumé. Densité d'information maîtrisée — on dit beaucoup, on montre peu de décoration. Entre Qonto, Pennylane et Stripe Press.

**Philosophie design** :
- **Clarté** avant effet. Chaque élément sert le message ou sort.
- **Énergie cadrée** — le jaune est un signal prioritaire, jamais un décor.
- **Premium opérationnel** — rendu solide, contemporain, concret. Ni gadget, ni corporate froid, ni scolaire.

**Densité** : dense mais rythmée. On ne cherche pas l'espace aéré pour l'espace aéré ; on cherche la hiérarchie forte.

**Ce que ça N'EST PAS** :
- Pas de template SaaS "Framer 2024" (glassmorphism, glows, purple gradients)
- Pas d'aesthetic agence digitale 2023 (gradient text, neon accents)
- Pas de ton McKinsey/conseil corporate froid
- Pas de ton bootcamp/scolaire type Udemy

**Références visuelles** : Qonto, Pennylane, Shine, Alan, Doctolib Pro, Linear, Stripe Press.

---

## 2. Color Palette & Roles

Palette en **OKLCH** (perceptuellement uniforme). Ratio d'usage : **70% neutres / 20% navy / 10% yellow**.

### Primaires

| Name | Hex | OKLCH | Role |
|------|-----|-------|------|
| **Navy 900** | `#1A2335` | `oklch(22% 0.05 258)` | Primaire sombre, fonds hero, sections éditoriales sombres, texte sur surfaces claires |
| **Yellow 400** | `#FCD62C` | `oklch(89% 0.17 93)` | Accent marque, CTA primaire, filets structurels, chiffres forts, signal prioritaire |
| **Surface 50** | `#FEFEFE` | `oklch(99% 0.003 258)` | Fond général, blanc tinté navy |
| **Surface 100** | `#F6F6F7` | `oklch(97% 0.005 258)` | Cartes, panels secondaires, zones de respiration |

### Extensions navy

| Name | Hex approx | OKLCH | Role |
|------|-----|-------|------|
| Navy 950 | `#0F1420` | `oklch(16% 0.04 258)` | Ultra-sombre, fonds de code, sections très immersives |
| Navy 700 | `#2C3652` | `oklch(30% 0.07 258)` | Hover navy, secondaire sombre |
| Navy 500 | `#525E7D` | `oklch(45% 0.06 258)` | Texte secondaire sur fond clair |
| Navy 200 | `#C6CBD5` | `oklch(85% 0.02 258)` | Bordures subtiles, dividers |
| Navy 100 | `#E2E4EA` | `oklch(93% 0.012 258)` | Fonds très subtils |
| Navy 50 | `#F2F3F5` | `oklch(97% 0.01 258)` | Alternative à surface pour variation |

### Extensions yellow

| Name | Hex | OKLCH | Role |
|------|-----|-------|------|
| Yellow 500 | `#F5C72B` | `oklch(84% 0.18 88)` | Hover CTA primaire |
| Yellow 600 | `#D9A61A` | `oklch(74% 0.18 80)` | Active / pressed CTA |

### Sémantiques

| Name | Hex | OKLCH | Role |
|------|-----|-------|------|
| Success | `#1D9E75` | `oklch(58% 0.13 145)` | Success, validation, paiement reçu |
| Error | `#D22F2F` | `oklch(55% 0.19 25)` | Erreur, retard, danger |
| Warning | `#D89B35` | `oklch(73% 0.14 65)` | Avertissement, en attente |
| Info | `#378ADD` | `oklch(60% 0.09 240)` | Info, neutre |

### Texte

| Name | Hex | Role |
|------|-----|------|
| Text Primary | `#1C222D` | Titres et texte principal sur surface claire |
| Text Secondary | `#595F73` | Sous-information, paragraphes de soutien |
| Text Tertiary | `#8B91A1` | Captions, mentions, labels discrets |
| Text on Navy | `#FFFFFF` | Texte principal sur fond navy |
| Text Muted on Navy | `rgba(255,255,255,0.7)` | Sous-texte sur fond navy |

### Règles d'usage absolues

- **Jamais `text-yellow` sur fond blanc / surface** (contraste ≈ 1.5:1, échec WCAG AA)
- **Jamais de glow shadow** jaune (`shadow-[0_0_Xpx_rgba(yellow,...)]`)
- **Jamais de gradient text** (`background-clip: text`)
- **Un seul usage de jaune accent par zone d'information**. Pas de jaune en fond dominant (>40% d'une vue)
- **Tinter les neutres vers navy** (chroma 0.005-0.012 selon la teinte) pour cohésion brand

---

## 3. Typography Rules

**Pairing validé** : General Sans (display) + Inter (body). JetBrains Mono en ponctuel pour éléments techniques.

### Font stack

```css
--font-display: "General Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
--font-body:    "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
--font-mono:    "JetBrains Mono", ui-monospace, Menlo, monospace;
```

### Sources

- **General Sans** — [Fontshare](https://www.fontshare.com/fonts/general-sans) (Indian Type Foundry, gratuit, usage commercial)
- **Inter** — [Google Fonts](https://fonts.google.com/specimen/Inter) (Rasmus Andersson, open source)
- **JetBrains Mono** — [Google Fonts](https://fonts.google.com/specimen/JetBrains+Mono) (JetBrains, open source)

### Hiérarchie (marketing pages / publications)

| Role | Font | Size (clamp fluide) | Weight | Line height | Tracking |
|------|------|---|---|---|---|
| Display | General Sans | `clamp(40px, 6.2vw, 88px)` | 600 | 1.02 | -0.025em |
| H1 page | General Sans | `clamp(32px, 4.5vw, 56px)` | 600 | 1.08 | -0.02em |
| H2 | General Sans | `clamp(28px, 3.4vw, 44px)` | 600 | 1.1 | -0.015em |
| H3 | General Sans | `clamp(20px, 2vw, 26px)` | 600 | 1.15 | -0.01em |
| Lead (sous-titre hero) | Inter | 19px | 400 | 1.5 | 0 |
| Body | Inter | 16px | 400 | 1.6 | 0 |
| Small | Inter | 14px | 400 | 1.5 | 0 |
| Micro | Inter | 12px | 500 | 1.4 | 0.08em uppercase |
| Kicker / Label | Inter | 12px | 500 | 1.4 | 0.08em uppercase |
| Chiffre fort | General Sans | 48-88px | 700 | 1 | -0.025em |
| Mono (stack, code) | JetBrains Mono | 13px | 400 | 1.5 | -0.01em |

### Règles typographiques

- **Vary weights, not too many sizes** — on reste dans 5 tailles max par vue
- **Line length** : 65-75ch pour body, 45ch pour headings
- **Jamais `font-extrabold` (800)** en usage courant — réservé à 1-2 chiffres forts max par page
- **Jamais d'uppercase sur body** — uppercase uniquement sur kickers courts (≤ 20 chars) avec tracking 0.08em
- **Italique** réservé aux citations, jamais décoratif

---

## 4. Component Stylings

### Buttons

**Primary (yellow CTA)**
```css
background: var(--color-yellow-400); /* #FCD62C */
color: var(--color-navy-900);         /* #1A2335 */
padding: 0 24px;
height: 48px;
border-radius: 10px;
font-family: "Inter";
font-weight: 500;
font-size: 16px;
transition: background 150ms cubic-bezier(0.2, 0, 0, 1);

&:hover  { background: var(--color-yellow-500); }
&:active { background: var(--color-yellow-600); }
&:focus-visible {
  outline: 2px solid var(--color-navy-900);
  outline-offset: 3px;
}
```

**Secondary (outline navy)**
```css
background: transparent;
color: var(--color-navy-900);
border: 1px solid rgba(26,35,53,0.25);
/* mêmes dimensions que primary */

&:hover  { background: var(--color-navy-900); color: white; border-color: var(--color-navy-900); }
```

**Ghost text-link**
```css
display: inline-flex;
align-items: center;
gap: 8px;
color: var(--color-navy-900);
font-weight: 500;
padding: 8px 0;
border-bottom: 2px solid var(--color-yellow-400);
```

**Touch target minimum** : 48×48 px (pour les CTAs), 44×44 px minimum absolu (liens nav, icônes).

**Interdits** :
- ❌ Glow shadows (`shadow-[0_0_Xpx_rgba(yellow,...)]`)
- ❌ Hover `translate-y` (`hover:-translate-y-[Xpx]`)
- ❌ Gradients sur fond de bouton

### Cards

```css
background: white; /* ou surface-100 sur fond blanc */
border: 1px solid rgba(26,35,53,0.1);
border-radius: 24px;
padding: clamp(28px, 3vw, 48px);
transition: border-color 200ms cubic-bezier(0.2, 0, 0, 1),
            box-shadow 200ms cubic-bezier(0.2, 0, 0, 1);

&:hover {
  border-color: rgba(26,35,53,0.35);
  box-shadow: 0 2px 12px rgba(26,35,53,0.06);
}
```

**Variante color-swap** (pour cartes offres Formation/Studio où l'ensemble de la carte change de couleur au hover) — **exception autorisée**, documentée dans le prototype.

### Kickers éditoriaux

```css
display: inline-flex;
align-items: center;
gap: 12px;
font-family: "Inter";
font-size: 12px;
font-weight: 500;
text-transform: uppercase;
letter-spacing: 0.08em;
color: var(--color-text-secondary);

&::before {
  content: "";
  display: inline-block;
  width: 32px;
  height: 2px;
  background: var(--color-yellow-400);
}
```

### Badges

- **Signal plein** : `bg: yellow-400, color: navy-900, padding: 4px 10px, rounded, font: Inter 12px/500 uppercase tracking: 0.08em`
- **Tag neutre** : `bg: surface-100, border: 1px navy/10, color: text-secondary, padding: 4px 10px, rounded 999px`

**Jamais de `backdrop-blur` sur les badges.**

### Form fields

```css
label {
  display: block;
  font-weight: 500;
  font-size: 14px;
  color: var(--color-text-primary);
  margin-bottom: 6px;
}

input, textarea, select {
  height: 48px; /* ≥ touch target */
  padding: 0 14px;
  border: 1px solid rgba(26,35,53,0.2);
  border-radius: 10px;
  font: inherit;
  background: white;
  transition: border-color 150ms, box-shadow 150ms;
}

input:focus-visible {
  outline: none;
  border-color: var(--color-navy-900);
  box-shadow: 0 0 0 3px rgba(26,35,53,0.1);
}

input[aria-invalid="true"] {
  border-color: var(--color-error);
}

.error-message {
  role: alert;
  aria-live: polite;
  color: var(--color-error);
  font-size: 13px;
  margin-top: 6px;
}
```

**Règles formulaires** :
- Label au-dessus, jamais placeholder-only
- Radios/checkboxes masquées = `sr-only` + label focusable avec `peer-checked:` styling (jamais `className="hidden"`)
- Erreurs avec `aria-invalid`, `aria-describedby`, `role="alert"`
- Submit error **toujours visible** avec fallback mailto

### Navigation

- **Hauteur** : 64-72 px
- **Logo** : carré jaune 20 px + "Impulsion" en General Sans 700 (18-20 px)
- **Liens** : Inter 14-15 px, 500, padding 10-14 px, rounded 8 px
- **CTA nav** : bouton primary standard, wording **toujours** "Diagnostic gratuit · 30 min"

---

## 5. Layout Principles

### Grille

- **Max content** : 1120 px (usage principal)
- **Max wide** : 1280 px (pour hero larges ou sections immersives)
- **Max reading** : 720 px (articles, long form)
- **Colonnes** : 12 col
- **Gutter** : 24 px mobile / 32 px desktop

### Spacing scale (4pt)

```
4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 80 · 96 · 128
```

**Tokens** :
- `--s-1: 4px` · `--s-2: 8px` · `--s-3: 12px` · `--s-4: 16px`
- `--s-6: 24px` · `--s-8: 32px` · `--s-12: 48px` · `--s-16: 64px`
- `--s-20: 80px` · `--s-24: 96px` · `--s-32: 128px`

### Sections (padding fluide)

```css
--section-sm: clamp(64px, 7vw, 96px);   /* sections compactes */
--section-md: clamp(96px, 9vw, 140px);  /* sections standard */
--section-lg: clamp(128px, 11vw, 192px);/* hero, statements majeurs */
```

### Margins horizontales

```css
--gutter-x: clamp(20px, 4vw, 48px);
```

### Whitespace philosophy

- **Varier** les paddings entre sections pour créer du rythme — pas tous en `py-24` partout
- **Densité contrôlée** : préférer la hiérarchie forte à l'aération excessive
- **Asymétrie bienvenue** : splits 1.1fr / 0.9fr plutôt que 50/50 systématique
- **Container queries** > viewport queries pour les composants réutilisés

### Radius

| Token | Valeur | Usage |
|---|---|---|
| `--r-sm` | 6px | Inputs petits, chips |
| `--r-md` | 10px | Boutons, inputs |
| `--r-lg` | 16px | Cards compactes |
| `--r-xl` | 24px | Cards larges, sections |
| `--r-2xl` | 28px | CTA cards massives, panels éditoriaux |

---

## 6. Depth & Elevation

**Pas de système d'ombres dramatique.** Impulsion privilégie la bordure sur la shadow. La shadow n'intervient que :
- Au hover sur cards (très atténuée)
- Sur le CTA massive final (shadow yellow diffuse = effet de halo signal)
- Sur les frames mockup produit (pour détacher une capture du fond)

| Niveau | Shadow | Usage |
|---|---|---|
| 0 | `none` | Base, cards au repos |
| 1 | `0 2px 12px rgba(26,35,53,0.06)` | Cards hover |
| 2 | `0 30px 60px -20px rgba(0,0,0,0.5)` | Mockups produit (fond navy) |
| 3 | `0 20px 60px -20px rgba(252,214,44,0.4)` | Halo CTA massive jaune (exception) |

**Hiérarchie surfaces** (clair → sombre) :
1. `surface-50` (blanc tinté) — fond général
2. `surface-100` — cartes, panels secondaires
3. `surface-200` — zones de section alternées
4. `navy-900` — hero, sections immersives, footer

---

## 7. Do's and Don'ts

### ✅ Do

- **Vouvoyer partout**. Julien (l'ICP) a 45 ans, il vouvoie son banquier.
- **Nommer les outils réels** des utilisateurs : Excel, Google Sheets, WhatsApp, Drive, Notion, Airtable, n8n.
- **Chiffrer précis** : "3h → 20 min", "14 onglets → 1 outil", "1 500 € HT".
- **Varier le rythme** : sections `section-sm` / `section-md` / `section-lg` alternées.
- **Filet jaune 28-32 px** avant les kickers éditoriaux (pattern magazine).
- **Cards avec hover sur bordure uniquement** (vers yellow-400) + shadow très atténuée.
- **Respecter `prefers-reduced-motion`** sur toutes les animations non-essentielles.
- **Touch targets ≥ 48 px** sur les CTAs, ≥ 44 px sur les liens secondaires.
- **Citer les clients réels** avec chiffres avant/après concrets (ex: Atelier Khaï, 14 onglets Excel → 1 outil web).
- **CTA universel** : toujours "Diagnostic gratuit · 30 min".

### ❌ Don't

- **Jamais de tutoiement** dans un contexte commercial ou marketing Impulsion.
- **Jamais d'emoji** dans le produit, les docs clients, les posts pro (🎉 ✅ ⚡). Emojis autorisés uniquement en newsletter informelle ou LinkedIn très casual.
- **Jamais d'anglicismes gratuits** : game-changer, scale, pipeline, stakeholders, ownership, delivery, insights, growth hack.
- **Jamais de "l'IA va tout révolutionner"** ou variations — c'est l'ennemi nommé d'Impulsion. L'IA est de l'ingénierie, pas de la magie.
- **Jamais de glassmorphism** décoratif (`backdrop-blur` sur carte abstraite).
- **Jamais de glow shadow** jaune ou lumineux sur CTA.
- **Jamais de `text-yellow` sur fond blanc/surface** (WCAG fail).
- **Jamais de `font-extrabold` en usage courant** — max 1-2 chiffres forts par page.
- **Jamais de gradient text** (`background-clip: text`).
- **Jamais de card hover avec translate-y + shadow massive** (tell SaaS template).
- **Jamais de marquee logos avec icônes Lucide génériques** comme faux logos clients — c'est un mensonge visuel.
- **Jamais de pure black `#000` ou pure white `#fff`** — tinter vers navy.
- **Jamais de corporate froid** McKinsey/BCG ni de scolaire Udemy.

---

## 8. Responsive Behavior

### Breakpoints

```css
/* Mobile first */
--bp-sm: 640px;    /* petit tablet / large mobile landscape */
--bp-md: 768px;    /* tablet portrait */
--bp-lg: 1000px;   /* tablet landscape / small desktop */
--bp-xl: 1280px;   /* desktop standard */
--bp-2xl: 1536px;  /* large desktop */
```

### Règles mobile

- **CTAs full-width** sur mobile — jamais côte à côte en 50/50 à cette largeur
- **Hero sans animation JS lourde** sur mobile (nodes, marquee) — remplacer par visuel statique ou réduit
- **Stats en grid 3 colonnes** serrées (pas flex-wrap gap-12 qui casse)
- **Formulaires** : 1 champ par ligne, labels au-dessus
- **Hamburger menu** : ouverture plein écran, CTA diagnostic sticky en bas
- **Touch targets** ≥ 44 px absolus, 48 px recommandé sur actions critiques

### Stratégie de collapsing

| Composant | Desktop | Mobile |
|---|---|---|
| Hero 2 colonnes | 1.15fr / 0.85fr | Single column, texte d'abord, visuel en-dessous (ou masqué si décoratif) |
| Cartes offres | 2 colonnes | Single column full-width |
| Grid méthode 4 étapes | 4 colonnes | 2×2 ou 1×4 vertical |
| Marquee logos | Scroll horizontal auto | Scroll horizontal auto (plus lent) ou liste texte |
| Mockups animés | Side-by-side texte + mockup | Vertical — texte au-dessus, mockup en-dessous |
| Bento ressources | 2 colonnes asymétriques | Single column empilé |

### Fluid typography

Utiliser `clamp()` pour tous les headings. Ne pas sizer en `vw` pur (casse sur très grandes ou très petites résolutions).

---

## 9. Agent Prompt Guide

### Quick color reference

```
Primary:      Navy 900  = #1A2335  = oklch(22% 0.05 258)
Accent:       Yellow 400 = #FCD62C = oklch(89% 0.17 93)
Surface:      Surface 50 = #FEFEFE = oklch(99% 0.003 258)
Text primary: #1C222D
Text secondary: #595F73
```

### Ready-to-use prompts

**Landing page section**
> Create a landing page hero section for Impulsion — studio d'innovation opérationnelle for patrons de PME (3-15 personnes).
> Use the Impulsion design system defined in DESIGN.md: navy (#1A2335) + yellow (#FCD62C) 70/20/10 ratio, General Sans for display + Inter for body, kicker with yellow ::before filet, H1 in General Sans 600 with clamp fluid sizing, 3-stat proof strip below CTAs.
> Voice: vouvoiement, direct, chiffres précis, no emoji, no anglicisme.
> H1 signature: "Structurez votre boîte. Puis passez à l'ère de l'IA."
> CTA universel: "Diagnostic gratuit · 30 min".

**LinkedIn post**
> Write a LinkedIn post announcing Impulsion's new [offer/case study/feature].
> Voice: direct, conversational but professional (vouvoiement). Start with a concrete pain point, introduce the offer/case in middle, CTA soft at end.
> No emojis. No hype ("révolutionner", "game-changer"). Use concrete numbers if available.
> Length: 150-250 words. Format: short paragraphs, blank lines between, one bold sentence max for emphasis.

**Client proposal section**
> Write a section of a client proposal for Impulsion Studio.
> Voice: premium opérationnel, chiffres précis, phrases courtes, vouvoiement, no jargon non expliqué.
> Structure: (1) what we observed in their current setup, (2) what we'll deliver (livrables concrets), (3) timeline (semaines), (4) budget HT.
> Visual: A4, navy-900 H1, yellow-400 kicker filet, Inter body 16px, 1.5 line-height.

**Pitch deck slide (PPTX)**
> Create a pitch deck slide for Impulsion using the impulsion-brand skill.
> Palette: navy-900 background for cover/statement slides, surface-50 for content slides. Yellow-400 for accent filets, numéros, CTA.
> Typography: General Sans ExtraBold for titles 34-44pt, Bold for H2 16-20pt, Bold/Regular for body 10.5-13pt.
> Ratio 70/20/10: 70% neutral surfaces, 20% navy zones, 10% yellow accents.
> Never use yellow as dominant background on content slides.

**Email commercial**
> Write a commercial email from Impulsion to a potential patron de PME prospect.
> Voice: vouvoiement, chaleureux mais pro (comme Qonto ou Pennylane), phrases courtes (max 18 mots), no emoji, no anglicisme, no hyperbole.
> Structure: (1) 1 phrase d'accroche qui nomme un pain concret observé chez le prospect, (2) 2-3 phrases pour présenter Impulsion en 1 angle (outil métier OU formation OU diagnostic), (3) 1 call to action léger (diagnostic gratuit 30 min).
> Length: 80-120 words max. Sign off: "Arthur — Impulsion".

### Universal constraints (applicable to every output)

- **ICP** : patrons de PME petite / TPE 3-15 personnes
- **Pitch** : *J'aide les patrons de PME à structurer leur boîte et passer à l'ère de l'IA — outil métier, data, IA*
- **Mantra** : *On structure avant d'automatiser*
- **Ennemi** : *"L'IA va tout révolutionner"* (les promesses magiques)
- **CTA universel** : *Diagnostic gratuit · 30 min*
- **Voice** : vouvoiement, phrases courtes, chiffres précis, no emoji, no anglicisme gratuit, no hyperbole

---

## Annexes

- [`brand/voice-and-tone.md`](./brand/voice-and-tone.md) — voice guidelines détaillées pour la rédaction de contenu
- [`brand/positioning.md`](./brand/positioning.md) — positionnement en 1 page
- [`brand/naming-and-glossary.md`](./brand/naming-and-glossary.md) — mots-clés, termes à utiliser / bannir
- [`examples/home-variant-b.html`](./examples/home-variant-b.html) — prototype Home de référence
- [`examples/linkedin-post.md`](./examples/linkedin-post.md) — exemple de post LinkedIn
- [`examples/client-proposal.md`](./examples/client-proposal.md) — exemple de proposition client
- [`prompts/`](./prompts/) — prompts pour chaque type de livrable

---

**Version** : 1.0 — avril 2026
**Maintenu par** : Arthur Maréchaux · arthur@impulsion.studio
