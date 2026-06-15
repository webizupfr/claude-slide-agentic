# Prompt — Proposition client Impulsion

> Générer une proposition commerciale fidèle au ton Impulsion (premium opérationnel, chiffres précis, vouvoiement, livrables concrets).

## Prompt

```
Rédige une proposition commerciale Impulsion pour le client {Nom du client}.

CONTEXTE CLIENT :
- Entreprise : {nom, secteur, taille équipe}
- Contact : {prénom, rôle}
- Pain observé en premier contact : {ce qui les a fait venir}
- Outils actuels : {Excel, Drive, WhatsApp, Notion, etc.}
- Budget indicatif : {fourchette si connue}
- Urgence / contrainte timing : {si pertinent}

PROPOSITION À CONSTRUIRE :
- Offre : {Formation 1-3 jours / Studio 2-6 semaines / mix}
- Livrables spécifiques pour ce client : {ce qu'on va fournir concrètement}
- Durée : {nombre de semaines}
- Budget : {montant HT}

VOICE (non négociable) :
- Vouvoyer
- Phrases courtes (max 25 mots)
- Chiffres précis, pas de "quelques semaines" ou "un budget raisonnable"
- Nommer les outils réels
- Pas de jargon non glosé (Qualiopi, OPCO, n8n → expliquer première occurrence)
- Pas d'emoji, pas d'anglicisme gratuit

STRUCTURE DE LA PROPOSITION :

## 1. Ce qu'on a observé
Résumé en 3-4 phrases de ce qu'on a compris de leur situation actuelle, sans flatterie. Nommer leurs outils actuels, leurs frictions, leur équipe.

## 2. Ce qu'on vous propose
Titre de la mission + 1 phrase de cadrage. Indiquer pourquoi cette approche est adaptée à leur taille et à leur budget.

## 3. Ce qu'on livre
Liste de livrables concrets (pas "missions" ou "phases" génériques). Chaque livrable avec :
- Nom du livrable
- Ce que c'est concrètement (1 phrase)
- Quand il est livré (semaine N)
- Qui s'en sert après (eux, via quel outil)

Exemples types de livrables Studio :
- Cartographie des flux actuels (diagramme Miro/Notion, semaine 1)
- Socle data structuré dans Airtable (base opérationnelle, semaine 2-3)
- 3 automatisations en production via n8n (semaine 3-4)
- Assistant IA custom sur leurs données (semaine 4)
- Formation équipe 1 journée + playbook d'usage (semaine 5)

Exemples types de livrables Formation :
- Session présentielle X jours
- Support de formation (Notion partagé)
- Playbook de prompts spécifique à leur métier
- Certification Qualiopi + convention OPCO
- Session de suivi à J+30

## 4. Timeline
Tableau semaine par semaine, livrable par semaine. Format :
| Semaine | Étape | Livrable |

## 5. Budget
Tableau synthétique avec détail HT. Mentionner explicitement :
- Ce qui est inclus
- Modalités de paiement (ex: 40% à la signature, 40% à mi-parcours, 20% à la livraison)
- Financement OPCO si Formation (mentionner éligibilité)

## 6. Ce qu'on attend de vous
Liste de ce dont on a besoin du client pour que ça tourne :
- Un référent disponible 1-2h/semaine
- Accès aux outils actuels (en lecture)
- Validation des livrables sous 48h ouvrées

## 7. Ce qui n'est PAS inclus
Transparent et cadré. Exemples :
- Abonnement outils (Notion, Airtable, n8n) — coût séparé, votre propriété
- Hébergement si app web sur-mesure — à votre charge
- Évolutions au-delà du scope initial — devis complémentaire

## 8. Prochaine étape
1 paragraphe court pour conclure. Proposer :
- Un point de 30 min pour valider la proposition
- Date de lancement possible
- Signature : Arthur Maréchaux — Impulsion

CONSTRAINTS ABSOLUES :
- Longueur : 600-1000 mots (proposition sérieuse, pas pamphlet)
- Aucune liste à puces générique — toujours nommer, chiffrer, situer
- Aucun "nous nous engageons à vous accompagner dans votre transformation"
- Aucun "partenaire de confiance", "experts à votre écoute"
- Si on mentionne l'IA : toujours ramener à la méthode "structurer avant automatiser"
- Format : markdown propre, navigable, prêt à exporter en PDF avec la charte Impulsion (via skill impulsion-brand)

EXEMPLE D'INTRODUCTION ATTENDUE :

> ## 1. Ce qu'on a observé
>
> Votre agence compte 8 personnes et gère une quarantaine de projets clients par an. Le devis est aujourd'hui rédigé à la main dans Google Docs, mis en forme dans Pages, envoyé par email et tracké dans un tableau Excel différent. Vos trois chargés de compte passent, chacun, entre 3 et 5 heures par semaine sur cette chaîne. Les relances reposent sur la mémoire de chacun.
>
> Vous cherchez à industrialiser ce flow sans passer par un CRM lourd que personne n'utilisera.

Produis maintenant la proposition complète.
```

## Checklist avant envoi

- [ ] Le nom du client est correctement orthographié partout
- [ ] Chaque livrable a un **nom concret** (pas juste "étape 1")
- [ ] Le budget est **précis** (pas "à partir de" flou)
- [ ] La timeline est **en semaines** (pas "quelques semaines")
- [ ] Aucun emoji, aucun anglicisme
- [ ] Vouvoiement systématique
- [ ] Aucune promesse hyperbolique ("vous allez transformer votre business")
- [ ] Mention explicite de ce qui n'est PAS inclus (transparence)
- [ ] Signature humaine : "Arthur Maréchaux — Impulsion"
