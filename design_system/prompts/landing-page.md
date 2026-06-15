# Prompt — Landing page / section Impulsion

> Pour générer une landing page ou une section marketing fidèle au design Impulsion (direction Variant B validée).

## Prompt

```
Create a [landing page / section X] for Impulsion — studio d'innovation opérationnelle for patrons de PME (3 à 15 personnes).

USE THE IMPULSION DESIGN SYSTEM :
- Follow DESIGN.md in this repo — 9 sections define all tokens, typography, components
- Palette : navy-900 (#1A2335) + yellow-400 (#FCD62C) + surface-50 (#FEFEFE). Ratio 70/20/10.
- Typography pairing : General Sans (display, Fontshare) + Inter (body, Google Fonts). Never Outfit, never font-extrabold in regular usage.
- Tokens : OKLCH color, fluid clamp sizing for headings (clamp(32px, 4.5vw, 56px) for H1, etc.)
- Border radius : cards rounded-2xl (24px), massive CTA cards rounded-3xl (28px)

LAYOUT :
- Max-width 1120px for content, 1280px for wide hero sections
- Spacing scale 4pt : 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128
- Section padding fluid : clamp(96px, 9vw, 140px) for standard sections
- Asymétrie welcome : 1.15fr / 0.85fr splits rather than systematic 50/50

COMPONENTS (pattern validé prototype variant-b) :
- Hero : navy background, grid pattern subtle overlay (white alpha 0.04 on 64px grid, radial mask), badge pill + H1 fluid + lead + 2 CTAs (yellow primary + outline-white secondary) + 3-stat proof strip
- Cards : white bg, border rgba(26,35,53,0.1), hover border yellow-400 + atténuée shadow. Never translate-y on hover.
- Offer cards with color swap hover (surface ↔ navy, navy ↔ yellow) : exception validée, voir prototype.
- Kickers éditoriaux : flex gap 12px, text-xs uppercase tracking 0.08em, ::before filet yellow 32px × 2px
- Buttons : height 48px minimum, yellow primary (bg-yellow-400 text-navy-900), outline-white on dark, ghost text-link with yellow underline
- CTA massive final : card rounded-3xl padding large, bg yellow-400, grid pattern navy subtle, navy pill button, trust line with 3 icons

MOTION :
- `useReducedMotion()` respected everywhere
- Hero entrance : staggered fade-up opacity+translate-y 8px, delay 0/100/200/300ms
- Scroll-triggered via IntersectionObserver threshold 0.25, once
- No glow shadows `shadow-[0_0_Xpx_rgba(yellow,...)]` EVER
- No hover translate-y on cards

COPY (validé en interview) :
- Vouvoyer partout
- H1 signature (si hero landing principal) : "Structurez votre boîte. Puis passez à l'ère de l'IA."
- H2 thèse universelle : "L'IA n'est pas magique. C'est de l'ingénierie."
- Mantra à glisser : "On structure avant d'automatiser."
- CTA universel : "Diagnostic gratuit · 30 min"
- Ennemi à opposer : "L'IA va tout révolutionner" (promesse magique)
- Nommer patrons de PME (pas "dirigeants" corporate)
- Nommer outils réels : Excel, Drive, WhatsApp, Notion, Airtable, n8n, ChatGPT
- Chiffres signature à réutiliser : 350+ formés, 40+ outils en production, 0 abonnement SaaS

ABSOLUE CONSTRAINTS :
- No emojis in product
- No anglicismes (game-changer, scale, insights, delivery, pipeline, stakeholders)
- No hyperbole (révolutionner, magique, incroyable, 10×)
- No glassmorphism décoratif (backdrop-blur on abstract cards)
- No gradient text (background-clip: text)
- No `text-yellow` on white/surface (contrast fail 1.5:1)
- WCAG 2.1 AA minimum — 4.5:1 text contrast, 48px touch targets, focus visible, aria-labels, prefers-reduced-motion

OUTPUT :
- Single HTML file self-contained (prototype-style) OR
- React component(s) using Tailwind CSS 4 + Motion (framer-motion)
- Include all design tokens inline or reference DESIGN.md
```

## Variations par type de page

### Landing page complète
5 sections minimum : Hero + Thèse + Offres + Témoignage + CTA massive final.

### Section hero seule
Reproduire strictement le hero variant-b : navy bg + grid pattern + nodes animation + H1 + proof strip.

### Section "Ce qu'on construit" (pour page Studio)
3 mockups animés scroll-driven (Pilotage / Workflow devis / Portail client), voir prototype `variant-b-maximaliste.html` section `.build`.

### Landing offre spécifique (Formation, Challenge, Diagnostic)
Hero + Pour qui + Détails offre + Réassurance (Qualiopi/OPCO/RGPD) + CTA.

### Page "Cas clients"
Hero sobre + Grid de cas avec teasers + CTA diagnostic.

## Exemples de références à passer à Claude Design

Pour aider l'agent à produire du meilleur output, lui fournir :
- Le fichier [`examples/home-variant-b.html`](../examples/home-variant-b.html) en référence visuelle
- Le [`DESIGN.md`](../DESIGN.md) du repo en source de tokens
- Le [`brand/voice-and-tone.md`](../brand/voice-and-tone.md) pour la copy
