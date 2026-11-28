/**
 * Créneaux de rendez-vous de l'atelier (démonstration, sans serveur) : horaires d'ouverture, créneaux toutes les
 * 30 minutes assez longs pour la durée des prestations, et une partie déjà « prise », tirée de façon stable à partir de
 * la date (le même jour montre toujours les mêmes créneaux pris). Dates locales au format YYYY-MM-DD.
 */
import type { Slot } from '@bsandoz/ui';

/** Plages d'ouverture par jour de la semaine (0 = dimanche), en minutes depuis minuit. */
const PLAGES: Record<number, [number, number][]> = {
  1: [[8 * 60, 12 * 60], [13 * 60 + 30, 18 * 60]],
  2: [[8 * 60, 12 * 60], [13 * 60 + 30, 18 * 60]],
  3: [[8 * 60, 12 * 60], [13 * 60 + 30, 18 * 60]],
  4: [[8 * 60, 12 * 60], [13 * 60 + 30, 18 * 60]],
  5: [[8 * 60, 12 * 60], [13 * 60 + 30, 18 * 60]],
  6: [[8 * 60 + 30, 12 * 60]],
};

/** Réservable jusqu'à 60 jours à l'avance, à partir du lendemain. */
export const HORIZON_JOURS = 60;

const deux = (n: number) => String(n).padStart(2, '0');
export const versISO = (d: Date) => `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`;
const depuisISO = (iso: string) => {
  const [a, m, j] = iso.split('-').map(Number);
  return new Date(a, m - 1, j);
};
const heure = (minutes: number) => `${deux(Math.floor(minutes / 60))}:${deux(minutes % 60)}`;

/** Nombre stable entre 0 et 1 tiré d'un texte (pour les créneaux « déjà pris »). */
function hasard(texte: string) {
  let h = 2166136261;
  for (const c of texte) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return ((h >>> 0) % 1000) / 1000;
}

/** Créneaux d'un jour pour une durée donnée ; « available » à faux si le créneau est déjà pris. */
export function creneauxDuJour(dateISO: string, dureeMin: number): Slot[] {
  const plages = PLAGES[depuisISO(dateISO).getDay()] ?? [];
  const resultat: Slot[] = [];
  for (const [debut, fin] of plages) {
    for (let t = debut; t + Math.max(dureeMin, 30) <= fin; t += 30) {
      resultat.push({ start: `${dateISO}T${heure(t)}`, label: heure(t).replace(':', ' h '), available: hasard(`${dateISO} ${t}`) > 0.38 });
    }
  }
  return resultat;
}

/** Jours d'un mois (YYYY-MM) qui ont au moins un créneau libre, entre demain et l'horizon. */
export function joursDisponibles(mois: string, aujourdhui: Date, dureeMin: number): string[] {
  const [a, m] = mois.split('-').map(Number);
  const demain = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate() + 1);
  const limite = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate() + HORIZON_JOURS);
  const jours: string[] = [];
  for (let d = new Date(a, m - 1, 1); d.getMonth() === m - 1; d.setDate(d.getDate() + 1)) {
    if (d < demain || d > limite) continue;
    const iso = versISO(d);
    if (creneauxDuJour(iso, dureeMin).some((s) => s.available)) jours.push(iso);
  }
  return jours;
}

export const moisDe = (d: Date) => `${d.getFullYear()}-${deux(d.getMonth() + 1)}`;

/** Date lisible : « mardi 2 décembre à 9 h 30 ». */
export function dateLisible(start: string) {
  const [jour, h] = start.split('T');
  const texte = depuisISO(jour).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  return `${texte} à ${h.replace(':', ' h ')}`;
}

/** Durée lisible : « 1 h 30 », « 45 min ». */
export function dureeLisible(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${deux(m)}` : `${h} h`;
}
