/**
 * Entreprise de couverture FICTIVE, pour montrer un site d'artisan couvreur (démonstration de Baptiste Sandoz).
 * Baptiste Sandoz n'est pas couvreur : le site le dit partout (bandeau, pied de page, mentions légales). Téléphone dans
 * une tranche réservée à la fiction par l'Arcep, e-mail en example.com (domaine réservé), adresse marquée « fictive ».
 * Aucun avis ni chiffre inventé. Les règles citées (garanties, TVA, urbanisme) sont celles du droit français.
 * Textes courts : l'image et l'interaction portent le message, une idée par bloc.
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
  introduction: 'Démoussage, réparation, rénovation ou couverture neuve. Devis gratuit sous 48 heures.',
  points: ['Devis gratuit', 'Garantie décennale', 'Chantier propre'],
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

/** Bande sous le haut de page : quatre promesses, un mot-clé chacune. */
export const engagements = [
  { icone: 'devis', titre: 'Devis gratuit', texte: 'sous 48 h' },
  { icone: 'bouclier', titre: 'Décennale', texte: 'attestation jointe' },
  { icone: 'casque', titre: 'Chantier sécurisé', texte: 'échafaudage, bâche' },
  { icone: 'balai', titre: 'Chantier propre', texte: 'photos avant / après' },
] as const;

export interface Service {
  titre: string;
  texte: string;
  photo: Photo;
}

export const services = {
  surtitre: 'Ce que nous faisons',
  titre: 'Du démoussage au toit neuf',
  liste: [
    { titre: 'Démoussage', texte: 'Brossage, traitement anti-mousse, hydrofuge.', photo: photos.nettoyage },
    { titre: 'Rénovation', texte: 'On refait ce qui est usé, on garde ce qui est sain.', photo: photos.renovation },
    { titre: 'Couverture neuve', texte: 'Tuiles, ardoises, écran et fenêtres de toit.', photo: photos.chantierVelux },
    { titre: 'Réparation et fuite', texte: 'Tuile cassée, infiltration, bâchage d’urgence.', photo: photos.poseTuiles },
    { titre: 'Zinguerie', texte: 'Gouttières, chéneaux, descentes.', photo: photos.ardoiseApres },
    { titre: 'Entretien', texte: 'Un contrôle tous les deux ou trois ans.', photo: photos.ancienneApres },
  ] satisfies Service[],
};

export interface Realisation {
  titre: string;
  travaux: string;
  avant: Photo;
  apres: Photo;
}

export const realisations = {
  surtitre: 'Réalisations',
  titre: 'Avant / après',
  consigne: 'Faites glisser le curseur.',
  avertissement: 'Exemples fictifs : les photos « avant » ont été retouchées pour la démonstration.',
  liste: [
    { titre: 'Maison ancienne', travaux: 'Démoussage, traitement, tuiles remplacées', avant: photos.ancienneAvant, apres: photos.ancienneApres },
    { titre: 'Toit d’ardoises', travaux: 'Brossage, traitement anti-mousse et anti-lichen', avant: photos.ardoiseAvant, apres: photos.ardoiseApres },
  ] satisfies Realisation[],
};

export interface Etape {
  titre: string;
  texte: string;
}

export interface Chantier {
  id: string;
  onglet: string;
  phrase: string;
  photo: Photo;
  etapes: Etape[];
}

export const neufAncien = {
  surtitre: 'Votre maison',
  titre: 'Neuf ou ancien, deux métiers',
  chantiers: [
    {
      id: 'neuve',
      onglet: 'Maison neuve',
      phrase: 'Tout se joue dans ce qu’on ne voit plus : ventilation, écran, fixations.',
      photo: photos.chantierVelux,
      etapes: [
        { titre: 'Charpente', texte: 'pentes et aplomb contrôlés' },
        { titre: 'Écran', texte: 'pare-pluie respirant' },
        { titre: 'Couverture', texte: 'fixée selon le vent' },
        { titre: 'Finitions', texte: 'faîtage, rives, gouttières' },
      ],
    },
    {
      id: 'ancienne',
      onglet: 'Maison ancienne',
      phrase: 'On respecte les matériaux d’origine : terre cuite, ardoise, chêne.',
      photo: photos.renovation,
      etapes: [
        { titre: 'Diagnostic', texte: 'photos à l’appui' },
        { titre: 'Réparer', texte: 'ou refaire si besoin' },
        { titre: 'Isoler', texte: 'par l’extérieur' },
        { titre: 'Démarches', texte: 'déclaration en mairie' },
      ],
    },
  ] satisfies Chantier[],
};

export const deroule = {
  surtitre: 'Comment ça se passe',
  titre: 'Cinq étapes, zéro surprise',
  etapes: [
    { titre: 'Demande', texte: 'formulaire ou appel' },
    { titre: 'Visite', texte: 'gratuite, sur le toit' },
    { titre: 'Devis', texte: 'détaillé, sous 48 h' },
    { titre: 'Chantier', texte: 'date fixée ensemble' },
    { titre: 'Réception', texte: 'photos avant / après' },
  ] satisfies Etape[],
};

/** Garanties légales des travaux (code civil) : durées réelles, pas des chiffres inventés. */
export const garanties = {
  surtitre: 'Vos garanties',
  titre: 'Protégé, longtemps',
  durees: [
    { valeur: 10, unite: 'ans', titre: 'Décennale', texte: 'solidité, étanchéité', loi: 'art. 1792 du code civil' },
    { valeur: 2, unite: 'ans', titre: 'Biennale', texte: 'équipements, fenêtres de toit', loi: 'art. 1792-3' },
    { valeur: 1, unite: 'an', titre: 'Parfait achèvement', texte: 'tout défaut signalé est repris', loi: 'art. 1792-6' },
  ],
  plus: [
    'TVA à 10 % en rénovation, 5,5 % pour l’isolation (logement de plus de 2 ans)',
    'Aides à l’isolation possibles : france-renov.gouv.fr',
  ],
  note: 'Entreprise fictive : assureur, SIRET et qualifications non renseignés.',
};

export const zone = {
  surtitre: 'Où nous intervenons',
  titre: 'Abbeville, la baie de Somme et le Vimeu',
  texte: 'Près de la mer, la mousse pousse plus vite. Rayon d’environ 40 km.',
  communes: ['Abbeville', 'Saint-Valery-sur-Somme', 'Le Crotoy', 'Rue', 'Cayeux-sur-Mer', 'Friville-Escarbotin', 'Pont-Remy', 'Ailly-le-Haut-Clocher', 'Gamaches', 'Fort-Mahon-Plage'],
};

export const avis = {
  titre: 'Avis clients',
  texte: '[à compléter] : les avis Google réels s’afficheront ici. Aucun avis n’est inventé.',
};

export const faq = {
  surtitre: 'Questions fréquentes',
  titre: 'Vos questions',
  liste: [
    { q: 'Le devis est-il vraiment gratuit ?', r: 'Oui. La visite et le devis sont gratuits et sans engagement.' },
    { q: 'Tous les combien démousser ?', r: 'Selon l’exposition : en bord de mer ou sous des arbres, la mousse revient plus vite. Un contrôle tous les deux ou trois ans suffit souvent.' },
    { q: 'Le nettoyage abîme-t-il les tuiles ?', r: 'Non, si la pression est adaptée. Tuiles anciennes et ardoises sont brossées à la main.' },
    { q: 'Faut-il une autorisation ?', r: 'Si l’aspect du toit change (matériau, couleur, fenêtre de toit), une déclaration préalable en mairie.' },
    { q: 'Intervenez-vous en urgence ?', r: 'Oui : bâchage provisoire après une tempête ou une fuite, puis devis de réparation.' },
  ],
};

export const piedDePage = {
  realisation: 'Site fictif réalisé par Baptiste Sandoz, développeur web',
};
