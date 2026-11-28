/**
 * Garage FICTIF, pour montrer un site de garagiste haut de gamme avec prise de rendez-vous (démonstration de Baptiste
 * Sandoz). Baptiste Sandoz n'est pas garagiste : le site le dit partout. Tarifs, durées et coordonnées sont fictifs et
 * signalés comme tels. Les règles citées (contrôle technique, garantie constructeur) sont celles du droit en vigueur.
 * Textes courts : une idée par bloc.
 */
import { photos, type Photo } from './photos';

export const garage = {
  nom: 'Maison Sandoz',
  metier: 'Automobiles · Atelier',
  bandeau: 'Site fictif, réalisé pour démonstration par Baptiste Sandoz, développeur web. Baptiste Sandoz n’est pas garagiste : aucun rendez-vous ni devis n’est pris ici.',
  createurLien: 'https://bsandoz.fr',
  telephone: '03 53 01 42 19',
  telephoneLien: 'tel:+33353014219',
  email: 'atelier@maison-sandoz.example.com',
  adresse: '24 avenue de l’Exemple',
  ville: '80000 Amiens',
  adresseNote: 'adresse fictive',
  horaires: [
    { jours: 'Lundi – vendredi', heures: '8 h – 12 h · 13 h 30 – 18 h' },
    { jours: 'Samedi', heures: '8 h 30 – 12 h' },
  ],
};

export const menu = [
  { ancre: 'prestations', libelle: 'Prestations' },
  { ancre: 'reserver', libelle: 'Rendez-vous' },
  { ancre: 'atelier', libelle: 'L’atelier' },
  { ancre: 'devis', libelle: 'Devis' },
  { ancre: 'infos', libelle: 'Infos' },
];

export const hero = {
  surtitre: 'Atelier automobile · Amiens',
  titre: 'L’exigence, jusque dans l’entretien.',
  phrase: 'Entretien, diagnostic et préparation au contrôle technique, toutes marques.',
  reserver: 'Réserver un créneau',
  devis: 'Demander un devis',
  photo: photos.hero,
};

export const signature = ['Pièces d’origine ou équivalentes', 'Garantie constructeur préservée', 'Véhicule de courtoisie', 'Voiturier sur demande'];

export type CategorieId = 'entretien' | 'diagnostic' | 'controle';

export interface Prestation {
  id: string;
  categorie: CategorieId;
  nom: string;
  detail: string;
  /** Durée d'atelier, en minutes : sert à proposer des créneaux assez longs. */
  dureeMin: number;
  /** Prix de départ en centimes (fictif). */
  prixCents: number;
  photo: Photo;
  /** Proposée sur le site (réglable dans l'espace pro). */
  active?: boolean;
}

export const categories: { id: CategorieId; libelle: string }[] = [
  { id: 'entretien', libelle: 'Entretien' },
  { id: 'diagnostic', libelle: 'Diagnostic' },
  { id: 'controle', libelle: 'Contrôle technique' },
];

export const prestations: Prestation[] = [
  { id: 'vidange', categorie: 'entretien', nom: 'Vidange et filtres', detail: 'Huile préconisée, filtres à huile et à air', dureeMin: 60, prixCents: 8900, photo: photos.vidange },
  { id: 'revision', categorie: 'entretien', nom: 'Révision constructeur', detail: 'Selon le carnet, garantie préservée', dureeMin: 120, prixCents: 18900, photo: photos.revision },
  { id: 'freins', categorie: 'entretien', nom: 'Freins', detail: 'Plaquettes, disques, liquide', dureeMin: 90, prixCents: 12900, photo: photos.freins },
  { id: 'pneus', categorie: 'entretien', nom: 'Pneumatiques', detail: 'Montage, équilibrage, géométrie', dureeMin: 60, prixCents: 6900, photo: photos.pneus },
  { id: 'climatisation', categorie: 'entretien', nom: 'Climatisation', detail: 'Contrôle, recharge, désinfection', dureeMin: 60, prixCents: 7900, photo: photos.interieur },
  { id: 'diagnostic', categorie: 'diagnostic', nom: 'Diagnostic électronique', detail: 'Voyant allumé, lecture des défauts', dureeMin: 45, prixCents: 5900, photo: photos.diagnostic },
  { id: 'bilan', categorie: 'diagnostic', nom: 'Bilan complet', detail: 'Avant un achat ou un long trajet', dureeMin: 60, prixCents: 9900, photo: photos.pont },
  { id: 'pre-controle', categorie: 'controle', nom: 'Pré-contrôle technique', detail: 'Les points du contrôle vérifiés avant le passage', dureeMin: 45, prixCents: 3900, photo: photos.pont },
  { id: 'convoyage-ct', categorie: 'controle', nom: 'Passage au contrôle technique', detail: 'Nous conduisons le véhicule au centre agréé', dureeMin: 90, prixCents: 4900, photo: photos.atelier },
];

export const pagePrestations = {
  surtitre: 'Prestations',
  titre: 'Tout l’entretien, une seule adresse',
  noteControle: 'Le contrôle technique lui-même est réalisé par un centre agréé, indépendant des garages. Son tarif s’ajoute.',
  noteTarifs: 'Tarifs et durées fictifs, pour la démonstration.',
  reserver: 'Réserver',
};

export const options = [
  { id: 'courtoisie', nom: 'Véhicule de courtoisie', detail: 'Selon disponibilité', prixCents: 0 },
  { id: 'voiturier', nom: 'Voiturier', detail: 'Prise en charge et retour chez vous', prixCents: 3000 },
];

export const reservation = {
  surtitre: 'Rendez-vous',
  titre: 'Réservez en ligne',
  phrase: 'Choisissez, on s’occupe du reste.',
  etapes: ['Prestations', 'Votre véhicule', 'Date et heure', 'Vos coordonnées'],
  aucunePrestation: 'Choisissez au moins une prestation.',
  autreBesoin: 'Un autre besoin ? Demandez un devis',
  confirmation: {
    titre: 'Votre rendez-vous est noté.',
    texte: 'Sur un vrai site, vous recevriez une confirmation par e-mail et un rappel la veille. Ici, c’est une démonstration : rien n’a été envoyé.',
    voirPro: 'Côté garage, il apparaît déjà dans le planning :',
    lienPro: 'ouvrir l’espace pro',
    nouveau: 'Prendre un autre rendez-vous',
  },
  noteRecap: 'Tarifs fictifs. Règlement à l’atelier, après les travaux.',
};

export const atelier = {
  surtitre: 'L’atelier',
  titre: 'Le soin du détail',
  photo: photos.atelier,
  points: [
    { titre: 'Garantie constructeur préservée', texte: 'Entretenir sa voiture hors réseau ne fait pas perdre la garantie, si le carnet est respecté (règlement européen n° 461/2010).' },
    { titre: 'Un interlocuteur unique', texte: 'Le même technicien vous accueille, vous explique et vous rend votre véhicule.' },
    { titre: 'Rien sans votre accord', texte: 'Un travail imprévu ? Nous vous appelons avant, devis à l’appui.' },
  ],
};

export const devis = {
  surtitre: 'Devis',
  titre: 'Une réparation à chiffrer ?',
  phrase: 'Embrayage, distribution, carrosserie, bruit suspect : décrivez, nous chiffrons.',
  avertissement: 'Formulaire de démonstration : aucune donnée n’est envoyée ni enregistrée.',
  merci: {
    titre: 'Merci, votre demande est prête.',
    texte: 'Sur un vrai site, l’atelier vous répondrait sous 24 heures ouvrées. Ici, rien n’a été envoyé.',
    nouvelle: 'Faire une autre demande',
  },
};

export const faq = [
  { q: 'Je perds ma garantie constructeur si je ne vais pas en concession ?', r: 'Non, tant que l’entretien suit les préconisations du constructeur et que les pièces sont de qualité équivalente.' },
  { q: 'Faites-vous le contrôle technique ?', r: 'Il est réalisé par un centre agréé. Nous préparons la voiture (pré-contrôle) et pouvons l’y conduire, puis faire les réparations demandées.' },
  { q: 'Puis-je attendre sur place ?', r: 'Oui, pour les interventions courtes. Sinon, un véhicule de courtoisie ou le voiturier.' },
];

export const piedDePage = {
  realisation: 'Site fictif réalisé par Baptiste Sandoz, développeur web',
};
