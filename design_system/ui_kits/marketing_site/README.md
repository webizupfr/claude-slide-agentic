# UI Kit — impulsion.studio

Recréation fidèle du site marketing Impulsion à partir de `examples/home-variant-b.html`.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Page complète interactive (Home) |
| `Nav.jsx` | Barre de nav sombre 72px, logo + links + CTA |
| `Hero.jsx` | Hero dark avec noeuds orbitants et stats |
| `Marquee.jsx` | Bandeau de logos clients (texte + point jaune) |
| `Thesis.jsx` | Section méthode 01→04 en 4 cards avec hover swap |
| `Offers.jsx` | 2 cards Formation / Studio avec hover color-swap |
| `CaseShowcase.jsx` | Cas client avec mockup dashboard à barres |
| `Bento.jsx` | Tuiles ressources (Challenge + Journal) |
| `CtaMassive.jsx` | Bande CTA jaune pleine largeur |
| `Footer.jsx` | Footer navy |
| `primitives.jsx` | Badge, Kicker, Button, Container |

## Composants clés

- **Hero dark + noeuds** : grille de points en background + 5 noeuds avec float animation.
- **Hover color-swap** sur `.method-card`, `.offer-big.formation`, `.offer-big.studio`.
- **Iconography** : SVG inline stroke 2, style Lucide (database, zap, git-branch, settings, device).
- **Typographie** : General Sans display 600, Inter body, JetBrains Mono pour URLs/stack chips.
- **Animations** : float/pulse sur noeuds hero, fade-in observé sur mockups (`.in-view`).
- **Vouvoiement et zéro emoji** dans toute la copie.

## Interactions mock

- Clic sur CTA « Diagnostic gratuit · 30 min » → overlay modal avec formulaire court.
- Hover sur cards Formation/Studio → swap fond/texte (pattern signature).
- Scroll → mockup dashboard active les barres (IntersectionObserver).
