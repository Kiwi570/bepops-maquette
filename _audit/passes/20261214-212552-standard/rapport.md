# Rapport d’audit

Projet : `bepops-maquette` · 14/12/2026 21:39:43 · 14 min · 7 page(s) · audit standard

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261214-212552-standard` · version ?v=1
- Échecs : **2**
- À regarder : **34**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (6), intro vers l’objet (1), moment de l’accueil (1), mesures (77), balayage (6), films d’ouverture (6), films de transition (6), bords de l’écran (4), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (15), liens vers la page en cours (6), changements de hauteur (3), fluidité (6), défilement selon l’appareil (5), mouvement (6), effets du plan (6), souris immobile (1), vitesse (6), captures (1)

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p.introuvable-actions:nth-of-type(2) > a.bouton.bouton--dore:nth-of-type(1) « Retour à l'accueil » _(320×568 normal, 320×568 sansJs)_

### lien profond (1)

- **lien profond** — `/professionnels → /contact#demande` — section cachée sous l'en-tête (15 px) _(1366×768 lien profond)_

## À regarder

### « à compléter » visible (3)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `evenements.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `professionnels.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (11)

- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.parfums-grille.poppe > li.carte-parfum:nth-of-type(2) > a.carte-parfum-lien > span.badge:nth-of-type(1) « Votre préféré » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.conteneur.evenements-grille > div.evenements-visuel:nth-of-type(1) > figure.media.evenements-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.parfums-grille > li.carte-parfum:nth-of-type(2) > a.carte-parfum-lien > span.badge:nth-of-type(1) « Votre préféré » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/evenements` — section#debut > figure.media.ev-tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/evenements` — section#occasions > div.conteneur.occasions-grille > figure.media.occasions-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/nos-popcorns` — li#caramel-beurre-sale > div.fiche-visuel:nth-of-type(1) > span.badge « Votre préféré » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/notre-histoire` — section#grain > figure.media.grain-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/professionnels` — ul.lieux:nth-of-type(1) > li.lieu:nth-of-type(1) > figure.media.lieu-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/professionnels` — ul.lieux:nth-of-type(1) > li.lieu:nth-of-type(2) > figure.media.lieu-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/professionnels` — ul.lieux:nth-of-type(1) > li.lieu:nth-of-type(3) > figure.media.lieu-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### typographie française (1)

- **typographie française** — `/` — h2#appel-titre « Une demande, un événement, une envie ? » — espace insécable manquante avant ou après « ? » _(1366×768 normal)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte > p:nth-of-type(1) « La page que vous cherchez n'existe pas, ou plus. T » _(320×568 normal)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.ct-tete-grille > div.ct-carte.fond-chocolat:nth-of-type(2) > dl.ct-coord « Téléphone 06 31 71 16 30 E-mail contact@bepops.fr  » _(320×568 normal, 844×390 normal, 320×568 sansJs)_

### section sans visuel (11)

- **section sans visuel** — `/contact` — section#demande « Votre demande. Vous êtes Un particulier Une entrep » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#infos « Bon à savoir. Commandes Du lundi au vendredi. Livr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/evenements` — section#etapes « Comment ça se passe. 1 Votre demande Le formulaire » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/evenements` — section#question « Une question avant de vous lancer ? Appeler 06 31  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/nos-popcorns` — section#livraison « Aujourd'hui en main propre, bientôt partout en Fra » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/nos-popcorns` — section#suite « Un événement en vue ? Le popcorn s'invite à la fêt » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/notre-histoire` — section#debut « Tout a commencé par un popcorn qui croquait. Goûte » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/notre-histoire` — section#regles « Les règles de la maison. Chaque recette est testée » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/professionnels` — section#commander « Commander, simplement. Du lundi au vendredi Vos co » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/professionnels` — section#revendeur « Devenir revendeur. Dites-nous qui vous êtes : Be P » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/professionnels` — section#suivre « Les nouveaux parfums sortent d'abord sur Instagram » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### retour arrière : changement brusque (2)

- **retour arrière : changement brusque** — `/` — à 71 ms (différence 53 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_
- **retour arrière : changement brusque** — `/` — à 66 ms (différence 44 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/nos-popcorns` — à 64 ms (différence 45 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (15.3 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/nos-popcorns` — écran différent à la même position après rechargement (11.5 %), voir comparaisons/rechargement-nos-popcorns-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/evenements` — p.etiquette — etiquette-personnalisee : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 38 min de travail pour 85 min de budget, 18 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /evenements, /nos-popcorns.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2793 ms depuis le premier octet
- Ouverture /evenements (1366×768) : 2647 ms depuis le premier octet
- film de l'ouverture /evenements 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /nos-popcorns (1366×768) : 2639 ms depuis le premier octet
- film de l'ouverture /nos-popcorns 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2745 ms depuis le premier octet
- Ouverture /evenements (390×844) : 2664 ms depuis le premier octet
- film de l'ouverture /evenements 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /nos-popcorns (390×844) : 2651 ms depuis le premier octet
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /nos-popcorns 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran / 1920×1080 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 316 images d’intro, 17 de voile et 102 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /evenements : aucune section épinglée ou plein écran.
- Tient dans l'écran /nos-popcorns : aucune section épinglée ou plein écran.
- Tient dans l'écran /notre-histoire : aucune section épinglée ou plein écran.
- Tient dans l'écran /professionnels : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 329, tâche la plus longue 0 ms
- Fluidité /evenements 1366×768 (molette) : 0 % d'images lentes sur 226, tâche la plus longue 0 ms
- Fluidité /nos-popcorns 1366×768 (molette) : 0 % d'images lentes sur 186, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1383, tâche la plus longue 0 ms
- Fluidité /evenements 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /nos-popcorns 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /evenements 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /nos-popcorns 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /evenements 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /nos-popcorns 390×844 : 4 section(s) sur 4 bougent au défilement
- Vitesse / : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /evenements : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /nos-popcorns : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /notre-histoire : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /professionnels : 0.27 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours
```
