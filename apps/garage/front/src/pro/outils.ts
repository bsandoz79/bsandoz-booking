/** Petites fonctions de l'espace pro : montants, libellés, dates. */
import { options } from '../data/garage';
import type { RendezVous, StatutDevis, StatutRdv } from '../data/demo';
import type { Prestation } from '../data/garage';

export const libelleStatut: Record<StatutRdv, string> = { prevu: 'Prévu', arrive: 'Au garage', termine: 'Terminé', annule: 'Annulé' };
export const libelleDevis: Record<StatutDevis, string> = { nouveau: 'À chiffrer', chiffre: 'Chiffré', refuse: 'Refusé' };

/** Montant d'un rendez-vous, aux tarifs actuels (centimes). */
export function montantRdv(r: RendezVous, prestations: Prestation[]) {
  const p = r.prestations.reduce((t, id) => t + (prestations.find((x) => x.id === id)?.prixCents ?? 0), 0);
  const o = r.options.reduce((t, id) => t + (options.find((x) => x.id === id)?.prixCents ?? 0), 0);
  return p + o;
}

export const nomsPrestations = (r: RendezVous, prestations: Prestation[]) =>
  r.prestations.map((id) => prestations.find((p) => p.id === id)?.nom ?? id).join(', ');

const deux = (n: number) => String(n).padStart(2, '0');
export const isoJour = (d: Date) => `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`;
export const heureDe = (start: string) => start.slice(11).replace(':', ' h ');

/** « mardi 1 déc. » */
export function jourCourt(isoDate: string) {
  const [a, m, j] = isoDate.slice(0, 10).split('-').map(Number);
  return new Date(a, m - 1, j).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'short' });
}

/** Lundi de la semaine d'une date. */
export function lundi(d: Date) {
  const l = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  l.setDate(l.getDate() - ((l.getDay() + 6) % 7));
  return l;
}

/** Fin d'un rendez-vous, format YYYY-MM-DDTHH:mm. */
export function fin(r: RendezVous) {
  const [h, m] = r.start.slice(11).split(':').map(Number);
  const t = h * 60 + m + r.dureeMin;
  return `${r.start.slice(0, 11)}${deux(Math.floor(t / 60))}:${deux(t % 60)}`;
}
