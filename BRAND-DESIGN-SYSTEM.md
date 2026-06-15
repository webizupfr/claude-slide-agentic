# BRAND-DESIGN-SYSTEM.md

> ⚙️ **Ce document décrit le THÈME PAR DÉFAUT** (navy + accent jaune). Après `/onboarding`,
> VOTRE marque vit dans `design_system/tokens.json` (couleurs, polices, voix) + `learnings.md`.
> Les valeurs ci-dessous sont l'exemple de référence, pas une contrainte.

**Design system du thème par défaut — exemple « Impulsion »**

> Exemple : studio d’innovation opérationnelle pour patrons de PME (3 à 15 personnes).  
> **On structure avant d’automatiser.**

**Source de vérité** : `DESIGN-SYSTEM/DESIGN.md` (le ZIP CLAUDE Design que tu as importé).  
Ce fichier est la version **concise et prête à l’emploi** pour SlidesMaster v2.

---

## 🎯 Palette Officielle (Ratio 70/20/10)

| Token              | Hex        | OKLCH                    | Usage principal                          |
|--------------------|------------|--------------------------|------------------------------------------|
| **navy-900**       | `#1A2335`  | `oklch(22% 0.05 258)`    | Fond hero, sections sombres, texte fort |
| **yellow-400**     | `#FCD62C`  | `oklch(89% 0.17 93)`     | Accent, CTA, filets, chiffres, signaux  |
| **surface-50**     | `#FEFEFE`  | `oklch(99% 0.003 258)`   | Fond général                             |
| **surface-100**    | `#F6F6F7`  | `oklch(97% 0.005 258)`   | Cartes, panels                           |

**Extensions utiles**
- Navy 950 `#0F1420` → ultra-sombre (code, hero immersifs)
- Navy 700 `#2C3652` → hover navy
- Yellow 500 `#F5C72B` → hover CTA
- Text Primary `#1C222D`
- Text Secondary `#595F73`

**Règles absolues de couleur**
- Jamais de `text-yellow-400` sur fond clair (WCAG fail)
- Jamais de glow shadow jaune
- Jamais de gradient text
- Jaune = signal uniquement (10 % max par slide)

---

## 🔤 Typographie Officielle

```css
--font-display: "General Sans", system-ui, sans-serif;   /* titres, hero */
--font-body:    "Inter", system-ui, sans-serif;          /* corps de texte */
--font-mono:    "JetBrains Mono", monospace;             /* code, données */
Imports recommandés (à mettre en <head>)
HTML<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=general-sans@400;500;600;700&display=swap">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
Hiérarchie fluide (clamp)

Display / Hero : clamp(40px, 6.2vw, 88px) – General Sans 600
H1 : clamp(32px, 4.5vw, 56px) – General Sans 600
H2 : clamp(28px, 3.4vw, 44px) – General Sans 600
Body : 16px / 1.6 – Inter 400
Chiffre fort : General Sans 700 (48–88 px)


🧩 Variables CSS Prêtes à Copier (à coller dans :root)
CSS:root {
  /* Couleurs Impulsion */
  --navy-900: #1A2335;
  --yellow-400: #FCD62C;
  --surface-50: #FEFEFE;
  --surface-100: #F6F6F7;
  --text-primary: #1C222D;
  --text-secondary: #595F73;

  /* Typo */
  --font-display: "General Sans", system-ui, sans-serif;
  --font-body: "Inter", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", monospace;

  /* Spacing & Radius */
  --r-md: 10px;
  --r-lg: 24px;
  --section-md: clamp(96px, 9vw, 140px);
}

✅ Règles Impulsion (à respecter à 100 %)
Voice & Ton

Vouvoiement partout
Phrases courtes (max 18–20 mots)
Chiffres précis (« 3 h → 20 min »)
CTA universel : « Diagnostic gratuit · 30 min »
Mantra : On structure avant d’automatiser
Jamais d’emoji, jamais d’anglicisme gratuit, jamais d’hyperbole

Design

Dense mais rythmé (pas d’espace vide inutile)
Filet jaune 28–32 px avant les kickers
Cards : bordure + hover subtil (jamais de lift ou gros shadow)
Animations : discrètes, respect prefers-reduced-motion
Logo : toujours celui du dossier DESIGN-SYSTEM/assets/

Interdits absolus dans les slides

Glow jaune
Gradient text
Text yellow sur fond clair
Glassmorphism / backdrop-blur décoratif
Police system (Inter + General Sans uniquement)


📁 Comment l’utiliser dans ce repo
SlidesMaster v2 charge automatiquement :

DESIGN-SYSTEM/DESIGN.md → documentation complète
DESIGN-SYSTEM/colors_and_type.css → variables CSS
DESIGN-SYSTEM/assets/ → logos officiels

Tu peux maintenant dire à l’agent :
/slides Crée-moi une présentation de 12 slides sur la formation Studio pour patrons de PME
Il respectera automatiquement tout ce design system.

Version : 1.0 – 22 mai 2026
Maintenu par : SlidesMaster + Arthur Maréchaux