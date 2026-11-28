/**
 * Données de démonstration de l'espace pro, en mémoire seulement : rendez-vous et demandes de devis fictifs,
 * générés à partir de la date du jour (toujours les mêmes pour un même jour). Tout ce que l'on change pendant la visite
 * disparaît au rechargement de la page. Noms, véhicules et téléphones sont inventés (numéros en 06 99, non attribués).
 */
import { prestations as prestationsDeBase, type Prestation } from './garage';

export type StatutRdv = 'prevu' | 'arrive' | 'termine' | 'annule';
export type StatutDevis = 'nouveau' | 'chiffre' | 'refuse';

export interface RendezVous {
  id: string;
  /** Début, heure locale : YYYY-MM-DDTHH:mm. */
  start: string;
  dureeMin: number;
  prestations: string[];
  options: string[];
  client: { nom: string; telephone: string; email: string };
  vehicule: { marque: string; modele: string; immatriculation: string };
  statut: StatutRdv;
  note: string;
  /** « site » : pris pendant la visite, depuis le site public. */
  source: 'demo' | 'site';
}

export interface DemandeDevis {
  id: string;
  /** Date de la demande, YYYY-MM-DD. */
  date: string;
  vehicule: string;
  besoin: string;
  nom: string;
  telephone: string;
  email: string;
  photos: number;
  statut: StatutDevis;
  montantCents?: number;
  reponse?: string;
  source: 'demo' | 'site';
}

export interface EtatDemo {
  prestations: Prestation[];
  rendezVous: RendezVous[];
  devis: DemandeDevis[];
  /** Jours fermés exceptionnellement, YYYY-MM-DD. */
  fermetures: string[];
}

/** Ponts élévateurs : nombre de véhicules pris en charge en même temps. */
export const CAPACITE_ATELIER = 2;

const CLIENTS = [
  ['Claire Martin', 'Audi', 'A6 Avant'], ['Thomas Leroy', 'Porsche', 'Macan'], ['Sophie Bernard', 'BMW', 'Série 3 Touring'],
  ['Julien Moreau', 'Mercedes-Benz', 'Classe C'], ['Camille Petit', 'Volvo', 'XC60'], ['Antoine Dubois', 'Peugeot', '508'],
  ['Laura Fontaine', 'Tesla', 'Model 3'], ['Nicolas Girard', 'Range Rover', 'Evoque'], ['Émilie Roux', 'Mini', 'Cooper S'],
  ['Hugo Lambert', 'Porsche', '911 Carrera'], ['Manon Faure', 'DS', 'DS 7'], ['Pierre Garnier', 'Audi', 'Q5'],
  ['Léa Chevalier', 'Volkswagen', 'Golf GTI'], ['Mathieu Robin', 'BMW', 'X3'], ['Sarah Lemaire', 'Mercedes-Benz', 'GLC'],
] as const;

const deux = (n: number) => String(n).padStart(2, '0');
const iso = (d: Date) => `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`;

/** Nombre pseudo-aléatoire stable entre 0 et 1, tiré d'un texte. */
export function hasard(texte: string) {
  let h = 2166136261;
  for (const c of texte) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return ((h >>> 0) % 10000) / 10000;
}

const immat = (graine: string) => {
  const l = 'ABCDEFGHJKLMNPQRSTVWXYZ';
  const r = (k: number) => Math.floor(hasard(graine + k) * 1000);
  return `${l[r(1) % l.length]}${l[r(2) % l.length]}-${deux(r(3) % 100)}${r(4) % 10}-${l[r(5) % l.length]}${l[r(6) % l.length]}`;
};

/** Rendez-vous fictifs : de 7 jours avant à 21 jours après aujourd'hui, 2 à 5 par jour ouvré. */
function rendezVousDeDepart(aujourdhui: Date): RendezVous[] {
  const liste: RendezVous[] = [];
  const heuresSemaine = ['08:00', '08:30', '09:00', '10:00', '14:00', '14:30', '15:30', '16:00'];
  const heuresSamedi = ['08:30', '09:00', '10:00'];
  for (let decalage = -7; decalage <= 21; decalage++) {
    const d = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate() + decalage);
    const jour = d.getDay();
    if (jour === 0) continue;
    const date = iso(d);
    const heures = jour === 6 ? heuresSamedi : heuresSemaine;
    const nombre = jour === 6 ? 1 + Math.floor(hasard(date) * 2) : 2 + Math.floor(hasard(date) * 4);
    const prises = new Set<string>();
    for (let k = 0; k < nombre; k++) {
      const graine = `${date}-${k}`;
      const heure = heures[Math.floor(hasard(graine + 'h') * heures.length)];
      if (prises.has(heure)) continue;
      prises.add(heure);
      const [nom, marque, modele] = CLIENTS[Math.floor(hasard(graine + 'c') * CLIENTS.length)];
      const p1 = prestationsDeBase[Math.floor(hasard(graine + 'p') * prestationsDeBase.length)];
      const ajout = hasard(graine + 'q') > 0.7 ? prestationsDeBase.find((p) => p.id === 'vidange' && p.id !== p1.id) : undefined;
      const choisies = ajout ? [p1, ajout] : [p1];
      const passe = decalage < 0 || (decalage === 0 && heure < '10:00');
      const annule = hasard(graine + 'a') > 0.93;
      liste.push({
        id: `rdv-${graine}`,
        start: `${date}T${heure}`,
        dureeMin: choisies.reduce((t, p) => t + p.dureeMin, 0),
        prestations: choisies.map((p) => p.id),
        options: hasard(graine + 'o') > 0.75 ? ['courtoisie'] : [],
        client: {
          nom,
          telephone: `06 99 ${deux(Math.floor(hasard(graine + 't1') * 100))} ${deux(Math.floor(hasard(graine + 't2') * 100))} ${deux(Math.floor(hasard(graine + 't3') * 100))}`,
          email: `${nom.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]+/g, '.')}@example.com`,
        },
        vehicule: { marque, modele, immatriculation: immat(graine) },
        statut: annule ? 'annule' : passe ? 'termine' : decalage === 0 && heure < '11:00' ? 'arrive' : 'prevu',
        note: '',
        source: 'demo',
      });
    }
  }
  return liste.sort((a, b) => a.start.localeCompare(b.start));
}

function devisDeDepart(aujourdhui: Date): DemandeDevis[] {
  const jour = (n: number) => iso(new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate() - n));
  return [
    { id: 'devis-1', date: jour(0), vehicule: 'Audi A4 Avant 2018', besoin: 'Bruit métallique à l’embrayage au démarrage, pédale plus dure qu’avant.', nom: 'Marc Henry', telephone: '06 99 41 22 08', email: 'marc.henry@example.com', photos: 2, statut: 'nouveau', source: 'demo' },
    { id: 'devis-2', date: jour(1), vehicule: 'Porsche Cayenne 2016', besoin: 'Kit de distribution à faire, 120 000 km, aucun historique.', nom: 'Isabelle Noël', telephone: '06 99 17 63 54', email: 'isabelle.noel@example.com', photos: 0, statut: 'nouveau', source: 'demo' },
    { id: 'devis-3', date: jour(3), vehicule: 'BMW Série 1 2020', besoin: 'Rayure profonde portière arrière gauche, à reprendre.', nom: 'Romain Perrin', telephone: '06 99 85 30 71', email: 'romain.perrin@example.com', photos: 3, statut: 'chiffre', montantCents: 48000, reponse: 'Reprise peinture et vernis de la portière, 1 journée.', source: 'demo' },
  ];
}

export function etatDeDepart(aujourdhui: Date): EtatDemo {
  return {
    prestations: prestationsDeBase.map((p) => ({ ...p, active: true })),
    rendezVous: rendezVousDeDepart(aujourdhui),
    devis: devisDeDepart(aujourdhui),
    fermetures: [],
  };
}

/** Minutes depuis minuit d'une heure « HH:mm ». */
export const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));

/** Rendez-vous non annulés qui chevauchent [début, début + durée[ ce jour-là. */
export function chevauchements(rdvs: RendezVous[], date: string, debutMin: number, dureeMin: number) {
  return rdvs.filter((r) => {
    if (r.statut === 'annule' || !r.start.startsWith(date)) return false;
    const d = minutes(r.start.slice(11));
    return d < debutMin + dureeMin && debutMin < d + r.dureeMin;
  });
}
