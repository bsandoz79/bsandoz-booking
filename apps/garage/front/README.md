# Site fictif de garage (démonstration)

Site d'un garage automobile haut de gamme **fictif**, « Maison Sandoz » (Amiens), avec prise de rendez-vous en ligne et demande de devis, pour montrer ce que Baptiste Sandoz peut réaliser pour un garagiste. Baptiste Sandoz n'est pas garagiste : le site le dit dans le bandeau du haut, le pied de page, les mentions légales et le titre de la page.

- **Arrivée** : une seule photo plein écran (voiture dans un garage sombre), le texte au premier plan, en Bodoni ; léger recul de la photo et texte qui monte à l'ouverture.
- **Prestations** façon carte de restaurant : catégories (entretien, diagnostic, contrôle technique), une ligne par prestation (durée, prix de départ, « Réserver »), photo qui change avec la ligne survolée. « Réserver » coche la prestation dans le module de rendez-vous.
- **Prise de rendez-vous** en quatre étapes repliables (blocs `StepCard`, `OptionCard`, `Calendar`, `SlotPicker`, `PriceSummary` de `@bsandoz/ui`) :
  1. les prestations ;
  2. le véhicule (marque, modèle, immatriculation contrôlée, kilométrage), avec en option le véhicule de courtoisie et le voiturier ;
  3. la date et l'heure : seuls les créneaux assez longs pour la durée totale sont proposés ;
  4. les coordonnées.

  Le récapitulatif et le total restent à côté. À la fin, une confirmation indique que rien n'a été envoyé.
- **Contrôle technique** : il est fait par un centre agréé, indépendant des garages (le site le dit). Le garage propose le pré-contrôle et le passage au centre.
- **L'atelier** (garantie constructeur préservée hors réseau, règlement européen n° 461/2010), **devis** (véhicule, besoin, photos, coordonnées), questions fréquentes, horaires.
- Tarifs, durées, adresse, téléphone et e-mail **fictifs**, signalés comme tels. Jamais indexé : balise `robots`, en-tête `X-Robots-Tag`, `robots.txt`. Aucun cookie.

## Espace pro (démonstration en mémoire)

`/pro` (lien « Espace pro » dans le menu et le pied de page) : connexion sans vrai mot de passe (identifiants déjà remplis), puis :
- **tableau de bord** : rendez-vous du jour, de la semaine, montant prévu, devis à chiffrer ; les rendez-vous pris sur le site pendant la visite sont mis en avant ;
- **planning** jour / semaine / mois (bloc `PlanningView`), couleur selon le type de prestation, jours fermés hachurés ;
- **fiche d'un rendez-vous** (bloc `Dialog`) : client, véhicule, travaux, total, note interne, « Véhicule arrivé », « Travaux terminés », « Annuler » ;
- **rendez-vous** : liste triable (bloc `DataTable`), à venir, passés, annulés ;
- **devis** : chiffrer (montant et message) ou refuser ;
- **prestations** : prix, durée et « Sur le site » (bloc `Toggle`), appliqués tout de suite au site public ;
- **fermetures** : un jour touché dans le calendrier est fermé, le site n'y propose plus de créneau.

Tout vit en mémoire (`src/etat/Demo.tsx`, `useReducer`) et le site passe d'une page à l'autre sans recharger (`naviguer`). Un rendez-vous pris sur le site apparaît donc dans l'espace pro, et un tarif changé dans l'espace pro change sur le site. Un rechargement de la page remet tout à zéro, et le site le dit (bandeau doré). Les rendez-vous et devis de départ sont fictifs, générés à partir de la date du jour (`src/data/demo.ts`).

## Créneaux

`src/data/creneaux.ts`, sans serveur, pour la démonstration :
- **horaires** : du lundi au vendredi 8 h – 12 h et 13 h 30 – 18 h, le samedi 8 h 30 – 12 h ;
- **créneaux** : toutes les 30 minutes, réservables du lendemain à 60 jours ;
- **créneaux pris** : un créneau est pris quand les deux ponts de l'atelier sont occupés par des rendez-vous (`CAPACITE_ATELIER`), ou quand le jour est fermé.

## Photos

Wikimedia Commons (CC0, CC BY 2.0, CC BY-SA 4.0), en WebP dans `src/assets/photos`, auteurs et licences dans `src/data/credits.ts` et les mentions légales.

Contenu : `src/data/garage.ts` (textes, prestations, options), `src/data/creneaux.ts`, `src/data/photos.ts`, `src/data/legal.ts`.

## Commandes
```
npm install
npm run lint
npm run test
npm run build
```

## Mise en ligne (o2switch)
1. cPanel → Domaines : créer le sous-domaine `garage.demo.bsandoz.fr`, activer le HTTPS (AutoSSL / Let's Encrypt).
2. GitHub → Settings → Environments → `demo` : ajouter le secret `FTP_SERVER_DIR_GARAGE_FRONT` (`garage.demo.bsandoz.fr/`).
3. Le site part ensuite à chaque push sur `main` (job `garage-front` de `.github/workflows/deploy.yml`), ou à la demande (cible `garage`).
