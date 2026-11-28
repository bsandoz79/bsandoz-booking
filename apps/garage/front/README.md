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

## Créneaux

`src/data/creneaux.ts`, sans serveur, pour la démonstration :
- **horaires** : du lundi au vendredi 8 h – 12 h et 13 h 30 – 18 h, le samedi 8 h 30 – 12 h ;
- **créneaux** : toutes les 30 minutes, réservables du lendemain à 60 jours ;
- **créneaux pris** : une partie est tirée de façon stable à partir de la date, donc le même jour montre toujours les mêmes créneaux pris.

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
