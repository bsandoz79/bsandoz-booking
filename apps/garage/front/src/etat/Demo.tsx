import { createContext, useContext, useEffect, useReducer, useState, type ReactNode } from 'react';
import { etatDeDepart, type DemandeDevis, type EtatDemo, type RendezVous, type StatutDevis, type StatutRdv } from '../data/demo';
import type { Prestation } from '../data/garage';

/**
 * État partagé par le site et l'espace pro, en mémoire seulement : un rendez-vous pris sur le site apparaît dans
 * l'espace pro, un tarif changé dans l'espace pro change sur le site. Un rechargement de la page remet tout à zéro.
 */
export type Action =
  | { type: 'ajouterRdv'; rdv: RendezVous }
  | { type: 'statutRdv'; id: string; statut: StatutRdv }
  | { type: 'noteRdv'; id: string; note: string }
  | { type: 'ajouterDevis'; devis: DemandeDevis }
  | { type: 'repondreDevis'; id: string; statut: StatutDevis; montantCents?: number; reponse?: string }
  | { type: 'majPrestation'; id: string; modif: Partial<Pick<Prestation, 'prixCents' | 'dureeMin' | 'active'>> }
  | { type: 'basculerFermeture'; date: string };

export function reducteur(etat: EtatDemo, action: Action): EtatDemo {
  switch (action.type) {
    case 'ajouterRdv':
      return { ...etat, rendezVous: [...etat.rendezVous, action.rdv].sort((a, b) => a.start.localeCompare(b.start)) };
    case 'statutRdv':
      return { ...etat, rendezVous: etat.rendezVous.map((r) => (r.id === action.id ? { ...r, statut: action.statut } : r)) };
    case 'noteRdv':
      return { ...etat, rendezVous: etat.rendezVous.map((r) => (r.id === action.id ? { ...r, note: action.note } : r)) };
    case 'ajouterDevis':
      return { ...etat, devis: [action.devis, ...etat.devis] };
    case 'repondreDevis':
      return { ...etat, devis: etat.devis.map((d) => (d.id === action.id ? { ...d, statut: action.statut, montantCents: action.montantCents, reponse: action.reponse } : d)) };
    case 'majPrestation':
      return { ...etat, prestations: etat.prestations.map((p) => (p.id === action.id ? { ...p, ...action.modif } : p)) };
    case 'basculerFermeture':
      return {
        ...etat,
        fermetures: etat.fermetures.includes(action.date) ? etat.fermetures.filter((d) => d !== action.date) : [...etat.fermetures, action.date].sort(),
      };
  }
}

interface Contexte {
  etat: EtatDemo;
  agir: (action: Action) => void;
  aujourdhui: Date;
  /** Change de page sans recharger (l'état de la démonstration est gardé). */
  naviguer: (chemin: string) => void;
  chemin: string;
  /** Connexion à l'espace pro (démonstration : aucun mot de passe vérifié). */
  connecte: boolean;
  setConnecte: (c: boolean) => void;
}

const Ctx = createContext<Contexte | null>(null);

export function DemoProvider({ children, aujourdhui = new Date(), cheminInitial }: { children: ReactNode; aujourdhui?: Date; cheminInitial?: string }) {
  const [etat, agir] = useReducer(reducteur, aujourdhui, etatDeDepart);
  const [chemin, setChemin] = useState(cheminInitial ?? window.location.pathname.replace(/\/$/, '') ?? '');
  const [connecte, setConnecte] = useState(false);
  useEffect(() => {
    const retour = () => setChemin(window.location.pathname.replace(/\/$/, ''));
    window.addEventListener('popstate', retour);
    return () => window.removeEventListener('popstate', retour);
  }, []);
  const naviguer = (cible: string) => {
    const [page, ancre] = cible.split('#');
    const nouvelle = page.replace(/\/$/, '');
    if (nouvelle !== chemin) {
      window.history.pushState(null, '', cible);
      setChemin(nouvelle);
      window.scrollTo(0, 0);
    }
    if (ancre) window.setTimeout(() => document.getElementById(ancre)?.scrollIntoView({ behavior: 'smooth' }), 80);
  };
  return <Ctx.Provider value={{ etat, agir, aujourdhui, naviguer, chemin, connecte, setConnecte }}>{children}</Ctx.Provider>;
}

export function useDemo() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useDemo doit être utilisé dans DemoProvider');
  return c;
}
