# Fonts — Impulsion Design System

Deux fonts validées + une mono. Toutes gratuites, usage commercial autorisé.

## Display — General Sans

- **Source** : [Fontshare · General Sans](https://www.fontshare.com/fonts/general-sans) (Indian Type Foundry)
- **Licence** : gratuite, usage commercial autorisé
- **Poids utilisés** : 400 · 500 · 600 · 700
- **Import web** :
  ```html
  <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap">
  ```
- **Usage** : H1, H2, H3, chiffres forts, logo

## Body — Inter

- **Source** : [Google Fonts · Inter](https://fonts.google.com/specimen/Inter) (Rasmus Andersson)
- **Licence** : SIL Open Font License
- **Poids utilisés** : 400 · 500 · 600
- **Import web** :
  ```html
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap">
  ```
- **Usage** : paragraphes, UI, formulaires, kickers

## Mono — JetBrains Mono

- **Source** : [Google Fonts · JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- **Licence** : SIL Open Font License
- **Poids utilisés** : 400 · 500
- **Import web** :
  ```html
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap">
  ```
- **Usage** : ponctuel — stack tech, URLs dans mockups, code snippets

## Fallbacks

```css
--font-display: "General Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
--font-body:    "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
--font-mono:    "JetBrains Mono", ui-monospace, Menlo, monospace;
```

## Pourquoi ce pairing

General Sans :
- **Pas sur la liste des fonts "reflex" d'Impeccable** (pas Inter, pas Outfit, pas Space Grotesk, pas Fraunces) — différenciateur
- **Variable font**, flexible sur la hiérarchie de poids
- **Géométrique + humaniste** — fait penser à GT Flexa / ABC Diatype (références premium français) sans le coût (~700€/licence)
- Bonne lisibilité à grande taille ET en petit label

Inter :
- Excellente lisibilité à toutes les tailles
- Digits tabulaires pour les chiffres
- Métriques compatibles avec General Sans
- Noté : Inter est sur la reflex list d'Impeccable **en tant que display**. Ici on l'utilise **en body uniquement** avec General Sans en display — le couple fait le différenciateur.

## Pour les slides / documents Office

Le skill `impulsion-brand` (déjà installé) impose **Outfit** comme font PPTX/DOCX/XLSX. C'est une exception historique à la charte brand Impulsion qu'on conserve sur les documents Office (compatibilité fonts système Windows/Mac).

Sur le **web**, c'est General Sans + Inter qui priment.

## Alternatives futures (si budget)

- **Migra** (Pangram Pangram, ~200€) — serif contemporain rare, pour pousser plus loin
- **Söhne** (Klim, payant) — premium absolue pour hero éditoriaux

Pour le moment, General Sans tient parfaitement le rôle et reste gratuit.
