═══════════════════════════════════════════════════════════════
 * GÉNÉRÉ AUTOMATIQUEMENT — NE PAS ÉDITER À LA MAIN.
 * Source : design_system/tokens.json
 * Commande : npm run sync-tokens
 * ═══════════════════════════════════════════════════════════════

# Design Tokens — Récap (généré)

Source canonique : [`tokens.json`](tokens.json)
Régénéré via : `npm run sync-tokens`
Dernière sync : 2026-06-05

## Couleurs

| Token | Hex | OKLCH | Usage |
|---|---|---|---|
| `--navy-50` | `#F2F3F5` | `oklch(97% 0.01 258)` | section alternate bg |
| `--navy-100` | `#E2E4EA` | `oklch(93% 0.012 258)` | very subtle backgrounds |
| `--navy-200` | `#C6CBD5` | `oklch(85% 0.02 258)` | subtle borders, dividers |
| `--navy-500` | `#525E7D` | `oklch(45% 0.06 258)` | secondary text on light backgrounds |
| `--navy-700` | `#2C3652` | `oklch(30% 0.07 258)` | hover navy, secondary dark |
| `--navy-900` | `#1A2335` | `oklch(22% 0.05 258)` | primary dark, hero bg, editorial sections |
| `--navy-950` | `#0F1420` | `oklch(16% 0.04 258)` | ultra-dark, code backgrounds, immersive sections |
| `--yellow-400` | `#FCD62C` | `oklch(89% 0.17 93)` | brand accent, primary CTA, filets, key figures, priority signal |
| `--yellow-500` | `#F5C72B` | `oklch(84% 0.18 88)` | hover state on primary CTA |
| `--yellow-600` | `#D9A61A` | `oklch(74% 0.18 80)` | active/pressed state on primary CTA |
| `--surface-50` | `#FEFEFE` | `oklch(99% 0.003 258)` | main background (white tinted navy) |
| `--surface-100` | `#F6F6F7` | `oklch(97% 0.005 258)` | cards, secondary panels |
| `--surface-200` | `#E9EAEC` | `oklch(93% 0.008 258)` | alternating section backgrounds |
| `--text-primary` | `#1C222D` | `oklch(17% 0.02 258)` | titles, main text on light surfaces |
| `--text-secondary` | `#595F73` | `oklch(42% 0.03 258)` | supporting text, body paragraphs |
| `--text-tertiary` | `#8B91A1` | `oklch(60% 0.02 258)` | captions, labels, discreet mentions |
| `--text-on-navy` | `#FFFFFF` | `—` | main text on navy backgrounds |
| `--text-muted-on-navy` | `—` | `rgba(255,255,255,0.7)` | subtext on navy backgrounds |
| `--semantic-success` | `#1D9E75` | `oklch(58% 0.13 145)` | success states, validation |
| `--semantic-error` | `#D22F2F` | `oklch(55% 0.19 25)` | errors, delays, dangers |
| `--semantic-warning` | `#D89B35` | `oklch(73% 0.14 65)` | warnings, pending states |
| `--semantic-info` | `#378ADD` | `oklch(60% 0.09 240)` | info, neutral highlights |
| `--border-subtle` | `—` | `rgba(26, 35, 53, 0.1)` | card borders, dividers on light bg |
| `--border-strong` | `—` | `rgba(26, 35, 53, 0.3)` | hover state borders |
| `--border-on-navy` | `—` | `rgba(255, 255, 255, 0.14)` | borders on navy backgrounds |

## Typographie

| Rôle | Famille | Taille | Poids | Line-height |
|---|---|---|---|---|
| `.t-display` | General Sans | `clamp(40px, 6.2vw, 88px)` | 600 | 1.02 |
| `.t-h1` | General Sans | `clamp(32px, 4.5vw, 56px)` | 600 | 1.08 |
| `.t-h2` | General Sans | `clamp(28px, 3.4vw, 44px)` | 600 | 1.1 |
| `.t-h3` | General Sans | `clamp(20px, 2vw, 26px)` | 600 | 1.15 |
| `.t-lead` | Inter | `19px` | 400 | 1.5 |
| `.t-body` | Inter | `16px` | 400 | 1.6 |
| `.t-small` | Inter | `14px` | 400 | 1.5 |
| `.t-micro` | Inter | `12px` | 500 | 1.4 |
| `.t-keyFigure` | General Sans | `clamp(48px, 7vw, 88px)` | 700 | 1 |

## Interdits (forbidden)

- text-yellow on white/surface backgrounds (contrast 1.5:1, WCAG AA fail)
- glow shadows on yellow
- gradient text (background-clip: text)
- yellow as dominant background on content slides (>40% of view)
- pure black #000 or pure white #FFF — always tint toward navy
- glassmorphism / decorative backdrop-blur
- hover translate-y on cards (SaaS template tell)
- Inter alone (without General Sans for display)
- emoji in rendered output
- anglicismes (game-changer, pipeline, scale, growth, ownership...)
- hyperbole (révolutionner, magique, 10x, disrupter...)
