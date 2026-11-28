/**
 * Entreprise de couverture FICTIVE, pour montrer un site d'artisan couvreur (démonstration de Baptiste Sandoz).
 * Baptiste Sandoz n'est pas couvreur : le site le dit partout (bandeau, pied de page, mentions légales). Téléphone dans
 * une tranche réservée à la fiction par l'Arcep, e-mail en example.com (domaine réservé), adresse marquée « fictive ».
 * Aucun avis ni chiffre inventé. Les règles citées (garanties, TVA, urbanisme) sont celles du droit français.
 */
import { photos, type Photo } from './photos';

export const entreprise = {
  nom: 'Sandoz Couverture',
  metier: 'Couvreur – zingueur',
  slogan: 'Couverture, zinguerie et rénovation de toiture',
  bandeau: 'Site fictif, réalisé pour démonstration par Baptiste Sandoz, développeur web. Baptiste Sandoz n’est pas couvreur : aucun devis ni chantier n’est proposé ici.',
  createurLien: 'https://bsandoz.fr',
  telephone: '03 53 01 42 18',
  telephoneLien: 'tel:+33353014218',
  email: 'contact@sandoz-couverture.example.com',
  adresse: '8 rue de l’Exemple',
  ville: '80100 Abbeville',
  adresseNote: 'adresse fictive',
  horaires: 'Du lundi au vendredi, 8 h – 18 h · samedi matin sur rendez-vous',
};

export const menu = [
  { ancre: 'services', libelle: 'Services' },
  { ancre: 'realisations', libelle: 'Avant / après' },
  { ancre: 'neuf-ancien', libelle: 'Neuf ou ancien' },
  { ancre: 'garanties', libelle: 'Garanties' },
  { ancre: 'faq', libelle: 'Questions' },
  { ancre: 'devis', libelle: 'Devis gratuit' },
];

/** Haut de page : toit sale → mousse de traitement → rinçage → toit propre. Durées en millisecondes. */
export const hero = {
  surtitre: 'Couvreur à Abbeville et en baie de Somme',
  titre: 'Votre toit, comme au premier jour.',
  introduction: 'Démoussage, réparation, rénovation complète ou couverture neuve : un artisan couvreur qui vient voir votre toit, vous explique ce qu’il a vu et vous remet un devis clair.',
  points: ['Devis gratuit sous 48 h', 'Garantie décennale', 'Chantier propre, photos avant / après'],
  boutonDevis: 'Demander un devis gratuit',
  rejouer: 'Revoir le nettoyage',
  etapes: [
    { de: 0, a: 0.16, texte: 'Avant.' },
    { de: 0.2, a: 0.48, texte: 'Traitement\nanti-mousse.' },
    { de: 0.52, a: 0.84, texte: 'Rinçage.' },
  ],
  /** Moments de l'animation (parts de 0 à 1) et durée totale. */
  moments: { traitement: [0.18, 0.46], rincage: [0.52, 0.84], final: 0.86 } as const,
  dureeMs: 6500,
  images: { sale: photos.heroSale, propre: photos.heroPropre },
};

export const engagements = [
  { titre: 'Devis gratuit et détaillé', texte: 'Visite sur place, photos de votre toit, puis un devis poste par poste sous 48 heures.' },
  { titre: 'Assurance décennale', texte: 'Attestation jointe à chaque devis, comme l’exige la loi.' },
  { titre: 'Chantier sécurisé', texte: 'Échafaudage ou ligne de vie, bâchage si besoin, abords protégés.' },
  { titre: 'Chantier rendu propre', texte: 'Gravats évacués, gouttières vidées, photos avant / après remises.' },
];

export interface Service {
  titre: string;
  texte: string;
  points: string[];
}

export const services = {
  surtitre: 'Ce que nous faisons',
  titre: 'Nos services',
  liste: [
    {
      titre: 'Démoussage et traitement',
      texte: 'La mousse retient l’humidité, soulève les tuiles et bouche les gouttières.',
      points: ['Brossage et nettoyage à pression adaptée au matériau', 'Traitement anti-mousse et anti-lichen', 'Hydrofuge en option', 'Nettoyage des gouttières'],
    },
    {
      titre: 'Réparation et recherche de fuite',
      texte: 'Une tache au plafond, une tuile cassée après un coup de vent : on trouve la cause.',
      points: ['Remplacement de tuiles et d’ardoises', 'Faîtage, rives et solins refaits', 'Bâchage en urgence après tempête', 'Rapport photo pour votre assurance'],
    },
    {
      titre: 'Rénovation de toiture',
      texte: 'Quand la couverture arrive en fin de vie, on la refait sans toucher à ce qui est sain.',
      points: ['Dépose et repose de la couverture', 'Liteaux et écran de sous-toiture neufs', 'Remplacement de pièces de charpente', 'Isolation par l’extérieur (sarking)'],
    },
    {
      titre: 'Couverture neuve',
      texte: 'Pour une construction ou une extension, de la charpente posée jusqu’au dernier faîtage.',
      points: ['Tuiles mécaniques, tuiles plates, ardoises naturelles', 'Écran de sous-toiture et ventilation', 'Fenêtres de toit', 'Coordination avec le charpentier et le maçon'],
    },
    {
      titre: 'Zinguerie',
      texte: 'L’eau doit partir vite et loin des murs.',
      points: ['Gouttières et descentes en zinc ou alu', 'Chéneaux et noues', 'Habillage de cheminée', 'Bandeaux et rives'],
    },
    {
      titre: 'Entretien régulier',
      texte: 'Un passage tous les deux ou trois ans évite la plupart des grosses réparations.',
      points: ['Contrôle visuel complet, photos à l’appui', 'Tuiles recalées et remplacées', 'Gouttières débouchées', 'Conseils sur les travaux à prévoir'],
    },
  ] satisfies Service[],
};

export interface Realisation {
  titre: string;
  lieu: string;
  description: string;
  travaux: string[];
  avant: Photo;
  apres: Photo;
}

export const realisations = {
  surtitre: 'Réalisations',
  titre: 'Avant / après',
  intro: 'Faites glisser le curseur pour comparer.',
  avertissement: 'Exemples fictifs : les photos « avant » ont été retouchées pour la démonstration (mousse ajoutée sur des photos libres de droits).',
  liste: [
    {
      titre: 'Maison ancienne en pierre',
      lieu: 'Exemple fictif',
      description: 'Tuiles anciennes envahies par la mousse sur les deux pans et l’appentis.',
      travaux: ['Démoussage manuel et nettoyage', 'Traitement anti-mousse', 'Tuiles cassées remplacées par des tuiles de réemploi'],
      avant: photos.ancienneAvant,
      apres: photos.ancienneApres,
    },
    {
      titre: 'Toit d’ardoises',
      lieu: 'Exemple fictif',
      description: 'Mousse installée dans les recouvrements des ardoises, côté nord.',
      travaux: ['Brossage des ardoises une à une', 'Traitement anti-mousse et anti-lichen', 'Crochets d’ardoise remplacés'],
      avant: photos.ardoiseAvant,
      apres: photos.ardoiseApres,
    },
  ] satisfies Realisation[],
};

export interface Etape {
  titre: string;
  texte: string;
}

export const neufAncien = {
  surtitre: 'Votre maison',
  titre: 'Maison neuve ou maison ancienne',
  neuve: {
    titre: 'Maison neuve',
    intro: 'Une couverture neuve se joue dans les détails cachés : ventilation, écran, fixations. Nous suivons les règles de l’art (DTU) et le calendrier de votre chantier.',
    photo: photos.chantierVelux,
    etapes: [
      { titre: 'Réception de la charpente', texte: 'Contrôle des pentes et de l’aplomb avant de couvrir.' },
      { titre: 'Écran de sous-toiture', texte: 'Pare-pluie respirant, contre-liteaux pour ventiler.' },
      { titre: 'Liteaux et couverture', texte: 'Tuiles ou ardoises fixées selon l’exposition au vent.' },
      { titre: 'Zinguerie et finitions', texte: 'Faîtage, rives, gouttières, fenêtres de toit.' },
    ] satisfies Etape[],
  },
  ancienne: {
    titre: 'Maison ancienne',
    intro: 'Sur un toit ancien, on garde ce qui est sain et on respecte les matériaux d’origine : tuiles de terre cuite, ardoises naturelles, charpente en chêne.',
    photo: photos.renovation,
    etapes: [
      { titre: 'Diagnostic', texte: 'État des tuiles, des liteaux et de la charpente, photos à l’appui.' },
      { titre: 'Réparer ou refaire', texte: 'Remaniage partiel quand c’est possible, réfection complète si besoin.' },
      { titre: 'Isoler', texte: 'Profiter de la réfection pour isoler la toiture par l’extérieur.' },
      { titre: 'Démarches', texte: 'Déclaration préalable en mairie si l’aspect du toit change.' },
    ] satisfies Etape[],
  },
};

export const deroule = {
  surtitre: 'Comment ça se passe',
  titre: 'Du premier appel à la fin du chantier',
  etapes: [
    { titre: 'Votre demande', texte: 'Par le formulaire ou par téléphone. Ajoutez des photos si vous en avez.' },
    { titre: 'La visite', texte: 'Gratuite. On monte voir le toit et on vous montre les photos.' },
    { titre: 'Le devis', texte: 'Sous 48 heures, détaillé poste par poste, sans frais cachés.' },
    { titre: 'Le chantier', texte: 'Date fixée ensemble, voisins prévenus, abords protégés.' },
    { titre: 'La réception', texte: 'Visite de fin de chantier avec vous, photos avant / après, facture.' },
  ] satisfies Etape[],
};

export const garanties = {
  surtitre: 'Vos garanties',
  titre: 'Garanties, assurances et aides',
  liste: [
    { titre: 'Garantie décennale', texte: 'Dix ans après la réception, pour les dommages qui touchent la solidité de l’ouvrage ou le rendent inhabitable, comme une infiltration (articles 1792 et suivants du code civil).' },
    { titre: 'Garantie biennale', texte: 'Deux ans pour le bon fonctionnement des équipements qui peuvent être démontés, comme une fenêtre de toit (article 1792-3 du code civil).' },
    { titre: 'Parfait achèvement', texte: 'Pendant un an après la réception, les défauts signalés sont repris (article 1792-6 du code civil).' },
    { titre: 'Assurance sur le devis', texte: 'Le nom de l’assureur et la zone couverte figurent sur chaque devis et chaque facture, comme l’impose la loi depuis 2014.' },
    { titre: 'TVA réduite', texte: 'Logement de plus de deux ans : TVA à 10 % sur les travaux d’entretien et de rénovation, 5,5 % sur les travaux de rénovation énergétique comme l’isolation.' },
    { titre: 'Aides à l’isolation', texte: 'Sous conditions et avec un artisan RGE, l’isolation de la toiture peut être aidée. Renseignez-vous sur france-renov.gouv.fr avant de signer.' },
  ],
  note: 'Entreprise fictive : assureur, numéro de SIRET et qualifications ne sont pas renseignés.',
};

export const zone = {
  surtitre: 'Où nous intervenons',
  titre: 'Abbeville, la baie de Somme et le Vimeu',
  texte: 'Près de la mer, l’air humide et les embruns font pousser la mousse plus vite : un entretien régulier protège votre toit. Nous intervenons dans un rayon d’environ 40 km autour d’Abbeville.',
  communes: ['Abbeville', 'Saint-Valery-sur-Somme', 'Le Crotoy', 'Rue', 'Cayeux-sur-Mer', 'Friville-Escarbotin', 'Pont-Remy', 'Ailly-le-Haut-Clocher', 'Gamaches', 'Fort-Mahon-Plage'],
};

export const avis = {
  surtitre: 'Ils nous ont fait confiance',
  titre: 'Avis clients',
  texte: '[à compléter] : les avis Google réels de l’entreprise s’afficheront ici. Aucun avis n’est inventé sur ce site de démonstration.',
};

export const faq = {
  surtitre: 'Questions fréquentes',
  titre: 'Vos questions',
  liste: [
    { q: 'Le devis est-il vraiment gratuit ?', r: 'Oui. La visite et le devis sont gratuits et ne vous engagent à rien.' },
    { q: 'Tous les combien faut-il démousser un toit ?', r: 'Cela dépend de l’exposition : en bord de mer ou sous des arbres, la mousse revient plus vite. Un contrôle tous les deux ou trois ans permet de traiter avant que la mousse ne s’installe.' },
    { q: 'Le nettoyage abîme-t-il les tuiles ?', r: 'Pas si la pression est adaptée au matériau. Les tuiles anciennes et les ardoises sont brossées à la main, sans jet puissant.' },
    { q: 'Faut-il une autorisation pour refaire mon toit ?', r: 'Si l’aspect change (matériau, couleur, fenêtre de toit ajoutée), une déclaration préalable est à déposer en mairie. Près d’un monument historique, l’avis de l’architecte des Bâtiments de France est demandé.' },
    { q: 'Intervenez-vous en urgence ?', r: 'Oui, pour une fuite ou après une tempête : mise hors d’eau provisoire (bâche), puis devis pour la réparation définitive.' },
    { q: 'Combien de temps dure une réfection complète ?', r: 'Selon la surface et la météo, de quelques jours à deux ou trois semaines. Le planning est fixé dans le devis.' },
  ],
};

export const piedDePage = {
  realisation: 'Site fictif réalisé par Baptiste Sandoz, développeur web',
};
