# COMPONENT-LIBRARY/ — Composants HTML Impulsion

Chaque fichier `.html` est un **composant standalone**, ouvrable directement au navigateur, branded Impulsion.

## Comment utiliser

### Voir un composant
Double-clique sur le `.html` → il s'ouvre dans ton navigateur.

### Copier dans une présentation
Chaque fichier contient en bas un bloc commentaire :
```
<!-- ═══ SNIPPET ═══ -->
[code minimal à copier-coller dans une slide]
```

C'est ce que `SlidesMaster` injecte dans `PROJECTS/[date]/index.html`.

### Ajouter un composant
```
@component-builder crée un composant "nom-du-composant" qui [description]
```

ComponentBuilder lit le catalogue (`docs/COMPONENT-LIBRARY.md`), crée le fichier ici, met à jour le catalogue.

## Structure

```
COMPONENT-LIBRARY/
├── README.md           # ce fichier
├── _base.css           # variables Impulsion + classes utilitaires partagées
│
├── brand-hero.html     # Slide d'ouverture corporate
├── agenda.html         # Table des matières numérotée
├── big-stat.html       # Chiffre clé animé
├── value-prop.html     # 3 cartes proposition de valeur
├── radar-chart.html    # Graphique radar (positionnement)
├── agent-loop.html     # Boucle agentique IA animée
├── process-flow.html   # Méthode 4 étapes
├── timeline.html       # Roadmap chronologique
├── cta-massive.html    # Clôture jaune signature
└── thank-you.html      # Contact + mantra
```

## Règles partagées

Tous les composants :
- Importent `_base.css` pour les variables et les classes communes (`.kicker`, `.btn`, `.card`, `.animate-item`)
- Utilisent les fonts **General Sans** (display) + **Inter** (body)
- Respectent le ratio chromatique **70/20/10**
- Animent avec easing `cubic-bezier(0.2, 0, 0, 1)` et respectent `prefers-reduced-motion`
- Sont responsive à 1280px / 1024px / 768px / 414px
- Contiennent un bloc `META` en haut et un bloc `SNIPPET` en bas (en commentaire)

## Catalogue complet

Voir [`../docs/COMPONENT-LIBRARY.md`](../docs/COMPONENT-LIBRARY.md) pour la liste exhaustive des composants V2 (30+ prévus, 10 livrés en V1).
