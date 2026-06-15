# Prompt — Séquence email Impulsion

> Pour générer des emails commerciaux ou newsletters fidèles au ton Impulsion.

## Prompt général

```
Écris un email pour Impulsion — studio d'innovation opérationnelle pour patrons de PME (3 à 15 personnes).

TYPE D'EMAIL : {commercial à froid / relance / newsletter / confirmation diagnostic / email post-livraison}

DESTINATAIRE :
- Nom : {prénom}
- Fonction : {rôle dans la PME}
- Contexte / relation : {comment on s'est rencontré, pourquoi on écrit}

OBJECTIF DE L'EMAIL :
{ce qu'on veut obtenir concrètement — réponse, RDV, inscription, info}

VOICE (non négociable) :
- Vouvoyer
- Phrases courtes (80-120 mots pour commercial à froid ; 200-400 pour newsletter)
- Ton chaleureux mais pro (comme Qonto, Pennylane, Shine)
- Chiffres précis si pertinent
- Nommer les outils réels si pertinent
- Pas d'emoji (sauf newsletter très casual, max 1)
- Pas d'anglicisme gratuit
- Pas de flatterie bidon ("J'espère que vous allez bien", "Je me permets de...")

STRUCTURE COMMERCIALE À FROID :
1. Objet (concret, pas vague) : "Votre flow devis — 30 min pour voir"
2. Accroche (1 phrase) : nomme un pain observé SPÉCIFIQUE ou un signal concret
3. Cadrage (2-3 phrases) : qui on est, ce qu'on fait, en quoi ça pourrait matcher
4. CTA soft (1 phrase) : "Je vous propose 30 minutes en visio, gratuit, pour regarder ce qu'on pourrait faire ensemble."
5. Signature : "Arthur — Impulsion"

EXEMPLE DE TON ATTENDU (commercial à froid) :

> Objet : Votre chaîne devis — 30 min pour voir
>
> Bonjour Julien,
>
> J'ai vu sur LinkedIn que vous avez recruté deux chargés de compte ces derniers mois. De mon expérience, c'est souvent à 8 personnes qu'une agence commence à sentir que le flow devis en Google Docs + Excel devient un goulot d'étranglement.
>
> Chez Impulsion, on construit des outils métier sur-mesure pour des patrons de PME comme vous : Airtable structuré, automatisations n8n, assistant IA sur vos données. Des sprints de 2 à 6 semaines, à partir de 3 000 € HT.
>
> Je vous propose 30 minutes en visio, gratuit, pour regarder ce qu'on pourrait faire ensemble. On vous dit aussi si on n'est pas adaptés à votre besoin.
>
> Arthur — Impulsion
> arthur@impulsion.studio

STRUCTURE NEWSLETTER :
1. Objet : lisible, concret, intrigant
2. Hook (1-2 phrases) : observation de la semaine / enseignement récent
3. Histoire courte (1 paragraphe) : un cas, une anecdote, un retour client
4. Enseignement (1 paragraphe) : ce qu'on en retient
5. Lien ressource (1 phrase) : vers article, outil, podcast
6. CTA soft : diagnostic gratuit ou commentaire
7. Signature

STRUCTURE CONFIRMATION DIAGNOSTIC :
1. Objet : "Diagnostic confirmé — [date] à [heure]"
2. Remerciement court
3. Rappel du créneau (date, heure, durée, lien visio)
4. Préparation : ce qu'on leur propose de préparer (optionnel, 2-3 bullets)
5. Rassurance : pas d'engagement, franchise sur le fit
6. Contact direct : arthur@impulsion.studio pour modifier

CONSTRAINTS ABSOLUES :
- Longueur commercial à froid : 80-120 mots max
- Longueur newsletter : 200-400 mots
- Longueur email relation existante : flexible selon contexte
- Aucune signature "Cordialement" (trop corporate) — signer "Arthur — Impulsion" ou "Arthur Maréchaux"
- Aucun "Je reste à votre disposition" (formule creuse)
- Aucun "J'espère que vous allez bien" (flatterie bidon)
- Aucun "N'hésitez pas à" (verbe qui dilue)
- Préférer "Dites-moi si ça vous parle" à "Je serais ravi d'échanger"
```

## Variantes spécifiques

### Relance après prospection sans réponse

Tenir en 3 phrases max :
```
Objet : Re: Votre chaîne devis

Bonjour Julien,

Je vous ai écrit il y a une dizaine de jours sur votre flow devis. Pas sûr que ce soit passé — le contexte, parfois. Si ça ne vous parle pas, aucun souci, je n'insisterai pas. Si ça vous parle, je reste sur 30 min en visio, gratuit, sans engagement.

Arthur — Impulsion
```

### Email post-diagnostic (lead qualifié)

Format court + document attaché (carte des gains) :
```
Objet : Suite de notre échange — carte des gains Impulsion

Bonjour Julien,

Merci pour nos 30 minutes de ce matin. Comme promis, je vous joins la carte des gains qu'on a identifiés ensemble :
- [Gain 1 chiffré]
- [Gain 2 chiffré]
- [Gain 3 chiffré]

Si vous voulez qu'on avance, le plus simple est un second point de 45 min pour cadrer une proposition concrète (budget, timeline, livrables).

Sinon, je reste à l'écoute si ça se reprécise côté de chez vous.

Arthur — Impulsion
```

### Email post-Challenge (fin de lead magnet 5 jours)

Format newsletter light :
```
Objet : Vous avez terminé le Challenge. Et maintenant ?

Bonjour Julien,

Vous avez reçu les 5 emails du Challenge. Si vous avez tenu les exercices, vous avez aujourd'hui 5 cas d'usage IA personnels installés dans votre semaine. Bravo — vous êtes en avance sur 95 % des patrons qui parlent d'IA sans jamais la tester sérieusement.

La suite logique est de regarder ce qui pourrait tourner pour votre équipe entière. Pas pour vous seul, mais pour les 6 / 10 / 15 personnes avec vous.

C'est ce qu'on fait dans un Diagnostic : 30 minutes en visio pour identifier 2 à 3 tâches à automatiser à l'échelle de votre équipe.

[Réserver un Diagnostic · 30 min]

Ou si vous voulez creuser avant, le Journal Impulsion publie des études de cas concrets chaque semaine : [lien].

À bientôt,
Arthur — Impulsion
```

## Checklist avant envoi

- [ ] Objet concret (pas "Ça peut vous intéresser")
- [ ] 1 phrase d'accroche qui nomme un fait concret (pas flatterie)
- [ ] Longueur tenue (80-120 mots commercial à froid)
- [ ] Pas d'emoji (sauf newsletter très casual)
- [ ] Pas d'anglicisme gratuit
- [ ] Pas de "cordialement"
- [ ] Signature = "Arthur — Impulsion" (ou "Arthur Maréchaux — Impulsion" si très formel)
- [ ] CTA clair et soft
- [ ] Le texte se lit à voix haute sans buter
