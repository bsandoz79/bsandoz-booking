# Site fictif de couvreur (démonstration)

Site vitrine d'une entreprise de couverture **fictive**, « Sandoz Couverture » (Abbeville, baie de Somme), pour montrer ce que Baptiste Sandoz peut réaliser pour un artisan. Baptiste Sandoz n'est pas couvreur : le site le dit dans le bandeau du haut, le pied de page, les mentions légales et le titre de la page.

- **Haut de page animé** (joué une fois à l'arrivée, environ 6 s) : toit couvert de mousse, la mousse de traitement descend sur les tuiles, un jet d'eau rince de gauche à droite et découvre le toit propre, puis le titre et les boutons arrivent. Bouton « Revoir le nettoyage ». Avec « moins d'animations » : directement l'état final. Réglages (moments, durée, titres) dans `src/data/entreprise.ts` (`hero`).
- Peu de texte, une mise en page différente par section : engagements en pictogrammes, services en **mosaïque de photos**, **avant / après** en grand avec un onglet par exemple (bloc `Comparateur` de `@bsandoz/ui`, onglets `components/Onglets`), maison neuve / ancienne en onglets, déroulé en **frise** sur photo, garanties en **grands chiffres** qui défilent (`components/Compteur`), zone d'intervention, avis (`[à compléter]`, aucun avis inventé), questions fréquentes. Les blocs apparaissent au défilement (`components/Apparition`) ; tout est coupé si l'on préfère moins d'animations.
- **Formulaire de devis en trois étapes** (fictif) avec barre de progression : projet (travaux, urgence), toit (bâtiment, couverture, surface, photos), coordonnées (rappel, message, consentement). « Continuer » contrôle l'étape en cours (erreurs sous les champs, focus sur le premier), « Retour » garde les choix ; à l'envoi, un récapitulatif dit que rien n'a été envoyé.
- Barre « Appeler / Devis gratuit » fixée en bas de l'écran sur téléphone.
- Pages `/mentions-legales` (avec crédits photos) et `/confidentialite`.
- Coordonnées fictives : téléphone dans une tranche réservée à la fiction par l'Arcep, e-mail en `example.com`, adresse marquée « fictive ». Jamais indexé : balise `robots`, en-tête `X-Robots-Tag` et `robots.txt`. Aucun cookie, aucune ressource externe.

## Photos

Photos de Wikimedia Commons (licences libres), en WebP dans `src/assets/photos`, auteurs et licences dans `src/data/credits.ts`. Les images **« avant »** sont des montages : mousse, lichens et coulures ajoutés en code sur la photo d'origine (texture tirée d'une vraie photo de mousse, déposée surtout dans les joints), uniquement sur le toit grâce à un contour tracé à la main. La couche de mousse de traitement est fabriquée en code. Le site le précise sous les avant / après et dans les mentions légales.

Contenu : `src/data/entreprise.ts` (textes), `src/data/devis.ts` (formulaire), `src/data/photos.ts` (images), `src/data/legal.ts` (pages légales).

## Commandes
```
npm install
npm run lint
npm run test
npm run build
```

## Mise en ligne (o2switch)
1. cPanel → Domaines : créer le sous-domaine `couvreur.demo.bsandoz.fr` ; noter son dossier. Activer le HTTPS (AutoSSL / Let's Encrypt).
2. GitHub → Settings → Environments → `demo` : ajouter le secret `FTP_SERVER_DIR_COUVREUR_FRONT` (dossier du sous-domaine, vu depuis le compte FTP, avec `/` final).
3. Le site part ensuite à chaque push sur `main` (job `couvreur-front` de `.github/workflows/deploy.yml`), ou à la demande (cible `couvreur`). Sans le secret, l'envoi est ignoré avec un avertissement.
