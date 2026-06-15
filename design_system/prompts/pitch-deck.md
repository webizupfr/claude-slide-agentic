# Prompt — Pitch deck / présentation Impulsion

> Pour générer un pitch deck ou une présentation fidèle au visuel Impulsion (skill impulsion-brand déjà installé).

## Prompt

```
Crée un pitch deck Impulsion pour {contexte de la présentation — pitch investisseur / démo client / présentation partenariat / formation équipe}.

CONTEXTE :
- Audience : {qui regarde le deck}
- Objectif : {ce qu'on veut qu'elle retienne / décide}
- Durée de présentation : {15 min / 45 min / à lire seul}
- Format : PPTX / PDF / Keynote / Google Slides

APPLIQUE LA CHARTE IMPULSION (skill impulsion-brand installé) :
- Palette : navy #1A2335 + yellow #FCD62C + surface #F4F4F4. Ratio 70/20/10.
- Font : Outfit ExtraBold + Bold en priorité (fallback Montserrat ou Inter)
- Typographie :
  - Display / Cover : Outfit ExtraBold 34-44 pt
  - H1 : Outfit ExtraBold 24-30 pt
  - H2 : Outfit Bold 16-20 pt
  - Body : Outfit Bold/Regular 10.5-13 pt
  - Caption : 8.5-10 pt
- Layout :
  - Covers et intercalaires : fond navy avec chiffre ou mot-clé jaune géant
  - Slides contenu : fond blanc / surface, H1 navy, kicker jaune, body noir
  - Un seul accent jaune fort par slide
- Zéro gradient, zéro glow, zéro glassmorphism

STRUCTURE DU DECK (adaptable selon contexte) :

1. Cover
   - Fond navy
   - Titre manifeste en Outfit ExtraBold blanc
   - Mot-clé ou chiffre fort en jaune
   - Logo Impulsion en bas à gauche ou droite

2. Problème / Situation
   - Fond blanc
   - H1 en navy : affirmation forte, 1 ligne
   - Body : 2-3 bullets concrets, chiffrés si possible

3. Ennemi / Contrainte
   - Citation de "l'ennemi nommé" en gros entre guillemets
   - Explication courte en dessous

4. Notre conviction / Thèse
   - Kicker jaune "Notre conviction"
   - H2 signature : "L'IA n'est pas magique. C'est de l'ingénierie."
   - Mantra en grand : "On structure avant d'automatiser."

5. Méthode
   - 4 étapes alignées : Cadrer · Concevoir · Déployer · Ancrer
   - Pour chaque étape : 1 livrable concret + durée

6. Offres
   - Tableau ou 2-3 cartes : Formation (à partir de 1 500 €) / Studio (à partir de 3 000 €) / Diagnostic (gratuit)
   - Specs précises : durée, format, taille équipe, certification

7. Cas flagship
   - Atelier Khaï — 14 onglets Excel → 1 outil web
   - Avant / après chiffré
   - Capture d'écran stylisée si disponible

8. Stats et social proof
   - 350+ formés · 40+ outils en production · 0 abonnement SaaS
   - Logos clients : Atelier Khaï, CapiFrance, Enactus, Croix-Rouge, etc.

9. CTA / prochaine étape
   - Fond jaune vif (seule exception où le jaune domine)
   - "Diagnostic gratuit · 30 min" en navy géant
   - arthur@impulsion.studio

VOICE (non négociable) :
- Vouvoyer
- Chiffres précis
- Phrases courtes — 1 idée par slide maximum
- Nommer outils réels
- Pas d'emoji
- Pas d'anglicisme gratuit
- Pas d'hyperbole

RÈGLES TYPOGRAPHIQUES SLIDE :
- 3 à 5 lignes max par slide (sauf slide étude de cas)
- Grand écart de taille entre titre et body
- Majuscules réservées aux intercalaires et cadrages fermes
- Italique uniquement pour accroche ou devise ponctuelle

CONSTRAINTS ABSOLUES :
- Jamais de jaune en fond de slide contenu (seulement cover, intercalaire, CTA final)
- Toujours 1 seul message principal par slide
- Signature systématique pied de page slides contenu : "Impulsion · On structure avant d'automatiser."

Produis le deck maintenant.
```

## Types de deck courants

### Pitch investisseur (si pertinent plus tard)
- 12-15 slides max
- Focus : problème → solution → marché → traction → équipe → ask
- Chiffres obligatoires sur marché et traction

### Démo client / vente
- 8-10 slides
- Focus : problème spécifique du client → méthode → cas comparable → offre chiffrée
- Terminer par "prochaine étape" concrète

### Présentation partenariat (ex: école, OPCO, réseau)
- 10-12 slides
- Focus : qui on est → ce qu'on fait → pourquoi ensemble → modalités
- Bien nommer ce qu'on attend du partenaire

### Formation interne / kick-off projet
- 6-8 slides
- Focus : objectif → méthode → livrables → timeline → règles de travail
- Terminer par "questions ?" avec contact

## Checklist avant partage

- [ ] Skill impulsion-brand a été invoqué (palette, typo, ratio respectés)
- [ ] Aucun emoji sur les slides
- [ ] Aucun anglicisme gratuit
- [ ] Chaque slide a 1 seul message principal
- [ ] Les slides contenu n'ont pas de jaune en fond
- [ ] Cover et CTA final utilisent le jaune comme accent massif
- [ ] Le fichier est exportable PDF (vérifier mise en page)
- [ ] Signature cohérente en pied de page
