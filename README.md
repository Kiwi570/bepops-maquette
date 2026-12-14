# Be POP's · maquette v1

Maquette du futur site de Be POP's, popcorn gourmet artisanal à Pont-du-Château (63430).
Adresse de la maquette : https://bepops-maquette.vercel.app

Direction « Le pop » : crème beurre, chocolat, caramel et kraft, polices Bricolage Grotesque et Karla.
Sur l'accueil, le visiteur maintient le bouton « Air chaud » : les grains de maïs éclatent en popcorn et les quatre engagements de la maison s'allument.

## Pages

Accueil · Nos popcorns · Événements · Professionnels · Notre histoire · Contact · page introuvable (404).

Pages du site actuel non reprises (disponibles en v2 si besoin) : Expédition et retours, Politique de boutique, Moyens de paiement, FAQ (vide sur le site actuel), Mentions légales, Politique de cookies. Leurs informations utiles sont reprises dans Nos popcorns, Événements et Contact.

## À fournir par Be POP's (à compléter)

- Mentions légales : raison sociale, forme juridique, adresse du siège, SIRET, responsable de la publication · à compléter
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse donnée par la politique de confidentialité de Vercel, vérifiée le 14 décembre 2026)
- Politique de confidentialité (formulaires de contact, de devis et de revendeur) · à compléter
- Assurance responsabilité civile professionnelle, si elle doit figurer · à compléter
- Crédits : les images marquées « Illustration générée » ont été créées par intelligence artificielle (Grok) ; la mention reste sur le site final.

## Retiré ou remplacé faute d'information

- **Prix par taille (S, M, L, XL)** : le site actuel affiche un seul prix par fiche. La sélection ne calcule donc aucun total ; elle part en demande de commande (Nos popcorns).
- **Ingrédients et allergènes du Curry et du Bleu d'Auvergne** : absents des fiches. À la place : « La liste sera publiée à la sortie du parfum » et « Informations sur les allergènes disponibles sur demande » (Nos popcorns).
- **Ingrédients du Cheddar Paprika & Piment de Cayenne** : repris d'après la fiche du site, à confirmer mot pour mot (Nos popcorns).
- **Nature L'Original XL** : sans prix sur le site ; le même sachet est présenté comme « Caramel L'Original » à 4,00 €. À confirmer.
- **Prix professionnels** : « sur devis » (Professionnels).
- **Photos de l'atelier, de l'équipe et du vrai bar à popcorn** : aucune sur le site actuel. À fournir pour les pages Notre histoire et Événements (les images d'ambiance générées y seraient alors remplacées).
- **Nom du fondateur** : absent du site ; l'histoire est racontée sans nom.
- **Avis clients** : aucun sur le site actuel, donc aucun dans la maquette.

## Incohérences relevées sur le site actuel

- Zone de livraison : 30 km (À propos, Contact) ou 50 km pour les événements de plus de 200 € (Expédition). La maquette garde les deux, chacune à sa place.
- Livraison gratuite : « dès 35 € » (Expédition) ou « bientôt dès 45 € » (bandeau d'accueil). La maquette n'en parle pas : à trancher.
- « Soufflé à l'air chaud, sans ajout de matière grasse » : les fiches Vanille, Chocolat et Cheddar contiennent de l'huile (soja, coco) dans l'enrobage. La maquette écrit « sans matière grasse au soufflage » : à valider.
- « 100 % français » : la vanille Bourbon et le chocolat ne sont pas des produits français. La maquette écrit « Maïs sans OGM, origine France ».
- Nom de marque écrit de plusieurs façons (Be POP's, Be Pop's, Be POP'S, Bepop) : la maquette écrit « Be POP's ».
- Faute « Découvir nos créations », lien vers info@monsite.fr (adresse d'exemple), icônes Facebook, Twitter et LinkedIn qui mènent à Wix.

## À la mise en ligne définitive

À retirer : la balise `noindex` (source/gabarits/commun.mjs) et l'en-tête X-Robots-Tag (vercel.json) ; les formulaires et la sélection simulés (à brancher sur un vrai envoi) ; les mentions « à compléter » du pied de page ; la phrase « Maquette : formulaires et sélection simulés ».
À garder : la mention « Illustration générée » sur chaque image créée par IA.

## Technique

Site statique généré : `node outils/generer.mjs` écrit les pages à partir de `donnees/` (textes, parfums, tailles) et de `source/pages/`. Ne jamais modifier les pages `.html` à la main.
Images : `plan-images.json`, puis le pipeline de la bibliothèque (`produire.mjs`, `partage.mjs`). Audit : `node _audit/audit.mjs`.
