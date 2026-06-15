# scripts/

Outils CLI au niveau racine du repo. À lancer depuis la racine.

## `sync-tokens.mjs`

Source canonique du design system : [`design_system/tokens.json`](../design_system/tokens.json).
Cible : régénérer les fichiers CSS qui dépendent des tokens.

```bash
npm run sync-tokens
```

Génère / met à jour (uniquement si diff) :
- `design_system/colors_and_type.css` — variables OKLCH + types sémantiques
- `COMPONENT-LIBRARY/_base.css` — variables hex + reset + utilitaires partagés
- `design_system/DESIGN-TOKENS.generated.md` — récap lisible humain

### Workflow standard

1. Modifier `design_system/tokens.json` (ajouter une couleur, changer un weight…)
2. `npm run sync-tokens`
3. Commiter le tokens.json **et** les fichiers générés dans le même commit

### Vérification CI / pre-commit

```bash
npm run check-tokens
```

Régénère et `git diff --exit-code` — fail si les fichiers générés ne sont pas à jour.

## Règle d'or

**Ne jamais éditer à la main les fichiers générés.** Ils contiennent un bandeau
`/* GÉNÉRÉ AUTOMATIQUEMENT — NE PAS ÉDITER À LA MAIN. */`. Toute modification
sera perdue au prochain `sync-tokens`.

Pour modifier le design system : passer par `tokens.json`.
