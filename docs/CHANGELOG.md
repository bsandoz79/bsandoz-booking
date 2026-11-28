# Journal des modifications

## [Non publié]
### Déplacé (site fictif de garage)
- Le site fictif de garage (`apps/garage/front`) vit maintenant dans son propre dépôt, `bsandoz79/garage-demo`, avec une copie des blocs du kit qu'il utilise et son propre envoi FTPS. Il est retiré d'ici avec ses jobs de CI et de déploiement. La version déplacée est corrigée pour le téléphone : plus de débordement, onglets de l'espace pro sur deux lignes, planning en vue « Jour », fiche en une colonne.
### Ajouté (site fictif de garage)
- **Espace pro** de démonstration (`/pro`), qui fonctionne en mémoire : rien n'est enregistré, un rechargement de la page remet tout à zéro, et le site le signale. Il contient :
  - un tableau de bord ;
  - un planning jour / semaine / mois ;
  - la fiche d'un rendez-vous, pour changer son statut ou ajouter une note ;
  - la liste triable des rendez-vous ;
  - le chiffrage des devis ;
  - les tarifs, les durées et la visibilité de chaque prestation ;
  - les jours de fermeture.
- **Site et espace pro partagent le même état**, sans rechargement d'une page à l'autre :
  - un rendez-vous pris sur le site apparaît dans le planning ;
  - un tarif changé dans l'espace pro change sur le site ;
  - un jour fermé ne propose plus de créneau.
- Les créneaux tiennent compte des rendez-vous réels : deux ponts, donc au plus deux voitures en même temps. 20 tests.
### Ajouté (site fictif de garage)
- `apps/garage/front` : garage automobile haut de gamme fictif, « Maison Sandoz » (Amiens).
  - **Accueil** : une photo plein écran, le texte au premier plan.
  - **Prestations** : présentées comme une carte de restaurant (entretien, diagnostic, contrôle technique), avec une photo qui change selon la prestation survolée.
  - **Prise de rendez-vous** en quatre étapes : prestations, véhicule, date et heure, coordonnées. Les blocs `StepCard`, `OptionCard`, `Calendar`, `SlotPicker` et `PriceSummary` viennent du kit. Seuls les créneaux assez longs pour la durée totale sont proposés ; véhicule de courtoisie et voiturier en option.
  - **Devis**, atelier, questions fréquentes, horaires.
  - **Contrôle technique** : le site indique qu'il est réalisé par un centre agréé.
  - **Données fictives** : tarifs, durées et coordonnées sont fictifs et signalés comme tels.
- 13 tests. CI (job `garage-front`) et envoi automatique dès que le secret `FTP_SERVER_DIR_GARAGE_FRONT` existe.
### Modifié (site fictif de couvreur)
- Moins de texte, plus d'images et de mouvement, une mise en page différente par section : engagements en pictogrammes, services en mosaïque de photos, avant / après en grand avec un onglet par exemple, neuf ou ancien en onglets (photo et étapes en pastilles), déroulé en frise sur une photo (la ligne se trace à l'apparition), garanties en grands chiffres qui défilent (10, 2 et 1 an), apparitions au défilement (`Apparition`), formulaire de devis en trois étapes avec barre de progression, « Continuer » et « Retour ». Tout est coupé si l'on préfère moins d'animations ; 12 tests.
### Corrigé (site fictif de couvreur)
- Haut de page : le toit « propre » de la fin de l'animation gardait des touffes de mousse et des lichens (photo d'origine d'un vieux toit). Nouvelle photo de toit réellement propre (« Tiled roof Germany », domaine public), version « avant » refaite à partir d'elle (mousse dans les joints, crasse, lichens discrets) ; crédits mis à jour.
### Ajouté (site fictif de couvreur)
- `apps/couvreur/front` : site d'une entreprise de couverture fictive, « Sandoz Couverture » (Abbeville, baie de Somme). Haut de page animé comme Perfect Clean : toit couvert de mousse, mousse de traitement, rinçage au jet d'eau, toit propre, puis le titre (« Revoir le nettoyage », état final direct si « moins d'animations »).
- Engagements, six services, avant / après à curseur (maison ancienne en tuiles, toit d'ardoises), maison neuve / maison ancienne, déroulé d'un chantier, garanties (décennale, biennale, parfait achèvement), TVA réduite et aides, zone d'intervention, avis `[à compléter]`, questions fréquentes, barre « Appeler / Devis gratuit » sur téléphone.
- Formulaire de devis fictif : travaux, urgence, bâtiment, couverture, surface, photos, coordonnées, rappel, consentement ; erreurs par champ, récapitulatif qui dit que rien n'est envoyé.
- Photos Wikimedia Commons créditées dans les mentions légales ; images « avant » fabriquées en code (mousse ajoutée sur le toit seulement) et signalées comme retouchées ; 9 tests. CI (job `couvreur-front`) et envoi automatique dès que le secret `FTP_SERVER_DIR_COUVREUR_FRONT` existe.
### Ajouté (kit `@bsandoz/ui`)
- Bloc `Comparateur` : avant / après de deux images au même cadrage, séparateur à faire glisser (souris, doigt, clavier : vrai curseur `input type="range"`), libellés par les props ; 2 tests.
### Modifié (site fictif d'avocat)
- Cabinet de droit pénal clairement identifié : « avocat pénaliste », barreau d'Abbeville (fictif), droit pénal et droit routier ; vocabulaire juridique (garde à vue, comparution immédiate, CRPC, partie civile, CIVI, juge de l'application des peines…).
- Nouvelles sections : encadré garde à vue, serment de l'avocat et « activité dominante » (le titre de spécialiste exige un certificat du CNB), quatre domaines (défense pénale, victimes, droit routier, exécution des peines), étapes d'une procédure pénale, juridictions de la Somme, honoraires (convention obligatoire, aide juridictionnelle, protection juridique) ; menu à six entrées.
- Photos du palais de justice d'Abbeville, du palais de justice et de la cour d'appel d'Amiens et de la collégiale Saint-Vulfran (Wikimedia Commons, CC BY-SA 4.0), en WebP 800 / 1600 px, crédits dans les mentions légales ; la balance dessinée est retirée ; 8 tests.
### Modifié (onglet « Coûts » de Croc's)
- Agence web : « à partir de 6 000 € » au lieu de « 6 000 à 45 000 € » (le haut de la fourchette concerne de gros projets et faisait peur).
### Ajouté (onglet « Coûts » de Croc's)
- « Si vous l'aviez fait faire ailleurs » : tableau agence web (6 000 à 45 000 €, médiane 18 000 €, La Fabrique du Net, 2026), indépendant (800 à 4 000 €, Plateya, 2026) et « avec moi » (1 189 €, payé ce que le patron veut) ; remplace les deux phrases sous « Pourquoi ce prix ».
### Modifié (espace du patron de Croc's)
- Lien de la fiche Google de bsandoz renseigné : la demande d'avis s'affiche maintenant dans l'espace pro.
### Ajouté (onglet « Coûts » de Croc's)
- « Ce que vaut votre site » : 1 189 € d'après les tarifs publics de bsandoz.fr (formule Fonctionnel 989 €, galerie et avis compris, + appli sur le téléphone 200 €), en tableau ; « Pourquoi ce prix » : ce que contient le site, et les prix du marché avec leur source (Plateya, La Fabrique du Net, 2026) ; rappel que le patron paie ce qu'il veut.
### Ajouté (espace du patron de Croc's)
- Demande d'avis Google pour Baptiste Sandoz, en haut de l'espace pro : « Laisser un avis » ouvre sa fiche Google (nouvel onglet) ; le bloc reste affiché jusqu'à « C'est fait, j'ai laissé un avis » (gardé dans le contenu du site, `avisCreateurLaisse`, donc sur tous les appareils). Masqué tant que le lien de la fiche n'est pas renseigné (`createur.avisGoogle`) ; 4 tests.
### Ajouté (espace du patron de Croc's)
- Onglet « Coûts » : ce que coûte le site, en tableaux. Aujourd'hui (hébergement offert 1 an, adresse prêtée, aucun service payant : 0 € par mois), les options (nom de domaine à son nom environ 10 à 15 € par an, hébergement à son nom environ 85 à 100 € par an, aide 29 € de l'heure), ce que ça donne dans le temps, et le prix participatif (Baptiste est étudiant et se lance pour financer ses études, prendre de l'expérience et se faire connaître), et en bas les liens vers bsandoz.fr et portfolio.bsandoz.fr. Montants dans `data/couts.ts` (relevés en novembre 2026) ; 1 test.
### Corrigé (Croc's : modifier directement sur le site)
- Pendant la modification, les liens et boutons du site (Appeler, Itinéraire, Google Maps, Waze, Me localiser, Espace pro du pied de page…) ne s'ouvrent plus : un toucher affiche « Ce bouton ne s'ouvre pas pendant la modification » dans le bandeau, avec un curseur « interdit ». Restent actifs les éléments entourés, les fenêtres de saisie et les liens vers une partie de la page ; les boutons de modification du kit portent `data-modification` ; 2 tests.
### Ajouté (Croc's : modifier directement sur le site)
- Le patron voit son site tel que ses clients le voient, avec ce qu'il peut changer entouré en pointillé : un toucher sur un plat ouvre sa fiche (nom, prix, ancien prix barré ou non, description, rubrique, épuisé, supprimer), « + Ajouter un plat » sous chaque rubrique, titre de rubrique, phrase d'accueil, annonce, horaires ; photos et avis mènent au bon onglet de l'espace pro. Enregistré tout de suite, bandeau en bas (« Terminer »).
- Accès par le bouton « Modifier directement sur le site » de l'espace pro (adresse `/?modifier`) ; sans session ouverte, retour à la connexion ; déconnexion après 30 minutes sans activité, comme l'espace pro. Les onglets restent pour le reste (plats cachés, ordre).
- Kit front : `Carte` en mode modification (`onToucherArticle`, `onToucherRubrique`, `onAjouterArticle`) et nouveau bloc `CarteModifiable` ; 7 tests (kit) et 7 tests (Croc's).
### Ajouté (site fictif d'avocat)
- `apps/avocat/front` : site d'un cabinet d'avocat fictif, « Maître Baptiste Sandoz » : haut de page avec balance dessinée, parcours, trois domaines d'intervention numérotés (numérique, contrats, propriété intellectuelle), contact en quatre blocs, menu repliable sur téléphone ; mentions légales et confidentialité ; bandeau « Site fictif… Baptiste Sandoz n'est pas avocat », coordonnées fictives, jamais indexé ; 6 tests.
- CI (job `avocat-front`) et envoi automatique sur o2switch dès que le secret `FTP_SERVER_DIR_AVOCAT_FRONT` existe.
### Ajouté (espace du patron de Croc's)
- Contact en cas de problème : « Un problème avec le site ? Appelez Baptiste Sandoz », avec le téléphone cliquable, visible aussi sur l'écran de connexion ; 1 test.
### Ajouté (site de Croc's)
- Icône de Croc's tirée de son logo : « C » jaune sur rouge dans l'onglet du navigateur, logo entier pour l'écran d'accueil ; icônes de l'appli de l'espace pro refaites avec le logo et « PRO ».
### Corrigé (site de Croc's)
- Plus de clignotement au chargement (prix barré, avis, horaires qui disparaissaient puis revenaient) : le dernier contenu reçu de l'API est gardé sur l'appareil et affiché tout de suite ; à la première visite, la carte, les horaires et les avis attendent l'API (2,5 s au plus, puis contenu intégré) ; 1 test.
### Corrigé (déploiement de l'API de Croc's)
- Tâche cron documentée corrigée : chemin de `php` en clair et journal dans le dossier personnel (l'ancienne ligne ne se lançait pas : l'API restait à l'ancienne version, prix toujours barrés).
### Corrigé (mentions légales de Croc's)
- Adresse du siège d'o2switch (chemin des Pardiaux, 63000 Clermont-Ferrand, d'après l'annuaire des entreprises) : plus aucun « [à compléter] ».
### Modifié (horaires de Croc's)
- Aujourd'hui mis en avant discrètement : ligne plus foncée, jour en gras, petit « aujourd'hui » dessous ; les autres jours un peu plus clairs.
### Modifié (Croc's)
- Mentions légales : éditeur renseigné d'après l'annuaire des entreprises (entreprise individuelle, SIRET), à faire confirmer par le patron.
- Horaires de départ d'après la fiche Google : 11 h 30 – 14 h 30 · 18 h – 22 h 30 du lundi au samedi, dimanche fermé ; plus de mention « à confirmer ».
### Modifié (photos de Croc's)
- Photos en diaporama en haut de page, dans le cadre penché de la photo principale : fondu toutes les 4 s, pause au survol et au clavier, commandes fines et discrètes, agrandies au clic ; 8 photos au plus (la principale et 7 du patron, limite aussi dans l'espace pro). Plus de galerie en bas de page.
### Modifié (horaires de Croc's)
- Horaires jour par jour (lundi → dimanche), aujourd'hui mis en avant (heure de France, pastille « Aujourd'hui ») ; anciens horaires groupés (« Du lundi au samedi », « Tous les jours ») répartis automatiquement ; jour vide = « Fermé ».
- Espace pro : une ligne par jour dans « Infos du site » (vide = fermé) ; 3 tests.
### Modifié (site de Croc's)
- Photos du bas de page en galerie fixe (6 vignettes au plus, centrées ; « +N » sur la dernière s'il y en a plus) : seuls les avis défilent, plus deux bandes qui bougent en même temps ; 1 test.
### Ajouté (bloc Visionneuse)
- Kit front : bloc `Visionneuse` : photo agrandie en plein écran sur fond sombre, flèches fines (et touches ← →) pour passer d'une photo à l'autre, fermeture par la croix, Échap ou clic sur le fond ; 4 tests.
- Croc's : la photo principale et celles du bas de page s'agrandissent au clic ; 1 test.
### Modifié (bloc Defilant)
- Commandes discrètes : flèches et pause en trait fin gris, sans cadre (zone de 44 px gardée pour le doigt).
### Corrigé (site de Croc's sur téléphone)
- La page ne déborde plus en largeur sur les petits téléphones (rubrique « Venir » et bloc du temps de trajet autorisés à rétrécir) ; vérifié de 320 à 768 px.
- « Calculer » passe sous le champ d'adresse quand la place manque ; numéros de téléphone sur une seule ligne ; photos chargées dès l'arrivée.
### Modifié (bloc Defilant)
- Un seul élément à la fois (téléphone) : la bande prend la hauteur de celui affiché, plus de grand blanc sous un avis court.
### Modifié (site de Croc's)
- Pied de page sur toute la largeur sur ordinateur : le commerce à gauche, les liens au milieu, le créateur du site à droite ; en colonne sur téléphone.
### Ajouté (site de Croc's)
- Logo de l'enseigne dans l'en-tête, en titre et en pied de page (fichier déposé sur le serveur, hors du dépôt ; nom en texte s'il manque).
### Ajouté (bloc Carte)
- Option `ajustee` : la carte compacte tient toujours à l'écran sur ordinateur ; trop longue, elle rapetisse (jusqu'à 80 %), puis se sépare en pages avec des boutons ; tailles de la carte compacte en `em` ; 3 tests. Croc's l'utilise (le patron peut ajouter des plats sans que la carte déborde).
### Modifié (site de Croc's)
- Nouvelle photo principale (deux assiettes kebab), déposée sur le serveur comme les autres photos.
### Corrigé (tests du kit et de Perfect Clean)
- Matchers jest-dom branchés aussi sur l'expect global, comme pour Croc's.
### Ajouté (espace du patron de Croc's)
- Appli à installer sur le téléphone : icône « Croc's PRO » qui ouvre directement /pro en plein écran (manifeste, icônes) ; bouton « Mettre sur mon téléphone » ou explication pour iPhone ; lien « Espace pro » en pied de site.
- Déconnexion après 30 minutes sans activité (aussi à la réouverture), avec la raison affichée ; 3 tests.
### Ajouté (site de Croc's)
- Page « Mentions légales et données personnelles » (`/mentions-legales`) : éditeur, hébergeur, réalisation, données traitées (aucun suivi, position calculée sur l'appareil, adresse envoyée à la Base Adresse Nationale), droits et CNIL ; inconnus marqués `[à compléter]` ; 1 test.
- Pied de page : lien vers les mentions légales et mention « Site créé par Baptiste Sandoz » vers bsandoz.fr.
### Modifié (site de Croc's)
- Bandeau « Maquette proposée par… » retiré.
### Corrigé (tests de Croc's)
- Matchers jest-dom branchés aussi sur l'expect global : plus d'échecs « Invalid Chai property » par moments.
### Corrigé (espace du patron de Croc's)
- Pendant un chargement (arrivée sur /pro, changement d'onglet), la page n'étire plus ses blocs sur tout l'écran (onglets gonflés en gros ronds, titre et liens écartés).
### Ajouté (espace du patron de Croc's)
- Onglets « Avis » (ajouter, modifier, ordonner, retirer les avis de ses clients) et « Photos » (photo prise au téléphone, réduite avant l'envoi, avec sa description ; ordre, retrait) ; rangés dans le contenu du site, sans changement d'API.
- Site : avis et photos du patron (sinon ceux de départ), avec l'endroit où l'avis a été publié ; photos du bas de page dans un `Defilant` ; rubrique cachée si la liste est vide ; 4 tests.
- Bloc `Defilant` : sans défilement, autant de colonnes que d'éléments (au plus `visibles`).
### Ajouté (bloc Defilant)
- Kit front : bloc `Defilant` (avis, photos…) : 3 éléments à la fois sur grand écran, 1 sur téléphone ; toutes les 3 s, celui de gauche sort, les autres glissent d'un cran et un nouveau entre à droite, en boucle. Boutons Précédent, Pause, Suivant ; pause au survol et au clavier ; rien d'automatique si l'appareil demande moins d'animations ; 7 tests.
- Croc's : avis dans un `Defilant` (ils défilent dès qu'il y en a plus de 3).
### Ajouté (module Carte, bloc EditeurCarte)
- Changer un prix sans barrer l'ancien : `barrerAncienPrix: false` sur `PUT /admin/carte/articles/{id}` (retire aussi un prix barré encore affiché) ; dans la fiche de l'article, interrupteur « Afficher l’ancien prix barré » quand le prix change ; 4 tests.
### Ajouté (déploiement de Croc's)
- Le site de Croc's s'envoie tout seul par GitHub (job `crocs-front`, secret `FTP_SERVER_DIR_CROCS_FRONT`) et passe la CI (lint, tests, build). Photos sorties du code : lues dans le dossier `photos/` du serveur, jamais dans le dépôt ni écrasées par l'envoi.
- API de Croc's : mise en place automatique par une tâche cron ; `deploy/apres-envoi.sh` refuse une archive abîmée sans toucher au code en place, et l'archive est envoyée sous un nom provisoire.
### Ajouté (espace du patron de Croc's)
- `apps/crocs/api` : API de Croc's (kit `bsandoz/core` seul, base dédiée), migration de toutes les tables du kit, commande `crocs:carte:charger` (carte relevée chargée une fois, sans « Nouveau »), 3 tests ; job CI et envoi par GitHub (`FTP_SERVER_DIR_CROCS_API`), guide de mise en ligne dans son README.
- Site de Croc's : carte et textes lus sur l'API (carte intégrée si elle ne répond pas), annonce en haut du site ; espace du patron sur `/pro` : connexion, carte modifiable (bloc `EditeurCarte` : prix, textes, plats et rubriques, « Épuisé », ordre, pictogrammes), annonce, phrase d'accueil et horaires ; 5 tests.
- Kit : `GererCarte::ajouterArticle(…, nouveau: false)` pour reprendre une carte existante sans la mention « Nouveau ».
### Ajouté (bloc EditeurCarte)
- Kit front : bloc `EditeurCarte` (espace pro, pensé pour le téléphone) : fiche d'un article (nom, prix en euros, description, rubrique, affiché ou caché, suppression en deux touches), « Épuisé » en une touche, ordre des articles par glisser et des rubriques par flèches, rubrique avec note et pictogramme ; aucune API appelée par le bloc ; 8 tests.
### Ajouté (module Carte)
- Rubriques : note (« Avec frites : + 1 € ») et pictogramme (clé choisie par le site) modifiables ; `PATCH …/rubriques/{id}` ne change que les champs donnés et renvoie la rubrique. Colonnes `note` et `icon` de `carte_category`.
### Modifié (bloc Carte, site de Croc's)
- Bloc `Carte` façon menu dessiné : pictogramme facultatif par rubrique (`pictogramme`, teinté par `--bs-carte-trait`), trait ondulé sous les titres, mode `compacte` (4 colonnes) pour voir toute la carte sans défiler ; 1 test.
- Croc's : carte en rouge mat avec grain de papier, titres jaune moutarde, cadre tracé à la main, 10 pictogrammes dessinés (sandwich, libanais, menu, tacos, assiette, burger, panini, pilon, frites, canette) ; la carte tient en entier à l'écran sur ordinateur.
### Modifié (bloc Carte, site de Croc's)
- Bloc `Carte` façon menu imprimé : plus de panneaux encadrés, titres de rubrique surlignés (`--bs-carte-surlignage`), sommaire facultatif des rubriques en pastilles cliquables (`sommaire`, `--bs-carte-sommaire-fond`) ; 1 test.
- Croc's : carte sur fond crème, titres rouges surlignés en jaune, prix en rouge, sommaire des rubriques.
### Ajouté (site de Croc's)
- Mise en ligne de la démo sur crocs.demo.bsandoz.fr : `.htaccess` (HTTPS obligatoire, non indexée), envoi à la main décrit dans le README (photos hors du dépôt public).
### Modifié (site de Croc's)
- Avis : plus de cartes à bordure colorée ; le texte du client en grand (police de l'enseigne), séparés par un trait pointillé.
### Corrigé (module Carte)
- Déploiement de l'API en échec (« Cannot generate lazy ghost: class … Article is final ») : `Article` et `Categorie` ne sont plus `final` (Doctrine crée des objets chargés à la demande). Nouveau test : aucune entité du kit n'est `final` (les objets intégrés le peuvent).
### Ajouté (site de Croc's)
- `apps/crocs/front` : site de démo de Croc's aux couleurs de l'enseigne (rouge et jaune) : accueil avec photo, « Appeler » et « Itinéraire » (Google Maps, Waze, Plans), carte complète en code, horaires (à confirmer), « À combien de temps êtes-vous ? » (voiture, vélo, pied, depuis la position ou une adresse, calcul dans le navigateur), avis cités avec leur source ; bandeau de maquette et `noindex` ; 9 tests.
### Ajouté (bloc Carte)
- Kit front : bloc `Carte` (carte d'un commerce en code, façon tableau : panneaux par rubrique, nom … prix reliés par des points, ancien prix barré à côté du nouveau, pastilles « Nouveau » et « Épuisé », note de rubrique, 1 à 3 colonnes) ; thème par variables `--bs-carte-*` ; 4 tests. Essayé aux couleurs de Croc's (rouge et jaune) avec sa carte relevée.
### Ajouté (module Carte, API)
- Kit back : `GererCarte` (carte publique et pro, rubriques et articles : ajouter, modifier, prix barré, « Épuisé », ordre, suppression, photo limitée aux noms envoyés), Doctrine (`carte_category`, `carte_article`), `CarteController` (`/api/v1/carte`, `/api/v1/admin/carte/…`) ; 7 tests (dont un en base). Voir `docs/api.md`.
### Ajouté (Croc's)
- `docs/crocs/carte-releve.md` : carte de Croc's relevée sur une photo publique (prix à faire valider), couleurs, coordonnées, avis cités avec accord.
### Ajouté (module Carte)
- Kit back : module `Carte` (domaine) : `Categorie` et `Article` ; un prix changé reste barré à côté du nouveau pendant 1 mois, un article ajouté est « Nouveau » 1 mois, « Épuisé » jusqu'au début du jour suivant à l'heure du commerce ; 8 tests. Premier pas du site de Croc's (voir `docs/plan.md`).
### Ajouté
- Structure du monorepo (kit back, kit front, application detailing), règles du projet et documentation.
- Kit back `packages/core` : modules Shared, Auth, Catalog, Booking, Payment, Notification, Admin (architecture hexagonale, méthodes `@todo`).
- Logique métier implémentée : `Money`, `TimeRange`, `PrixCalculator`, `ZoneCalculator`, `CreneauCalculator`.
- Tests unitaires : Money, ZoneCalculator, CreneauCalculator, PrixCalculator (10 tests).
- Kit front `packages/ui` : thème `--bs-*`, blocs Calendar et SlotPicker avec tests.
- Blocs OptionCard, ChoiceChips, PriceSummary, Stepper avec tests (15 tests front au total).
- Module métier detailing : types de véhicule, catalogue marque/modèle → type, `DetailingVarianteResolver` et ses tests.
- Site detailing (front) : thème, accueil, en-tête, pied de page, parcours de réservation en 8 étapes branché sur les blocs du kit, données de démonstration, service API (bascule vers la vraie API via `VITE_API_URL`), géocodage api-adresse.data.gouv.fr, test fonctionnel du parcours.
- Kit back : accesseurs des entités `User` (prénom, nom, téléphone, date de création) et `Reservation` (prestation, variante, options, adresse, coordonnées, frais de déplacement, données métier, notes), avec tests unitaires (5 tests).

- Kit back : configuration PHPStan `phpstan.neon.dist` (niveau 8, `src` et `tests`) ; les dépendances encore inutilisées des classes `@todo` sont ignorées classe par classe, à retirer dans la branche qui les implémente.
- Kit back : `composer.lock` non versionné (bibliothèque : les versions sont fixées par chaque application cliente).
- API detailing : squelette Symfony 7.4 LTS (la 7.3 n'est plus maintenue et ses versions sont bloquées pour failles de sécurité), PHP 8.3 minimum, `APP_SECRET` uniquement dans `.env.local`.
- API detailing : kit `bsandoz/core` (dépôt `path`), Doctrine ORM et migrations (MySQL), Twig, Mailer, Security, LexikJWT, Stripe, CORS ; `VarianteResolver` du kit branché sur `DetailingVarianteResolver`. Aucun secret dans `.env` (`JWT_PASSPHRASE` dans `.env.local`).
- API detailing : PHPUnit, PHPStan niveau 8 et MakerBundle (dev), scripts `composer test` et `composer stan`.
- Kit back : tests complets de `Money` (zéro, immuabilité, multiplication, pourcentage arrondi au centime supérieur, minimum, égalité, format français).
- Kit back : tests de `TimeRange` (durée, bornes invalides, chevauchement symétrique avec bornes exclues, inclusion).
- Kit back : horloge figée `FrozenClock` (UTC, déplaçable) pour les tests, et tests de `SystemClock` / `FrozenClock` (48 tests back au total).
- Catalogue (domaine) : `Prestation` garde les identifiants de ses options (plus les objets) et expose tarifs, prix et durée de base ; `Option` a une description ; `Devis` porte la variante et la zone (dans la zone, distance, temps de trajet) ; erreur `NotFound` ; `OptionRepository::allActive()`. Tests de `Prestation`.
- Catalogue (persistance) : mapping XML Doctrine de `Prestation`, `Option`, `Category` ; types `bsandoz_money` et `bsandoz_tarifs` ; `DoctrinePrestationRepository` et `DoctrineOptionRepository` ; tests d'intégration sur SQLite en mémoire (suite PHPUnit `integration`).
- Catalogue : cas d'usage `ListerCatalogue` (formules actives avec tarifs par variante, options actives proposées) et ses tests ; repositories en mémoire pour les tests (`tests/Double`).
- Catalogue : cas d'usage `CalculerDevis` (variante déduite par le métier, sinon variante explicite ; options ; frais kilométriques ; adresse hors zone signalée par `inZone = false` sans frais ; acompte en % ou fixe plafonné) et ses tests.
- Réservation : `ConfiguredSettingsProvider`, règles et zone lues dans la configuration de l'application en attendant l'espace pro.
- API : `CatalogController` (`GET /api/v1/catalog`, `POST /api/v1/booking/quote`), validation du corps (`QuoteRequest`), erreurs en `application/problem+json` (`ProblemJsonListener` : 404, 422, 400), avec tests.
- Kit back : `BsandozCoreBundle` câblé (configuration `bsandoz_core` : fuseau, règles, zone ; services ; routes ; mappings et types Doctrine ajoutés automatiquement ; résolveur de variante par défaut `SansVarianteResolver`).
- API detailing : réglages de démonstration (`bsandoz_core.yaml`), routes du kit, tests fonctionnels du catalogue et du devis sur SQLite (avec le résolveur detailing).
- API detailing : première migration (tables `category`, `catalog_option`, `prestation`), SQL MySQL 8 / MariaDB 10.6+.
- Réservation (domaine) : invariants de `BookingRules` (pas ≥ 5 min, horizon ≥ 1 jour, acompte 0–100 %, valeurs non négatives), `OpeningHour` (jour 1–7, heures HH:MM, « 24:00 » accepté en fin, fin après début) et `Zone` (coordonnées, distances, coefficient ≥ 1, vitesse > 0), avec tests.
- Réservation : tests complets de `CreneauCalculator` (pas, tampon, trajet, occupations, plusieurs plages, délai minimum, horizon, changement d'heure, fuseaux, jours disponibles du mois) ; durée et trajet invalides refusés.
- Réservation : tests complets de `ZoneCalculator` (calculs exacts, coefficient routier, vitesse, limites du rayon gratuit et de la distance maximale, gratuité, symétrie).
- Réservation : prestations à durée incertaine (`occupePlage` dans `CreneauCalculator`) : un seul créneau par plage d'ouverture, en début de plage, si elle est entièrement libre ; le créneau occupe la plage jusqu'à la fermeture. Tests.
- Catalogue : réglage `occupePlage` par prestation (durée incertaine), persisté (colonne `occupe_plage`, migration) et renvoyé dans `GET /catalog`.
- Réservation : zone d'intervention facultative (`bsandoz_core.zone`, `SettingsProvider::zone()` nullable) ; sans zone, activité sur place : l'adresse est ignorée, ni trajet ni frais. Tests.
- Réservation (persistance) : mapping XML de `Reservation` (période en `TimeRange` intégré, dates stockées en UTC via `datetime_utc_immutable`, statut en enum), `DoctrineReservationRepository` (`get`, `between`, `forUser`, `save` ; verrou d'agenda à la branche suivante), tests d'intégration.
- Réservation (persistance) : horaires (`OpeningHour`, avec identifiant) et indisponibilités (nouveau modèle `Unavailability`), `DoctrineAvailabilityRepository`, tests d'intégration.
- Réservation : cas d'usage `ListerCreneaux` et `ListerJoursDisponibles` (trajet depuis la zone, adresse obligatoire à domicile et contrôlée, demi-journée si la prestation est à durée incertaine, créneaux renvoyés en UTC) ; `Occupations` (indisponibilités + réservations bloquantes **étendues de leur propre trajet aller**) ; `Trajet`. Tests avec doubles en mémoire.
- API : `CreneauxController` (`GET /api/v1/booking/days`, `GET /api/v1/booking/slots`, paramètre `prestation` facultatif), services et routes du kit ; API detailing : horloge figée en test, migration des tables `opening_hour`, `unavailability`, `reservation`, tests fonctionnels du calendrier.
- Réservation (domaine) : `Reservation::cancel` (acompte remboursable si confirmée et annulée au moins `freeCancelHours` avant), `reschedule` (confirmée, même délai, nouvelle date après le délai minimum), `expire` réservé aux réservations en attente de paiement. Tests.
- Comptes : port `IdGenerator` (UUID v7 en production), persistance des utilisateurs (table `user_account`, e-mail unique en minuscules), `CreerCompteDepuisReservation` (compte « pending » sans mot de passe, ou compte existant réutilisé sans modification ; lien d'activation à `feature/core-auth`). Tests.
- Réservation : verrou d'agenda `ReservationRepository::dansVerrouAgenda()` (transaction, et verrou nommé `GET_LOCK` sous MySQL / MariaDB) et `pendingHoldExpired()` (blocages de paiement expirés). Tests d'intégration (dont l'annulation complète en cas d'erreur).
- Réservation : cas d'usage `ReserverCreneau` (sous verrou d'agenda : devis recalculé côté serveur, créneau revérifié, compte client créé ou retrouvé, réservation bloquée `holdMinutes` en attente de l'acompte ou confirmée sans acompte ; CGV, adresse et zone contrôlées) ; `ListerCreneaux` / `Occupations` peuvent ignorer une réservation (déplacement). Tests.
- Réservation : cas d'usage `AnnulerReservation` (titulaire uniquement, renvoie si l'acompte est remboursable), `DeplacerReservation` (titulaire, sous verrou, créneau revérifié sans compter le créneau actuel) et `ExpirerReservationsNonPayees`. Tests.
- API : `POST /api/v1/booking/reservations` (`BookingController`, validation `ReservationRequest`, réponse 201 ; lien de paiement à `feature/core-payment`), commande cron `bsandoz:reservations:expirer`, services du kit ; API detailing : migration `user_account`, tests fonctionnels de la réservation.
- Adresses : `ApiAdresseGeocoder` (Base Adresse Nationale, gratuite ; cache 1 jour pour l'autocomplétion, 30 jours pour le géocodage ; API indisponible → aucun résultat, rien en cache), cas d'usage `RechercherAdresse`, route `GET /api/v1/geo/search`. Tests avec un faux client HTTP.
- Comptes : jetons envoyés par mail (`AuthToken`, `DoctrineTokenService` : 32 octets aléatoires, seul le hachage SHA-256 est stocké, usage unique ou réutilisable pour la gestion d'une réservation, seul le dernier lien d'un même type fonctionne), port `PasswordHasher` (hachage « auto » de Symfony), `PolitiqueMotDePasse` (10 caractères, une lettre et un chiffre). Tests.
- Comptes : lien d'activation (7 jours) envoyé à la création du compte, `ActiverCompte`, `DemanderReinitialisation` (lien 1 h, aucune information sur l'existence de l'e-mail), `ReinitialiserMotDePasse` (active aussi un compte en attente) ; mot de passe vérifié avant de consommer le lien. `LogNotifier` provisoire : les mails sont écrits dans le journal jusqu'à `feature/core-notification`. Tests.
- Réservation : jeton « gérer mon rendez-vous » émis par `ReserverCreneau` (réutilisable jusqu'à la fin du rendez-vous, renvoyé dans `ReservationCreee`), cas d'usage `ReservationParJeton`. Tests.
- API : `POST /api/v1/auth/activate`, `/auth/forgot`, `/auth/reset` ; `GET` / `PATCH` / `DELETE /api/v1/booking/manage/{token}` (voir, déplacer, annuler sans compte) ; `manageToken` renvoyé par la réservation ; limitation des tentatives par IP (429 + `Retry-After`) sur la réservation, l'activation, le mot de passe oublié et la gestion. API detailing : migration `auth_token`, tests fonctionnels.
- Comptes : jetons de session (`TokenType::Refresh`) qui coexistent sur plusieurs appareils (`issue(..., replacePrevious: false)`), `TokenService::revokeAll()` ; un nouveau mot de passe ferme toutes les sessions. Tests.
- Comptes : cas d'usage `SeConnecter` (même message et même coût de calcul quel que soit le cas d'échec), `RenouvelerSession` (rotation du jeton de session, 30 jours), `SeDeconnecter` ; `User::anonymize()` (RGPD) et `canLogIn()` ; erreur `NonAuthentifie` traduite en 401. Tests.
- Espace client : cas d'usage `MesReservations`, `ExporterDonnees` (RGPD : compte et réservations en JSON), `SupprimerCompte` (refusée s'il reste un rendez-vous à venir ; compte anonymisé, liens et sessions invalidés, réservations passées conservées). Tests.
- API : session (`POST /api/v1/auth/login`, `/auth/refresh`, `/auth/logout` ; JWT 15 min en HS256 + cookie de renouvellement httpOnly, Secure, SameSite=Strict de 30 jours, limite de 10 connexions par heure et par IP), espace client (`GET /me`, `/me/reservations`, `PATCH` / `DELETE /me/reservations/{id}`, `GET /me/export`, `DELETE /me`), `SecurityUser` et `SecurityUserProvider`. API detailing : pare-feu `api`, `JWT_SECRET` (plus de fichiers de clés), tests fonctionnels.
- Sécurité : `Chiffreur` (sodium XSalsa20-Poly1305, nonce aléatoire, format versionné `enc:v1:`, valeurs en clair antérieures lisibles) et type Doctrine `bsandoz_chiffre`. Tests.
- Sécurité : téléphone (`user_account.phone`) et adresse (`reservation.address`) chiffrés en base ; clé `bsandoz_core.encryption_key` (par défaut `BSANDOZ_ENCRYPTION_KEY`), chiffreur fourni au type Doctrine au démarrage du bundle ; commande `bsandoz:cle-chiffrement`. API detailing : migration (`phone` en LONGTEXT), clé factice de test. Tests d'intégration (valeurs brutes chiffrées en base).
- Paiement (domaine) : `Payment` (en attente, payé une seule fois, remboursements partiels ou total plafonnés au montant encaissé), `EvenementPaiement` (seule une session réglée confirme), ports `PaymentGateway` (notification typée, `SignatureInvalide`) et `PaymentRepository` ; une réservation expirée peut encore être confirmée par un paiement tardif. Tests.
- Paiement (persistance) : mapping XML de `Payment` (table `payment`, session unique), `DoctrinePaymentRepository` (`bySessionId`, `paidForReservation`). Tests d'intégration.
- Paiement : cas d'usage `CreerSessionAcompte` (réservation en attente et bloquée, URL de retour avec `{reservationId}`), `ConfirmerPaiement` (signature vérifiée, idempotent, sous verrou : confirmation + mail `booking_confirmed` avec lien de gestion, ou remboursement automatique + mail `payment_refunded` si le créneau a été repris), `RembourserAcompte` (total ou partiel) ; `AnnulerReservation` rembourse l'acompte en cas d'annulation gratuite. Tests avec un faux prestataire.
- Paiement : `StripeGateway` (Stripe Checkout en euros, session de 30 min, métadonnées de réservation ; remboursement sur le moyen de paiement de la session ; webhook vérifié par `Stripe\Webhook::constructEvent`, tolérance 5 min ; erreurs Stripe traduites en messages français ; paiement non configuré signalé clairement). Tests sans réseau (faux client HTTP du SDK, signatures calculées).
- API : `paymentUrl` (et `paymentError` si le paiement est indisponible) dans `POST /booking/reservations`, webhook `POST /api/v1/payment/stripe/webhook`, configuration `bsandoz_core.payment` (clés Stripe, URL de retour vers le site). API detailing : `FRONT_URL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, faux Stripe en test, migration `payment`, tests fonctionnels du parcours de paiement.
- Notifications : `IcsGenerator` (iCalendar RFC 5545 : événement ou flux, UTC, CRLF, échappement, pliage à 75 octets sans couper l'UTF-8). Tests.
- Notifications : `SymfonyMailerNotifier` (modèles Twig du kit `templates/emails/` surchargeables dans `templates/bsandoz/emails/`, version texte déduite, pièces jointes, filtre `euros`, dates locales), 10 modèles en français (activation, mot de passe, confirmation, annulation, déplacement, rappel, remboursement, et 3 mails au pro), configuration `bsandoz_core.mail` (expéditeur, nom affiché, adresse du site, e-mail du pro). Le port `Notifier` envoie désormais les vrais mails. PHPStan n'a plus aucune exception. Tests.
- Notifications : `NotificationsReservation` (contenu des mails, `.ics` joint) branché sur la confirmation (avec ou sans acompte), l'annulation, le déplacement et le remboursement d'un paiement tardif ; le pro est prévenu à chaque fois si `bsandoz_core.mail.pro_email` est renseigné. Tests.
- Notifications : rappels de la veille (`EnvoyerRappels` : rendez-vous confirmés du lendemain en heure locale, un seul rappel grâce au journal `notification`, lien de gestion), commande cron `bsandoz:notifications:send` (expiration des blocages + rappels). Tests.
- Notifications : flux d'agenda du pro (`FluxAgendaPro`, `GET /api/v1/ical/{secret}.ics`, secret `bsandoz_core.ical_secret`). API detailing : configuration des mails (Atelier Brillance, `MAILER_FROM`, `PRO_EMAIL`, `FRONT_URL`), `BSANDOZ_ICAL_SECRET`, migration `notification`, tests fonctionnels des mails réellement rendus et du flux.
- Espace pro : réglages en base (table `setting`) prioritaires sur la configuration (`DatabaseSettingsProvider`), cas d'usage `GererReglages` (lire, modifier les règles de réservation, modifier la zone ou passer en activité sur place, validation par le domaine), conversion `Reglages`. Tests.
- Espace pro : cas d'usage `GererCatalogue` (lister tout le catalogue, créer / modifier une prestation avec ses tarifs par variante, ses options et sa durée incertaine, la désactiver ; créer / modifier une option), `Prestation::modifier()` / `remplacerTarifs()` / `remplacerOptions()`, `all()` sur les dépôts du catalogue, remplacement d'une option existante en base. Tests.
- Espace pro : cas d'usage `GererDisponibilites` (horaires de la semaine remplacés d'un coup, plages qui se chevauchent refusées ; indisponibilités : lister avec motif, ajouter, supprimer), dépôt complété (`unavailabilityList`, `replaceOpeningHours`, `removeUnavailability`). Tests.
- Espace pro : `GererRendezVousPro` (planning avec le client, statut fait / absent après le début, annulation par le pro avec ou sans remboursement, remboursement partiel, rendez-vous pris par téléphone confirmé ou avec lien d'acompte par mail `deposit_link`), `TableauDeBord` (jour, semaine, chiffre d'affaires et taux d'annulation du mois, paiements en attente, prochains rendez-vous), `CreerComptePro` et commande `bsandoz:pro:creer` ; `Reservation::markDone/markNoShow/cancelByPro` avec leurs règles. Tests.
- API : espace pro `/api/v1/admin` (`AdminController` : tableau de bord et réglages ; `AdminCatalogueController` ; `AdminAgendaController` : horaires, indisponibilités, planning, rendez-vous par téléphone, statut, annulation, remboursement), réservé à `ROLE_PRO` ; utilitaire `Json` (corps et dates). API detailing : migration `setting`, tests fonctionnels de l'espace pro.
- Kit front : navigation au clavier du `Calendar` (un seul jour atteignable par Tab, flèches, semaines, Début / Fin), utilitaire `addDays`. Tests.
- Kit front : blocs `Button` (principal, secondaire, discret ; chargement accessible ; pleine largeur) et `Field` (libellé, aide et erreur reliés au champ, obligatoire, zone de texte). Tests.
- Kit front : bloc `AddressInput` (autocomplétion d'adresse, motif ARIA combobox, recherche fournie par l'application, délai et longueur minimale réglables, réponses dans le désordre ignorées, clavier). Tests.
- CI : job « Detailing – API » (installation, `lint:container`, PHPStan, PHPUnit).
- Kit front : bloc `Toggle` (interrupteur rôle `switch`, libellé et aide reliés, désactivable). Tests.
- Kit front : bloc `DataTable` (tableau générique, tri par colonne avec `aria-sort`, message vide, ouverture d'une ligne, cartes sur mobile). Tests.
- Kit front : bloc `PlanningView` (vues jour, semaine et mois, navigation, événements à cheval sur minuit, tons rendez-vous / secondaire / indisponibilité, pastille mobile), utilitaires `startOfWeek` et `eventsOfDay`. Tests.
- API detailing : commande `detailing:demo:charger` (cas d'usage `ChargerDonneesDemo`) : catalogue, options et horaires de démonstration chargés via les cas d'usage du kit, formule « Complet » à durée incertaine, sans effet si le catalogue n'est pas vide. Tests fonctionnels.
- Site detailing : accueil enrichi (comment ça marche, réalisations avant / après à fournir, zone d'intervention, avis `[à compléter]`, questions fréquentes, carte canapé), informations du site centralisées dans `src/data/site.ts`, pied de page relié, README du front. Tests.
- Site detailing : pages légales (mentions légales, CGV, politique de confidentialité) reprenant acompte, délai d'annulation et zone, informations d'identité `[à compléter]`, page introuvable. Tests.
- Site detailing : parcours de réservation branché sur l'API réelle (`VITE_API_URL` sans `/api/v1`) : prestation, variante et données métier envoyées au devis et à la réservation, jours et créneaux selon la prestation (durée incertaine → demi-journée), autocomplétion d'adresse avec le bloc `AddressInput`, redirection vers Stripe ou confirmation directe, retour au choix de l'heure si le créneau vient d'être pris (422), message après paiement abandonné, page de confirmation (mode démo signalé). Tests du client API (appels simulés) et du parcours complet.
- Kit back : vue commune `VueReservation` pour le lien de gestion et l'espace client, qui renvoient maintenant aussi `lat` / `lng` (recherche d'un nouveau créneau) ; `/me/reservations` renvoie `freeCancelUntil`. Tests.
- Site detailing : espace client (connexion, reprise de session par cookie et renouvellement automatique du jeton, rendez-vous à venir et historique, déplacement sur un nouveau créneau, annulation avec remboursement si gratuite, export des données, suppression du compte, déconnexion), pages des liens reçus par e-mail (`/compte/activer`, `/compte/mot-de-passe`, `/rendez-vous`) avec règle de mot de passe identique à l'API, composant `CarteRendezVous`, mode démo. Tests du service compte (appels simulés) et des pages.
- Site detailing : espace pro (connexion réservée au rôle pro, tableau de bord, planning avec le bloc `PlanningView` et détail d'un rendez-vous, actions terminé / absent / annulation avec ou sans remboursement / remboursement, rendez-vous pris par téléphone avec lien d'acompte facultatif, catalogue avec `DataTable` et formulaires de prestation et d'option, horaires et congés, règles de réservation et zone d'intervention), service `pro.ts`, mode démo. Tests du service (appels simulés) et des pages.
- Site detailing : application installable (manifest, icônes provisoires, icône iOS, raccourcis), service worker (réseau d'abord pour les pages, page hors connexion, cache des fichiers du build, API jamais en cache), enregistrement en production uniquement. Tests.
- Kit back et API detailing : notifications push du pro (Web Push, VAPID) : abonnement des appareils (`POST|DELETE /admin/push`, clé publique `GET /push/key`), notification à chaque rendez-vous confirmé, annulé ou déplacé, abonnements expirés supprimés, envoi qui n'interrompt jamais la réservation, commande `bsandoz:push:cles`, désactivé sans clés ; dépendance `minishlink/web-push`, table `push_subscription` (migration). Tests unitaires et fonctionnels.
- Site detailing : activation des notifications push par appareil dans l'espace pro (autorisation, abonnement avec la clé VAPID du serveur, désactivation, cas iPhone et notifications bloquées expliqués), affichage par le service worker. Tests.
- API detailing : `public/.htaccess` pour Apache (o2switch) : routage vers Symfony, transmission de l'en-tête `Authorization` (jeton d'accès), HTTPS obligatoire, en-têtes de sécurité.
- Déploiement : workflow GitHub « Déploiement » (après une CI verte sur `main` ou à la demande) qui construit et envoie en FTPS le site (`VITE_API_URL` en variable GitHub) et l'API (dépendances de production, kit copié dans `vendor`, sans `var/`, tests ni secrets) ; script serveur `deploy/apres-envoi.sh` (cache, migrations, vérification) ; guide complet `docs/deploiement.md` (sous-domaines, PHP, base, `.env.local`, secrets GitHub, cron, webhook Stripe, vérifications, nouveau client) ; `.gitattributes` (fins de ligne Unix pour les scripts et `.htaccess`).
- Marque de démonstration renommée « Perfect Clean » (Abbeville). API : nom dans les mails et l'agenda, zone au départ d'Abbeville (5 km offerts, 50 km max ; zone d'Amiens conservée pour les tests), données de démo reprises d'un artisan réel du secteur : 15 prestations en 4 catégories (intérieur, extérieur, rénovation de phares, soins à la carte) à prix unique quel que soit le véhicule, 6 options à 10 €, formules longues en demi-journée, horaires du lundi au samedi 8 h-19 h et le dimanche 10 h-18 h. Durées non publiées marquées « à confirmer ».
- Site : marque Perfect Clean (en-tête, titre et description de la page, application installable, icônes provisoires « PC », service worker), accueil et parcours de réservation par catégorie (intérieur, extérieur, rénovation des phares, soins à la carte), prix unique par formule avec prix par véhicule facultatif dans l'espace pro, liste des prestations de l'accueil lue depuis le catalogue réel de l'API, zone et données de démo au départ d'Abbeville. Tests mis à jour.
- Kit back : contenu modifiable du site (`GererContenuSite`, `GET /site`, `PUT /admin/site`, stocké dans les réglages, borné en taille et en profondeur) et photos envoyées par le pro (`GererMedias`, `POST|GET|DELETE /admin/medias`, JPEG / PNG / WebP reconnus à leur contenu, 5 Mo, dossier `public/medias`). Tests unitaires et fonctionnels.
- Site : rubrique « Mon site » dans l'espace pro pour modifier sans toucher au code les coordonnées, le haut de l'accueil, les étapes, les réalisations (envoi de photos avant / après), les avis clients, la FAQ, les communes desservies et les informations légales ; accueil, pied de page et pages légales lisent ce contenu (textes par défaut tant que rien n'est modifié), liens d'appel et d'e-mail dans le pied de page. Tests.
- Kit back : frais de déplacement par tranches (`PalierDeplacement`, option `zone.paliers` et réglage `paliers` de l'espace pro, tranches triées et contrôlées), route publique `GET /booking/zone` (conditions de déplacement sans le point de départ). API : Abbeville, 5 km offerts, jusqu'à 15 km 5 €, 30 km 10 €, 50 km 20 €. Tests.
- Site : frais de déplacement par tranches affichés sur l'accueil depuis `GET /booking/zone` (« Jusqu'à 5 km : offert », « De 5 km à 15 km : 5 € »…), éditeur de tranches dans Réglages → Zone d'intervention, même calcul en mode démo. Tests.
- Kit back et API : carte de fidélité (module `Fidelite`) : tampon automatique à chaque prestation réalisée, ajustement par le pro, remise appliquée d'elle-même à la réservation suivante (en ligne ou par téléphone, hors déplacement, acompte recalculé), rendue si la réservation est annulée ou expire, règle par défaut 4 prestations / 20 % modifiable par le pro ; routes `/fidelite`, `/me/fidelite`, `/admin/fidelite/{userId}`, `/admin/settings/fidelite` ; table `loyalty_card` et colonne `reservation.loyalty_discount_cents` (migration). Tests unitaires et fonctionnels.
- Site : carte de fidélité présentée sur l'accueil, affichée en tampons dans l'espace client, ajustable par le pro dans le détail d'un rendez-vous et réglable dans Réglages ; remise de fidélité indiquée sur les rendez-vous. Tests.
- Site : référencement local sur Abbeville : une page par commune desservie (`/nettoyage-voiture/<commune>`, 16 communes), pages HTML pré-générées au build (titre, description, adresse canonique, Open Graph, contenu lisible sans JavaScript), données structurées schema.org `AutoWash` (zone, horaires, prix), `sitemap.xml` et `robots.txt`, titre principal « Nettoyage de voiture à domicile à Abbeville », titres mis à jour pendant la navigation. Tests.
- Logo Perfect Clean : bandeau du site, favicon, icônes de l'application, image de partage 1200×630 (réseaux sociaux, Google) ; logo source dans docs/marque.
- Kit : horaires d'ouverture publics (GET /api/v1/booking/hours) ; variables de thème --bs-color-danger et --bs-color-primary-hover (thème sombre possible).
- Accueil : prestations en onglets (Intérieur, Extérieur, Phares, À la carte) avec cartes « Ce qui est compris », durée et bouton Choisir qui présélectionne la formule ; frais de déplacement en cartes par tranche ; horaires de la semaine ; carte de fidélité façon carton tamponnée du logo ; version claire / nuit.
- Kit : estimation publique des frais de déplacement pour une position (GET /api/v1/booking/zone/estimation), roadFactor publié dans GET /booking/zone.
- Accueil : carte de la zone d'intervention (OpenStreetMap), un cercle par tranche autour d'Abbeville ; position demandée à l'arrivée sur la carte ou adresse à saisir, frais estimés et tranche mise en avant ; politique de confidentialité complétée.
- Kit : bloc `StepCard` (étape repliable d'un parcours en accordéon : active, terminée avec résumé et « Modifier », à venir).
- Réservation en 3 étapes repliables (prestation, où et quand, coordonnées) avec total et bouton collés en bas de l'écran ; le véhicule n'est plus demandé.
- Zone d'intervention : cartes des tranches et cercles de la carte en vert, jaune, orange et rouge, traits en tirets.
- Menu : lien « Fidélité » vers la carte de fidélité de l'accueil, qui affiche la carte tamponnée du client connecté (sinon un exemple) ; défilement jusqu'à la section visée ; sur mobile, bouton clair / nuit à côté du logo.
- En-tête sur une seule ligne sur téléphone : logo réduit, bouton clair / nuit, « Réserver » et menu déroulant pour les liens.
- Réservation guidée : chaque choix affiche la partie suivante et y fait défiler la page ; formule sans option et choix de l'heure passent seuls à l'étape suivante.
- Accueil : liste des communes desservies repliée derrière « Voir les communes desservies ».
- Kit et API : produits vendus avec la réservation (catalogue avec stock géré dans l'espace pro, payés en entier en ligne avec l'acompte, remis en stock si la réservation est annulée ou expire) ; migration `catalog_product` et `reservation.products`.
- Site : produits proposés juste avant le paiement (« À ajouter à votre commande ? », quantités dans la limite du stock), payés avec l'acompte ; onglet « Produits » dans l'espace pro (prix, stock, photo, retrait) ; produits à apporter dans le planning et dans « Mon espace ».
- Interrupteur clair / nuit redessiné (soleil, lune étoilée) et changement de thème en rideau : vers la nuit de gauche à droite, vers le clair de droite à gauche.
- Kit et API : plusieurs unités par réservation (`quantite`, ex. véhicules) : même prestation pour toutes, prix et durée multipliés, options choisies par unité, déplacement compté une fois ; migration `reservation.quantity`.
- Réservation : nombre de véhicules (− / +, 1 par défaut), même formule pour tous, options par véhicule, prix et durée recalculés ; formules en liste compacte sans description ; colonne plus étroite ; véhicules et options affichés dans le planning du pro.
- Kit et API : payer l'acompte plus tard (`POST /me/reservations/{id}/payment`, `POST /booking/manage/{token}/payment`) : créneau revérifié et rebloqué, 409 s'il a été repris ; une réservation non payée peut changer de créneau ou être annulée.
- Mon espace et lien de gestion : payer l'acompte plus tard, changer de créneau ou annuler une réservation non payée ; si le créneau a été repris, choix d'un autre créneau puis paiement.
- Bouton clair / nuit rond : le soleil se couche et la lune se lève pendant que le ciel s'assombrit (et l'inverse).
- Kit et API : demande de contact ou de devis (`POST /contact`), transmise au pro par mail avec l'adresse du demandeur en « répondre à », limitée à 5 par heure, champ piège contre les robots.
- Page « Professionnels » (lien « Pro » du menu) : offre sur devis pour flottes, utilitaires, poids lourds et garages, formulaire de demande de devis envoyé au pro par mail, appel et e-mail directs.
- Accueil : toute la carte d'une formule est cliquable (pas seulement « Choisir »), avec un léger relief au survol.
- Kit : bloc `Dialog` (fenêtre modale accessible : focus gardé, Échap, fond cliquable, monte du bas sur téléphone).
- Réservation : les produits ne sont plus dans le formulaire ; au clic sur « Payer », une fenêtre les propose (photo, prix, quantité) avec « Non merci » ou « Ajouter et payer ».
- Adresse au-delà de la zone (réservation ou carte de l'accueil) : bouton « Demander un devis » vers une nouvelle page `/devis` avec l'adresse pré-remplie ; formulaire de devis partagé avec la page Professionnels.
- Formulaires de devis : précision du type « Autre », nombre de véhicules en liste (1 à 10, plus de 10), fréquence facultative avec « Une seule fois », prestations en boutons à toucher ; numéro d'exemple 01 02 03 04 05 partout (coordonnées par défaut et exemples de saisie).
- Bouton discret « Remonter en haut » en bas à gauche, visible après avoir fait défiler la page.
- CI : vérifications seulement sur main et les pull requests (pas pour la seule documentation), vérification en cours annulée par un nouvel envoi, installations Composer et npm en cache, pour économiser les minutes GitHub Actions.
- Adresse de contact par défaut contact@bsandoz.fr : coordonnées du site et `PRO_EMAIL` (demandes de devis et rendez-vous).
- Bouton « Remonter en haut » déplacé en bas à droite.
- Kit et API : mise en avant d'une prestation (`badge`, ex. « Le plus choisi »), réglable dans le Catalogue de l'espace pro ; migration `prestation.badge`.
- Catalogue de démonstration aligné sur le site actuel : options Poils d'animaux, Véhicule très sale, Désodorisant (Éclat), Deuxième véhicule (phares) ; durées de réservation 1 h 30 / 2 h 30 / 3 h 30 ; listes « ce qui est compris » avec désodorisant offert ; Signature « Le plus choisi » ; accroche « Un habitacle comme au premier jour » ; commande `detailing:demo:charger --mettre-a-jour` pour un catalogue déjà chargé.
- Kit et API : paiement au choix (`paiement` : en ligne pour la totalité, ou sur place), plus d'acompte par défaut, nom de famille facultatif ; mails et vues avec « réglé en ligne » / « à régler sur place » ; migration `reservation.online_payment`.
- Réservation : étape « Vos coordonnées » reprise (nom et prénom, modèle du véhicule, réservation pour une entreprise avec SIRET, précision repliable) et paiement au choix sans acompte ; textes du site, CGV, espace client et planning mis à jour.
- Demande de devis professionnel : nom de l'entreprise, SIRET ou n° BCE (contrôlé) et adresse de facturation facultative, comme à la réservation pour une entreprise.
- Zone : rayon de la ville de départ (`rayonVilleKm`, 4 km pour Abbeville) : toute la ville compte pour 0 km, le déplacement offert, les tranches et la distance maximale se comptent depuis sa sortie ; réglable dans l'espace pro ; carte, cartes des tranches et estimation à jour.
- Accueil : photo du camion-atelier à droite de l'accroche (sous le titre sur téléphone et tablette) ; point fort « Déplacement offert : Abbeville et 5 km autour ».
- Téléphone mis en avant : bouton d'appel vert dans l'en-tête de toutes les pages et « Appeler le … » dans l'accroche ; espace pro : bouton « Appeler » du client dans le planning et dans les prochains rendez-vous du tableau de bord (nom et téléphone du client ajoutés à `/admin/dashboard`).
- Cartes des formules : « Formule … incluse » en couleur, étiquettes en pastilles (« Nouveau », « Durée limitée », « Offert · durée limitée ») écrites entre crochets dans la description du Catalogue, carte mise en avant teintée.
- Mon espace : bouton « Accéder à l’espace pro » pour un compte professionnel.
- Planning de l'espace pro en emploi du temps : vues jour, semaine et mois, toute la journée affichée, une case colorée par rendez-vous de la hauteur de sa durée, une couleur par catégorie, rendez-vous qui se chevauchent côte à côte, heure courante.
- Planning, vue jour : emploi du temps à gauche et détail du rendez-vous à droite (le prochain par défaut, dessous sur téléphone), avec tout ce qui a été demandé : prestation, véhicules, options, modèle, entreprise, précisions, produits.
- Planning : cases réduites au client et au service (plus les produits à apporter), bleues, orange quand un produit est à apporter, grises une fois terminées ; option `showTime` du bloc `PlanningView`.
- Kit et API : facturation (module `Facturation`) : facture émise quand la prestation est faite, numéro chronologique F-AAAA-NNNN, lignes, vendeur et client figés, mail au client ; factures dans l'espace pro et l'espace client ; informations du vendeur réglables ; migration `invoice`.
- Site : page de facture imprimable en PDF, onglet « Factures » de l'espace pro (informations du vendeur, liste), « Mes factures » dans Mon espace, facture accessible depuis le planning.
- SMS prêts mais désactivés : port `EnvoiSms` du kit avec fournisseurs Brevo et téléphone Android (SMS Gateway for Android), choisis par `SMS_FOURNISSEUR` ; confirmation, rappel, déplacement et annulation envoyés aussi par SMS une fois activés.
- Kit et site : remise par véhicule supplémentaire réglable par formule (Catalogue de l'espace pro, champ `remiseUniteCents`, colonne `prestation.remise_unite_cents`) ; rénovation des phares : 45 € puis 40 € par véhicule supplémentaire, l'option « Deuxième véhicule » est remplacée par le compteur de véhicules. Tests.
- Kit et site : avoirs. Annulation tardive d'un rendez-vous payé en ligne : pas de remboursement, la somme devient un avoir déduit automatiquement du rendez-vous suivant (rendu si celui-ci est annulé ou expire), indiqué dans les mails d'annulation, sur la facture et dans « Mon espace » ; table `customer_credit` et colonne `reservation.credit_used_cents` (migration). Tests.
- Démo : « Désodorisant Perfect Clean » (option et formules).
- Espace pro : nouveau tableau de bord. « Ma journée » (rendez-vous dans l'ordre, itinéraire GPS par rendez-vous et pour toute la tournée, appel, produits à apporter, reste à encaisser, liste « À charger dans le camion »), « Choses à faire » (paiements attendus, rendez-vous à marquer faits, stock bas, facturation à compléter), chiffres (mois en cours comparé au précédent, panier moyen, produits vendus), clients (nouveaux du mois, à relancer après 90 jours). API `/admin/dashboard` enrichie. Tests.
- Site : mode « Modifier le site » pour le pro connecté (bouton en bas à gauche). Crayons ✏️ sur les formules et les options de l'accueil : prix, description, durée, options, mise en avant, remise par véhicule, retrait ; ajout d'une formule dans l'onglet affiché ; formules retirées proposables à nouveau ; changements visibles aussitôt. Tests.
- Kit et site : demande d'avis Google. Bouton « Laisser un avis » dans le mail de facture envoyé quand le rendez-vous passe à « Terminé » ; lien réglé dans Réglages (vide par défaut : rien n'est demandé) ; routes `GET` / `PUT /admin/settings/avis`. Tests.
- Kit et site : créneaux groupés. Les heures juste avant ou juste après un rendez-vous déjà prévu (trajets compris, écart réglable dans Réglages, 30 min par défaut) sont marquées « Conseillé » à la réservation ; bloc `SlotPicker` : props `highlighted`, `highlightLabel`, `highlightHint`. Tests.
- Espace pro : onglet « Clients ». Recherche, tri, total dépensé, visites, dernière visite, prochain rendez-vous, mention « À relancer » ; fiche avec appel, e-mail, panier moyen, carte de fidélité, historique et avoir modifiable ; routes `/admin/clients`. Tests.
- Kit et site : comptabilité simple (module `Comptabilite`). Dépenses ponctuelles ou mensuelles (arrêtables, historique gardé) ; chiffre d'affaires des prestations faites, dépenses et résultat par mois et par année ; onglet « Comptabilité » de l'espace pro ; table `expense` (migration). Tests.
- Site : tout est modifiable sur place pour le pro connecté, crayons ✏️ affichés d'office (plus de bouton « Modifier le site ») : titre et présentation, coordonnées, étapes, réalisations, zone et frais de déplacement, communes, horaires et congés, carte de fidélité, avis, FAQ, pages légales. Rubriques de « Mon site » réutilisées (`RubriquesSite`). Tests.
- Espace pro : catalogue avec aperçu en direct de la carte de la formule à droite pendant la modification (composant `CarteFormule` partagé avec l'accueil). Suivi des demandes : `docs/demandes.md`. Test.
- Espace pro : planning jour et semaine à la hauteur de l'écran, sans défilement (bloc `PlanningView`, prop `fitHeight`) ; « Mon prochain rendez-vous » à côté de « Ma journée » (prestation, adresse, produits, itinéraire, appel). Tests.
- Réservation : bouton « Utiliser ma position » (GPS, adresse la plus proche via la Base Adresse Nationale, route `GET /geo/reverse`, position jamais mise en cache) ; chaque étape suivante, et chaque retour sur une étape, amène le visiteur au bon endroit. Tests.
- Site et kit : « Ajouter à mon agenda » (Google Agenda, fichier .ics Apple / Outlook) sur la page de confirmation et sur chaque rendez-vous à venir de « Mon espace » ; pro : Réglages > « Mon agenda » (abonnement au flux iCal dans Google Agenda, Apple ou Outlook, route `GET /admin/agenda`). Tests.
- Mon espace restructuré : nom en titre, e-mail et téléphone dessous, modifiables (route `PATCH /me`, cas d'usage `ModifierMonCompte`), « Se déconnecter » bien visible, « Zone de danger » (suppression du compte) en pointillés rouges tout en bas. Itinéraire : fenêtre au choix Google Maps ou Waze. Tests.
- Site : crayons de modification en icône seule (rond transparent, libellé lu par les lecteurs d'écran et au survol), placés en haut à droite des cartes, à côté des titres et en haut à droite du bandeau d'accueil.
- Planning : vue semaine au texte resserré (2 lignes au plus, coupé proprement, texte complet au survol, bloc `PlanningView`) ; un clic sur un rendez-vous en semaine ou en mois amène à son détail.
- Espace pro : rubriques dans une colonne fixe à gauche avec icônes (ordinateur), grille de boutons sans défilement (téléphone) ; page plus large.
- Mon espace plus visuel : bandeau de profil sombre aux initiales, coordonnées avec icônes, tuiles « En bref » (prochain rendez-vous, prestations réalisées, fidélité, avoir), bouton « Réserver un nouveau rendez-vous », sections avec icônes. Test.
- Mon espace façon page de réglages : rubriques (titre et explication) et panneaux de lignes avec icône, valeur et « Modifier » à droite ; nom, e-mail et téléphone modifiables ligne par ligne ; « Supprimer le compte » en bas avec un bouton rouge bordé. Icônes au trait (composant `Icone`) à la place des emojis dans tout le site. Tests.
- Site : chaque zone modifiable (haut de page, photo, sections, cartes, pied de page, pages légales) est entourée de pointillés pour le pro, avec son crayon dans le coin en haut à droite (composant `Zone`) ; photo de l'accueil modifiable (rubrique « Photo de l'accueil », champ `accueil.photo`). Test.
- En-tête : lien « Espace pro » pour un compte pro connecté (pastille ambre, distincte des autres liens), mis à jour dès la connexion ou la déconnexion ; retiré de Mon espace. Mon espace moins large, valeurs alignées après l'intitulé. Test.
- Espace pro : catalogue rangé par catégorie, une ligne par formule (prix, durée, options, étiquettes) avec « Modifier » et « Retirer » ; détail d'un rendez-vous en blocs Client, Prestation et Paiement (à encaisser sur place mis en avant), actions en bas. Styles « réglages » partagés (`components/Reglages`). Tests.
- En-tête réordonné : logo, liens, « Réserver », puis téléphone, « Espace pro » (pro), « Mon espace » en pastille avec icône et thème tout à droite ; libellés remplacés par les icônes sur écran moyen et téléphone. Tests.
- Produits : grille de cartes dans l'espace pro (photo, catégorie, prix, stock − / +, modifier, retirer, supprimer), catégorie libre (colonne `catalog_product.category`, migration), suppression définitive (`DELETE /admin/catalog/produits/{id}/definitif`), filtres par catégorie et par nom (aussi dans le Catalogue). Côté client : « Il en reste N » et « Épuisé ». Tests.
- Détail d'un rendez-vous en fiche compacte (une ligne par information), contact (Appeler, Écrire, Itinéraire) tout en bas ; réservation pré-remplie pour un client connecté (modifiable) ; Mon espace plus étroit ; en-tête allégé. Tests.
- Espace pro : onglet « Historique » (une ligne par rendez-vous, tri par date du rendez-vous ou de réservation, filtres par période, statut et nom, fiche au clic) ; date de prise du rendez-vous enregistrée (colonne `reservation.created_at`, migration ; `createdAt` dans le planning). Tests.
- Espace pro, Clients : tri (nom A→Z / Z→A, dépensé, visites, dernière visite, prochain rendez-vous), filtres rapides avec compteurs (à relancer, rendez-vous à venir, fidèles, nouveaux), résumé de la sélection, lignes avec initiales et étiquettes. Test.
- Kit et site : ordre des formules, des options et des produits par glisser-déposer dans l'espace pro (bloc `SortableList` : souris, appui long au doigt, flèches au clavier avec annonce), appliqué au site et à la réservation ; route `PUT /admin/catalog/ordre`, position des options (colonne `catalog_option.position`, migration). Tests.
- Accueil : section « Avis clients » masquée pour les visiteurs tant qu'aucun avis réel n'est publié (visible pour le pro, avec son crayon et une explication). Tests.
- Catalogue : chaque option affiche les formules qui la proposent ; filtre par catégorie appliqué aux options (ordre changé entre elles seulement) ; cases d'options du formulaire avec prix et description. Test.
- Catalogue : dans la fiche d'une formule, options cochées en haut et réordonnables (glisser-déposer) ; la réservation affiche les options de la formule dans cet ordre. Test.
- Docs : liste « À faire » dans `docs/demandes.md` (facturation électronique : plateforme agréée gratuite, calendrier, branchement du site ; informations à fournir ; serveur ; idées) et case `feature/facturation-electronique` dans le plan.
- Kit et site : relance automatique par e-mail des clients absents (cas d'usage `RelancerClients`, mail `customer_reminder`, une fois par période d'absence, en journée, désactivée par défaut), réglage dans Réglages, désinscription par lien signé (page `/desinscription`, route `POST /relance/desinscription`) ; lancée par la tâche cron existante. Tests.
- Suppression du compte client : avertissement de ce qui sera perdu (avoir, tampons de fidélité) avant confirmation ; anonymisation des anciens rendez-vous (adresse, position, précisions, données métier), factures conservées. Tests.
- E-mails refaits : mise en page professionnelle (logo, titre, aperçu, encadré récapitulatif, boutons compatibles avec toutes les messageries, pied de page), dates en toutes lettres (filtres `date_longue`, `jour_long`), objets plus précis ; réponse des clients dirigée vers l'adresse du pro. Tests.
- Démo : mentions légales de démonstration (responsable Baptiste Sandoz, SIRET et adresse fictifs signalés comme tels) ; vendeur des factures de démonstration rempli par `detailing:demo:charger` sans écraser les saisies. Boutons d'appel réduits au numéro (libellé complet pour les lecteurs d'écran). Tests.
- Site plus dynamique et sobre : apparitions au défilement (`Apparitions`, attribut `data-apparition`), entrée du haut de page, points forts en pastilles, étapes en parcours numéroté, titres soulignés, comparateur avant / après (`AvantApres`), relief au survol ; rien de tout cela si « moins d'animations ».
- En-tête minimal : logo, Réserver, téléphone, thème et menu ☰ à toutes les tailles d'écran ; liens (Prestations, Fidélité, Pro, Mon espace, Espace pro) dans un menu déroulant refermé par Échap, un lien ou un clic ailleurs ; styles de l'en-tête réécrits.
- Accueil : arrivée animée sobre (titre mot par mot, photo en lent zoom arrière, points forts un à un, une impulsion sur « Réserver un créneau »), coupée si moins d'animations.
- Bouton « Installer l'application » dans le menu : invitation du navigateur (Android, ordinateur) ou aide pas à pas (iPhone), masqué une fois le site installé.
- « Installer l'application » réservé au compte pro (absent du menu des clients).
- L'application installée s'ouvre sur l'Espace pro (raccourcis : Espace pro, Site public, Réserver) ; service worker v6.
- Itinéraire : icône de trajet sur le bouton, logos Google Maps et Waze dans la fenêtre de choix.
- Encaisser sur place : moyen noté (carte au terminal, espèces, virement, chèque) ou QR code Stripe payé par le client sur son téléphone ; rendez-vous terminé, facture « réglés sur place par … », recettes par moyen dans Comptabilité, page /paiement-recu (migration Version20261113230000).
- Documentation : deux vidéos de présentation (clients, artisans) livrées hors dépôt.
- Accueil : vidéo de présentation sous « Comment ça marche » (aperçu, chargement au clic) ; déploiement : vidéos envoyées à part, seulement si leur taille change.
- Vidéo de l'accueil : lecture automatique sans son et en boucle à l'écran, pause hors de l'écran (composant VideoAuto).
- Formule complète (formule combinée) : une formule intérieur + une extérieur au choix, remise de 15 €, options des deux et de la formule (rénovation des phares) ; catalogue, devis, réservation, facture, planning et espace pro (migration Version20261114100000).
- Abonnements : offres du pro (prestation comprise, rythme, prix), souscription et résiliation dans Mon espace, prélèvement Stripe à chaque période, une prestation par période déduite à la réservation, onglet pro « Abonnements », prélèvements en comptabilité (migration Version20261114120000).
- Accueil : clip de 3 s (nettoyage, libre de droits Coverr) à la place de la photo du camion, joué une fois puis arrêté sur la dernière image ; test des horaires à date fixe.
- Accueil façon reel : clip plein écran (portrait / paysage), texte révélé par-dessus à la fin du clip (HeroAccueil.module.css).
- Accueil piloté par le défilement (comme le reel) : habitacle nettoyé par une barre de lumière, phare rénové, puis texte ; photos avant / après réelles (HeroDefilement) ; clip vidéo retiré.
- Accueil : vidéo pilotée par le défilement (titres par étape, panneau « Réserver » à la fin), réglages dans data/heroVideo.ts ; consignes de génération par IA dans docs/video-ia.md ; version avant / après retirée.
- docs/video-ia.md : consignes de génération en français.
- Accueil : scénario en images IA piloté par le défilement (boue, mousse qui coule, rinçage par une barre de lumière, zoom, garage doré, puis panneau Réserver) ; réglages dans data/heroScenes.ts ; vidéo provisoire retirée.
- Accueil : lecture automatique du scénario à l'arrivée (~15 s, pauses sur chaque image), arrêtée au moindre geste ; remonter le rejoue à l'envers.
- Accueil : scénario automatique en ~4 s d'un seul mouvement, textes en haut à gauche, voile léger, panneau Réserver retiré (boutons sous le texte).
- Accueil : scénario en 6 s, textes dans le coin en haut à gauche, plus compacts.
- Accueil : voiture fixe (images recadrées au même endroit, sans zoom), surtitre sur une ligne, titres sans chevauchement, panneau Réserver à droite menant au planning avec la formule cochée (?formule=…&etape=creneau).
- Accueil : recul progressif sur l'image du garage jusqu'à son cadrage d'origine.
- Accueil : nouvelle image « voiture propre », identique à la voiture boueuse (même cadrage), alignée.
- Accueil : nouvelle image du garage (même voiture), point de recul recalé.
- Accueil : texte dans une carte sombre, nouveau texte par défaut centré sur le lavage Perfect Clean ; cadre de la voiture abaissé sur téléphone.
- En-tête pleine largeur (logo et boutons dans les coins), boutons modernisés, slogan « L’éclat du neuf, livré chez vous. », surtitre dans la carte ; réservation depuis l'accueil : options proposées avant le créneau.
- Accueil : scène jouée une seule fois par chargement, figée sur l'image finale ensuite (plus de retour en arrière au défilement).
- Accueil : scène « L'intérieur, avant et après », juste après la vidéo (`SceneInterieur`, réglages dans `data/sceneInterieur.ts`, images `public/scenes/interieur-*.jpg`).
  - La section reste à l'écran pendant qu'on fait défiler, et les quatre images (créées par IA) glissent vers la gauche : portière sale, habitacle sale, habitacle propre, portière propre.
  - Chaque image a son grand titre (« Avant. », « Miettes, poussière, déchets. », « Après. », « Comme au premier jour. »), avec une fine barre d'avancement.
  - En mode « moins d'animations » ou en mode modification : une rangée d'images à faire glisser.
  - Texte de remplacement sur chaque image. Tests.
- Accueil : la scène de l'intérieur devient interactive (remplace le défilement vers la gauche).
  - Approche : la portière sale grossit vers son ouverture, jusqu'à l'habitacle sale.
  - Arrêt : le défilement s'arrête. La souris devient un chiffon (`public/scenes/chiffon.png`), et seul ce qu'il touche devient propre (au doigt sur téléphone).
  - Un nouveau coup de molette (ou le bouton « Tout nettoyer et continuer », ou la flèche vers le bas) : le chiffon finit tout seul, en allers-retours de gauche à droite du haut vers le bas, comme sur une vitre. La vue ressort ensuite par la portière, propre, toute seule.
  - En remontant, le chemin se rejoue à l'envers et l'habitacle se resalit.
  - L'élan de la molette ou du pavé tactile ne termine pas le nettoyage tout seul : il faut une courte pause, puis un nouveau geste.
  - Jouée pour tout le monde, pro connecté compris. En mode « moins d'animations » : même scène, sans zoom (fondu enchaîné) et sans défilement automatique à la sortie. Le comparateur avant / après de secours est retiré : Baptiste ne voyait que lui (pro connecté ou animations coupées dans Windows).
  - Fin du nettoyage : premier passage du chiffon de droite à gauche.
- Boutons plus sobres, couleurs gardées.
  - Le bouton principal reste bleu plein : coins peu arrondis (8 px), écriture moyenne, liseré un peu plus sombre, plus d'enfoncement au clic.
  - Les boutons secondaires (« Choisir », « Voir… ») sont transparents, à contour fin, et prennent la couleur du texte autour.
  - Le téléphone garde son vert, en transparent avec contour et icône verts (`.btn--tel`, variable `--brand-tel`) : en-tête, haut de l'accueil, « Appeler » de l'espace pro.
  - Kit : réglages `--bs-button-radius` et `--bs-button-border` du bloc `Button`, en pilule par défaut ; la démo les règle à 8 px et 1 px.
  - Logique pure testée : `etatScene`, `trajetVitre`, `pointDuTrajet`, `cadrageCouvrant`.
- Scène de l'intérieur : consigne du chiffon plus discrète (texte court, bouton « Passer » bordé, barre sur une ligne).
- Accueil : encart « Professionnels » (flottes, utilitaires) menant au formulaire de devis, et lien depuis le panneau « Réserver votre lavage ».
- Encart « Professionnels » de l'accueil en rouge (fond pâle, icône et bouton rouges), sans liseré bleu.
- Scène de l'intérieur : chiffon agrandi, fin automatique en 3 passages rapides, sortie toute seule une fois l'habitacle nettoyé à la main.
- Page Professionnels en environnement rouge (en-tête avec icône camion et accès direct au devis, formulaire et boutons rouges).
- Planning pro : trajet hachuré avant chaque rendez-vous et heure de départ dans le détail (API : `trajetMinutes` ; kit : option `before` du bloc PlanningView).

### Corrigé
- Kit front : vocabulaire métier retiré des blocs et de leurs tests (`ChoiceChips`, `PriceSummary`, `Stepper`), conformément à la règle « aucun métier dans packages/ ».
- Réservation : deux plages d'ouverture qui se chevauchent ne produisent plus de créneaux en double.
- Réservation : un pas de créneau nul ne fait plus tourner le calcul à l'infini, une vitesse nulle ne provoque plus de division par zéro (refusés à la création des règles et de la zone).
- Site detailing : nom du projet synchronisé dans `package-lock.json` ; import de `vite.config.ts` avec son extension dans `vitest.config.ts` (avertissement Vite).
- Kit back : types des tableaux renvoyés précisés pour PHPStan niveau 8 (`ExporterDonnees`, `ListerCreneaux` → `list<TimeRange>`, `ListerJoursDisponibles` → dates `Y-m-d`, `PaymentGateway` → `{sessionId, url}` et événement décodé).
- API detailing : CORS avec `allow_credentials` (le front envoie le cookie de renouvellement de session).
- Site detailing : la redirection vers HTTPS du `.htaccess` n'était jamais atteinte (placée après la réécriture des routes) ; en-têtes de sécurité et cache long des fichiers du build ajoutés.
- Kit back : le cache de production ne se construisait pas (« Cannot generate lazy ghost » : Doctrine ne peut pas créer de proxy pour une entité `final`) ; `final` retiré de `OpeningHour`, `Unavailability`, `Category`, `Option`, `AbonnementPush`. La CI construit maintenant le cache de production de l'API.
- Déploiement : sans secrets FTP, le workflow échouait (« Input required and not supplied: server ») ; il vérifie maintenant la configuration et ignore l'envoi avec un avertissement listant les secrets manquants.
- Déploiement : l'envoi FTP de l'API fichier par fichier (des milliers de fichiers de `vendor`) durait plus d'une heure ; l'API part maintenant en une seule archive `api.zip`, décompressée sur le serveur par `deploy/apres-envoi.sh` (ancien code remplacé, `.env.local` et `var/` conservés).
- Un serveur de mail en panne ou mal configuré ne provoque plus d'erreur 500 à la réservation : l'échec est journalisé. Documentation : hôte SMTP o2switch = nom du serveur (certificat valide).
- Accueil et pages des communes : les liens « Nettoyage voiture <commune> » (liste de mots-clés) deviennent une phrase avec le nom des communes en lien.
- Style : plus d'encadrés à barre de couleur sur le côté (résultat de la carte de zone, message de la carte de fidélité, options d'une formule, produits) ; résultat de la carte avec le prix du déplacement en grand.
- Déplacement d'un rendez-vous de plusieurs véhicules : durée recalculée pour tous les véhicules.
- Créneaux : le battement réglé (rangement) s'applique aussi après les rendez-vous déjà pris (avant, seulement avant eux) : avec 30 min, un rendez-vous 08:00–09:30 laisse le suivant à 10:00, trajet en plus ; battement par défaut porté à 30 min.
- Réservation guidée : le défilement automatique en attente s'arrête quand on quitte la page (erreur après la fin des tests sur la CI).
- Carte de la zone sur téléphone : indication « Utilisez deux doigts pour déplacer la carte » quand on la glisse avec un seul doigt (un doigt fait défiler la page).
- Déploiement : envoi FTPS avec lftp (certificat vérifié) au lieu de FTP-Deploy-Action, qui échouait avec « tls_process_new_session_ticket: length mismatch ».
- Déploiement : erreur « certificate issuer is unknown » de lftp. Le serveur FTPS d'o2switch n'envoie pas les certificats intermédiaires Let's Encrypt (YR1, Root YR) ; la chaîne est reconstituée (`.github/chaine-ftps.sh`) et contrôlée jusqu'à une racine reconnue, la vérification du certificat reste active.
- Déploiement : erreur « gnutls_record_recv: Error in parsing » de lftp sur le canal de données en TLS 1.3 ; envoi forcé en TLS 1.2 (toujours chiffré, certificat vérifié).
- Réservation : « « lastname » est obligatoire » au paiement. Le formulaire envoie « Nom et prénom » en un seul champ, le nom de famille est désormais facultatif pour l'API. Test.
- Déploiement : lftp envoyait le site et l'API dans des dossiers commençant par un guillemet (« "demo.bsandoz.fr ») ; chemin transmis sans guillemets.
- Déploiement : page sans mise en forme si elle était ouverte pendant l'envoi (CSS pas encore arrivé, gardé en cache). Fichiers CSS/JS envoyés avant les pages HTML ; cache hors-ligne (service worker) passé en v5 pour effacer les copies ratées.
- Site : le crayon « Modifier » d'une carte de prestation ouvrait la réservation (la carte entière est un lien) ; lien désactivé pour le pro.
- Navigation : en ouvrant une page (ex. « Pro »), on pouvait arriver en bas de page ; retour tout en haut à chaque clic, même vers la page déjà ouverte (le bouton « Retour » garde la position). Test.
- Créneaux : heures proposées décalées du temps de trajet (8 h 05, 8 h 35…). Les arrivées suivent désormais la grille du pas depuis l'ouverture (8 h 00, 8 h 30…) ; le trajet vers le premier rendez-vous se fait avant l'ouverture, il reste compté entre deux rendez-vous (`CreneauCalculator`). Tests.
- En-tête sur téléphone : la barre passait sur deux lignes ; « Mon espace » et « Espace pro » rejoignent le menu.
- Téléphone : plus de jeu horizontal (champs 16 px sur écran tactile contre le zoom de l'iPhone, overflow-x: clip, filtres contenus à 375 px, en-tête resserré à 320 px).
- Accueil : cartes de formules invisibles quand le mode édition s'active après le chargement (marque d'apparition en attribut data-vu au lieu d'une classe).
- Vidéo de l'accueil : durée corrigée (30 s au lieu de 6 min 55), fichier allégé (3 Mo) et renommé pour ne pas resservir l'ancien.
- Accueil : le clip s'affiche même quand une photo a été choisie avec le crayon (elle sert d'image fixe si moins d'animations).
- Accueil : lecture du clip demandée explicitement au chargement (autoplay pas toujours appliqué à une vidéo ajoutée après coup).
- Accueil : la lecture automatique repart du haut même après un rechargement (le navigateur remettait la page plus bas) ; défilement compatible Safari.
- Accueil : le scénario se joue aussi pour le pro connecté (il passait directement à l'image finale en mode modification).
- Accueil sur téléphone : voiture entière dans un cadre paysage au lieu d'une tranche recadrée ; surtitre qui reste à l'écran.
- Scène de l'intérieur sur téléphone : impossible de remonter pendant le nettoyage ; un glissé vers le bas fait désormais remonter la page.
- Scène de l'intérieur sur téléphone : geste pour remonter trop sensible ; il faut maintenant un long glissé presque vertical vers le bas.
- Accueil en ligne : les anciens textes enregistrés masquaient « L’éclat du neuf, livré chez vous. » ; migration qui remet les nouveaux surtitre, titre et introduction.
- Planning pro : rendez-vous en double (paiement en ligne abandonné encore affiché après la fin du blocage) ; bande de trajet illisible pour un trajet court.
