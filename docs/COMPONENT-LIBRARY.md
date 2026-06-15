# 🧩 COMPONENT-LIBRARY.md  
**Version 2 – Level 3 (Brand + Animations)**  
*Dernière mise à jour : 22 mai 2026*

Ce fichier est le **catalogue officiel** de tous les composants disponibles dans ton Slides Agentique.  
Chaque composant sera ensuite transformé en fichier `.html` dans le dossier `/COMPONENT-LIBRARY/`.

L’agent **SlidesMaster** et le sous-agent **ComponentBuilder** se réfèrent à ce catalogue pour choisir et injecter les bons composants.

---

## 🎯 Comment utiliser cette librairie

- Chaque ligne du tableau ci-dessous correspondra à un fichier `nom-du-composant.html`
- Chaque HTML contient :
  - Une **démo standalone** (tu peux l’ouvrir directement)
  - Un **snippet prêt à copier** pour l’insérer dans un slide
- Tu peux demander à SlidesMaster :  
  `"Utilise radar-chart + agent-loop + big-stat sur la slide 7"`  
  ou  
  `"Crée un nouveau composant funnel-conversion"`

---

## 🧩 Composants disponibles V2

### Hero & Ouverture
| Composant            | Description                                                                 | Usage typique                  |
|----------------------|-----------------------------------------------------------------------------|--------------------------------|
| `hero`               | Slide titre principal avec animation d’entrée + subtle particles           | Diapo d’ouverture              |
| `brand-hero`         | Hero ultra-brandé avec logo pulsant + gradient animé                       | Présentations corporate        |
| `hero-video-bg`      | Hero avec fond vidéo/gradient animé ou image parallax                      | Lancement produit / keynote    |

### Structure & Navigation
| Composant            | Description                                                                 | Usage typique                  |
|----------------------|-----------------------------------------------------------------------------|--------------------------------|
| `agenda`             | Table des matières interactive avec progression visuelle                   | Structure de la présentation   |
| `section-divider`    | Séparateur de sections élégant et animé                                    | Transition entre parties       |
| `bento-grid`         | Layout Bento moderne avec hover animations                                 | Présentation de plusieurs idées|

### Layouts de Contenu
| Composant            | Description                                                                 | Usage typique                  |
|----------------------|-----------------------------------------------------------------------------|--------------------------------|
| `content`            | Slide texte + bullets enrichis                                              | Contenu classique              |
| `split`              | Layout 2 colonnes (texte/image, image/texte, etc.)                         | Comparaisons / explications    |
| `three-column`       | Layout 3 colonnes équilibré                                                | Avantages, fonctionnalités     |

### Éléments Impactants
| Composant            | Description                                                                 | Usage typique                  |
|----------------------|-----------------------------------------------------------------------------|--------------------------------|
| `quote`              | Citation mise en valeur avec animation d’entrée                             | Témoignages / insights        |
| `big-stat`           | Chiffre clé avec compteur animé + contexte                                 | Résultats / KPIs               |
| `value-prop`         | Cartes de proposition de valeur (3 ou 4)                                   | Offre / bénéfices              |
| `comparison`         | Tableau comparatif avant/après animé                                       | Concurrence / transformation   |

### Visualisations de Données
| Composant              | Description                                                                 | Usage typique                  |
|------------------------|-----------------------------------------------------------------------------|--------------------------------|
| `radar-chart`          | Graphique radar animé (parfait pour benchmarks)                            | Positionnement / audit         |
| `bar-chart-animated`   | Barres verticales/horizontales avec animation de croissance                | Données chiffrées              |
| `donut-chart`          | Graphique en anneau avec animation de remplissage                          | Répartition / parts de marché  |
| `line-trend`           | Courbe de tendance hebdomadaire/mensuelle animée                           | Évolution dans le temps        |
| `heatmap`              | Carte de chaleur interactive                                               | Analyse avancée                |

### Processus & Temps
| Composant       | Description                                                                 | Usage typique                  |
|-----------------|-----------------------------------------------------------------------------|--------------------------------|
| `timeline`      | Timeline chronologique verticale ou horizontale                             | Roadmap / historique           |
| `process-flow`  | Flux de processus avec flèches animées                                     | Méthodologie / workflow        |
| `agent-loop`    | Boucle agentique complète (très puissant pour nos contenus)               | Démonstration IA / agentic     |
| `roadmap`       | Roadmap visuelle avec milestones animés                                    | Plan stratégique               |
| `spectrum`      | Spectre / étapes progressives                                              | Niveaux / maturité            |

### Animations & Effets Visuels
| Composant              | Description                                                                 | Usage typique                  |
|------------------------|-----------------------------------------------------------------------------|--------------------------------|
| `token-stream`         | Flux de tokens / effet typing IA                                           | Démo d’IA en temps réel        |
| `orbiting-particles`   | Particules en orbite autour d’un élément central                           | Effet premium / hero           |
| `device-mockup`        | Mockup iPhone / MacBook / écran avec animation subtile                     | Démo produit                   |
| `card-flip`            | Cartes qui se retournent au clic ou au scroll                              | Interactive / quiz             |

### Clôture
| Composant      | Description                                                                 | Usage typique                  |
|----------------|-----------------------------------------------------------------------------|--------------------------------|
| `cta`          | Slide de clôture puissante avec bouton et animation                        | Appel à l’action               |
| `thank-you`    | Slide de remerciement avec infos de contact                                | Fin de présentation            |

---

## 🚀 Prochaines étapes recommandées

1. **Générer les fichiers HTML** → je peux te créer tous les `.html` un par un ou par lots.
2. **Ajouter des composants custom** → dis-moi simplement le nom et la description.
3. **Mettre à jour le SKILL-SLIDES-MASTER** → pour qu’il connaisse parfaitement cette V2.

**Tu veux que je passe directement à l’étape 1 ?**  
Réponds simplement :

- `Génère tous les HTML` → je te sors tous les fichiers un par un  
- `Génère seulement les 10 plus importants`  
- `Ajoute X nouveau composant avant`

Prêt quand tu veux 🔥