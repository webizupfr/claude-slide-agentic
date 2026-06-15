# PATTERNS — Bibliothèque de variations par composant

> **Mémoire de ce qui marche et de ce qui rate, par composant.**
> SlidesMaster lit ce fichier avant de choisir une variation d'un composant.
> `@design-reviewer` y ajoute des entrées quand il détecte un anti-pattern.
>
> Convention : `✅ GAGNE` pour les variations validées, `❌ RATE` pour les anti-patterns.

---

## brand-hero

### ✅ Variations gagnantes
- **Stats strip 3 colonnes** sous le titre (ex : « 3 modules · 4h · 1 plan d'action »). Ancre concret, donne le rythme.
- **Titre split avec accent jaune sur la deuxième ligne** (ex : « L'IA au service de la / **création d'entreprise** »).

### ❌ À éviter
- Hero sans stats ni preuve concrète → trop abstrait, manque le « so what ».
- Lead trop long (> 30 mots) → tue le rythme. Max 2 phrases courtes.

---

## agenda

### ✅ Variations gagnantes
- **Numéros 00, 01, 02 en mono** + filet jaune sur l'item actif.
- **Meta à droite** (durée) pour donner le timing : aide à la décision « est-ce que ce chapitre m'intéresse ? ».

### ❌ À éviter
- Plus de 7 items → la liste devient illisible. Sub-section dans des slides séparées si besoin.

---

## section-divider (module-divider)

### ✅ Variations gagnantes
- **Grand numéro 01/02/03 en jaune** (clamp(120px, 18vw, 240px)) + titre display + 3 tags meta.
- Fond `navy-900` avec grille de points masquée radial → respire visuellement.

### ❌ À éviter
- Section divider sans le numéro → pas distinguable d'une slide texte normale.

---

## big-quote / quote_big

### ✅ Variations gagnantes
- **Slide pleine yellow** pour les manifestes pédagogiques (« On utilise mieux ce qu'on comprend »).
- **Slide pleine navy** pour les métaphores narratives (« Le perroquet sous stéroïdes »).
- Max 18 mots dans la citation.

### ❌ À éviter
- Souligner un mot avec un filet calculé en CSS (`border-bottom` positionné manuellement) → fragile, casse au resize. Préférer bold ou couleur d'accent.

---

## comparison-table

### ✅ Variations gagnantes
- **Header navy** avec texte uppercase + alternance de lignes (row pair = surface-100).
- Première colonne en `font-display` bold navy, autres colonnes en body.
- **Callout jaune en bas** pour la « morale » du tableau.

### ❌ À éviter
- Plus de 4 colonnes → écrasement sur 1920×1080. Splitter en 2 tableaux ou 2 slides.
- Plus de 10 lignes → tableau trop dense, on ne lit plus.

---

## process-flow

### ✅ Variations gagnantes
- 3 à 5 étapes max horizontales avec **flèche `→` jaune** entre chaque.
- **Numéro grand jaune** (clamp(36px, 4.4vw, 56px)) en haut de chaque étape.
- **Callout jaune en bas** pour la conséquence pratique.

### ❌ À éviter
- 6+ étapes → ne tient pas en horizontal. Splitter ou utiliser timeline verticale.
- Lettres comme numéros (C, R, I, S, P pour CRISP) → OK mais pas tout le temps, garde la cohérence.

---

## bento-grid

### ✅ Variations gagnantes
- 3, 4 ou 6 cartes (jamais 5 ni 7 → asymétrique).
- **Cartes courtes** : num + title + body 14px max.
- **Une carte featured** en navy parmi les autres pour briser la monotonie.

### ❌ À éviter
- Cartes avec body > 80 caractères → ça déborde, le bento perd son rythme.

---

## value-prop

### ✅ Variations gagnantes
- 3 cartes avec icône SVG (stroke 2) dans carré yellow + h3 + body + bullets.
- **1 carte featured navy** pour mettre en avant l'offre principale.

### ❌ À éviter
- Plus de 4 cartes → préférer bento-grid pour ce volume.
- Hover translate-y → SaaS template, exclure.

---

## triangle (3 piliers)

### ✅ Variations gagnantes
- **Pilier 01 / 02 / 03** en mono uppercase au-dessus du grand numéro.
- Le 3e pilier en navy featured pour le mettre en avant.

### ❌ À éviter
- Triangle avec des couleurs différentes par pilier → casse la grammaire visuelle Impulsion.

---

## prompt-block / code_block

### ✅ Variations gagnantes
- Fond `navy-950` + **filet jaune 3px à gauche** + texte mono.
- Tags inline en jaune pour les mots-clés du prompt (`Tu es`, `Force-toi`, `Règles`).
- Commentaires en italique gris (`# explication`).

### ❌ À éviter
- Plus de 25 lignes → le prompt déborde, illisible. Splitter en 2 slides.
- Coller un prompt sans contextualiser → l'audience décroche.

---

## exercise

### ✅ Variations gagnantes
- **Layout 2 colonnes** : steps numérotés à gauche, timer card navy à droite.
- **Timer card** avec gros chiffre jaune + label sous.
- Steps : 4-6 max, chacun = action concrète au passé composé (« Identifiez… », « Notez… »).

### ❌ À éviter
- Plus de 8 steps → l'exercice paraît trop lourd, les participants décrochent.

---

## fiche-engagement / fiche_form

### ✅ Variations gagnantes
- 7 lignes max, format « Je vais faire X d'ici le ___ ».
- Pointillés en bas de ligne pour rappeler « à remplir ».

### ❌ À éviter
- Plus de 10 lignes → l'engagement devient irréalisable. Garder 5-7.

---

## cta-massive / cta_closing

### ✅ Variations gagnantes
- **Slide pleine yellow** avec H2 en navy centré + lead + 3 rappels en bullets.
- Pour atelier : pas de CTA commercial, plutôt une phrase manifeste de clôture.

### ❌ À éviter
- Mettre le CTA « Diagnostic gratuit · 30 min » sur une présentation de FORMATION → hors-sujet, l'audience n'achète rien à ce moment.

---

## bar_chart (v2.1)

### ✅ Variations gagnantes
- **Barres horizontales** (pas verticales) → labels lisibles à gauche, valeurs à droite.
- **Une barre featured jaune** au milieu pour pointer la donnée clé.
- **Unité courte** (« % », « min », « €ᴋ ») juste après la valeur.

### ❌ À éviter
- Plus de 8 barres → préférer un comparison_table ou splitter en 2 slides.
- Labels > 28 caractères → wrappent sur 2 lignes et cassent le rythme.
- Pas d'unité → l'audience doit deviner ce que représente le nombre.

---

## timeline (v2.1)

### ✅ Variations gagnantes
- **Jalons `done: true`** pour ceux déjà accomplis (puce jaune pleine vs creuse).
- **Dates courtes** en mono uppercase (« MAI », « S12 », « 2026-Q2 »).
- **3-5 jalons** : assez pour raconter, pas assez pour saturer.

### ❌ À éviter
- Plus de 6 jalons → la ligne devient une todo-list illisible.
- Body > 100 caractères par jalon → l'œil saute.
- Mélanger granularités (« 2025 », « Mai 2026 », « Demain ») → casse la lecture.

---

## agent_loop (v2.1)

### ✅ Variations gagnantes
- **4 verbes courts** pour les nodes (« Observer », « Analyser », « Décider », « Agir »).
- **Une node featured** par cycle pour mettre en avant l'étape clé.
- **center_label** discret (« Cycle », « Boucle », « x100/jour »).

### ❌ À éviter
- Titres node > 12 caractères → tronqués dans le cercle.
- Plus de 4 nodes → impossible avec le layout (limite hard).
- Utiliser pour autre chose qu'un cycle (linéaire = process_flow).

---

## device_mockup (v2.1)

### ✅ Variations gagnantes
- **macbook** par défaut (pitch B2B). **iphone** pour app mobile uniquement.
- **screenshot réel** > placeholder texte. Si pas de screen → text-only `screen_title` + `screen_body` court.
- **3 features max** à droite, formulées en bénéfice (« Pipeline auto » pas « Algo de tri »).

### ❌ À éviter
- Mockup sans légende dans l'écran → l'audience se demande ce qu'elle regarde.
- Plus de 4 features → on ne lit plus, on scanne.
- Mockup d'une page abstraite (« coming soon ») → contre-productif, mieux vaut texte seul.

---

## Comment enrichir ce fichier

1. Quand vous découvrez une variation qui marche → l'ajouter dans `✅` du composant concerné, avec une mini explication du « pourquoi ça marche ».
2. Quand `@design-reviewer` flag un anti-pattern → l'ajouter dans `❌` avec date et contexte.
3. Quand un composant a > 5 entrées dans une section → envisager de splitter en `[composant].good.md` et `[composant].anti.md` dans `COMPONENT-LIBRARY/examples/`.

Format date : ne pas mettre la date pour les patterns intemporels (règles design). Mettre la date `[YYYY-MM-DD]` quand c'est un apprentissage issu d'un projet spécifique.
