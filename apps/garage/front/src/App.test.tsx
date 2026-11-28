import { useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { Devis, verifierDevis } from './components/Devis';
import { Reservation, verifierContact } from './components/Reservation';
import { creneauxDuJour, dureeLisible, joursDisponibles } from './data/creneaux';
import { credits } from './data/credits';
import { mentionsLegales } from './data/legal';
import { PageLegale } from './pages/PageLegale';

/** Mardi 1er décembre 2026 : premier jour réservable le lendemain. */
const AUJOURDHUI = new Date(2026, 11, 1);

function ReservationTest({ depart = [] as string[] }) {
  const [choix, setChoix] = useState<string[]>(depart);
  return <Reservation choix={choix} setChoix={setChoix} aujourdhui={AUJOURDHUI} />;
}

describe('Site fictif de garage', () => {
  it('dit clairement que le site est fictif et que Baptiste Sandoz n’est pas garagiste', () => {
    render(<App />);
    expect(screen.getByRole('note')).toHaveTextContent('Baptiste Sandoz n’est pas garagiste');
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Site fictif réalisé par Baptiste Sandoz');
  });

  it('accueil : le titre au premier plan, les boutons vers le rendez-vous et le devis', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'L’exigence, jusque dans l’entretien.' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Réserver un créneau' })).toHaveAttribute('href', '#reserver');
    expect(screen.getByRole('link', { name: 'Demander un devis' })).toHaveAttribute('href', '#devis');
  });

  it('prestations : par catégorie, avec la note sur le contrôle technique fait par un centre agréé', async () => {
    render(<App />);
    const section = screen.getByRole('region', { name: 'Tout l’entretien, une seule adresse' });
    expect(within(section).getByRole('heading', { name: 'Vidange et filtres' })).toBeInTheDocument();
    await userEvent.click(within(section).getByRole('button', { name: 'Contrôle technique' }));
    expect(within(section).getByRole('heading', { name: 'Pré-contrôle technique' })).toBeInTheDocument();
    expect(section).toHaveTextContent('centre agréé');
    expect(section).toHaveTextContent('Tarifs et durées fictifs');
  });

  it('« Réserver » sur une prestation la coche dans le module de rendez-vous', async () => {
    Element.prototype.scrollIntoView = () => {};
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: 'Réserver : Vidange et filtres' }));
    const module = screen.getByRole('region', { name: 'Réservez en ligne' });
    expect(within(module).getByRole('button', { name: /Vidange et filtres/ })).toHaveAttribute('aria-pressed', 'true');
    expect(within(module).getByRole('complementary', { name: 'Récapitulatif du rendez-vous' })).toHaveTextContent('Vidange et filtres');
  });
});

describe('Créneaux', () => {
  it('rien le dimanche, le samedi seulement le matin, et des créneaux assez longs pour la prestation', () => {
    expect(creneauxDuJour('2026-12-06', 60)).toEqual([]);
    const samedi = creneauxDuJour('2026-12-05', 60);
    expect(samedi.length).toBeGreaterThan(0);
    expect(samedi.every((s) => s.start.slice(11) < '12:00')).toBe(true);
    const longs = creneauxDuJour('2026-12-02', 120);
    expect(longs.map((s) => s.start.slice(11))).not.toContain('11:00');
    expect(longs.map((s) => s.start.slice(11))).toContain('10:00');
  });

  it('jours réservables : à partir du lendemain, pas au-delà de 60 jours', () => {
    const decembre = joursDisponibles('2026-12', AUJOURDHUI, 60);
    expect(decembre).not.toContain('2026-12-01');
    expect(decembre.every((j) => j >= '2026-12-02')).toBe(true);
    expect(joursDisponibles('2027-03', AUJOURDHUI, 60)).toEqual([]);
  });

  it('durées lisibles', () => {
    expect(dureeLisible(45)).toBe('45 min');
    expect(dureeLisible(90)).toBe('1 h 30');
    expect(dureeLisible(120)).toBe('2 h');
  });
});

describe('Prise de rendez-vous (fictive)', () => {
  it('va au bout : prestation, véhicule, créneau, coordonnées, puis confirmation sans rien envoyer', async () => {
    render(<ReservationTest />);
    await userEvent.click(screen.getByRole('button', { name: 'Continuer' }));
    expect(screen.getByText('Choisissez au moins une prestation.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Diagnostic électronique/ }));
    await userEvent.click(screen.getByRole('button', { name: /Vidange et filtres/ }));
    expect(screen.getByRole('complementary')).toHaveTextContent('Durée estimée : 1 h 45');
    await userEvent.click(screen.getByRole('button', { name: 'Continuer' }));

    await userEvent.type(screen.getByRole('textbox', { name: /Marque/ }), 'Porsche');
    await userEvent.type(screen.getByRole('textbox', { name: /Modèle/ }), '911');
    await userEvent.type(screen.getByRole('textbox', { name: /Immatriculation/ }), 'XX');
    await userEvent.click(screen.getByRole('button', { name: 'Continuer' }));
    expect(screen.getByText('Format attendu : AB-123-CD.')).toBeInTheDocument();
    await userEvent.clear(screen.getByRole('textbox', { name: /Immatriculation/ }));
    await userEvent.type(screen.getByRole('textbox', { name: /Immatriculation/ }), 'AB-123-CD');
    await userEvent.click(screen.getByRole('button', { name: /Véhicule de courtoisie/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Continuer' }));

    const jour = joursDisponibles('2026-12', AUJOURDHUI, 105)[0];
    const [a, m, j] = jour.split('-').map(Number);
    const libelleJour = new Date(a, m - 1, j).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    await userEvent.click(screen.getByRole('button', { name: new RegExp(libelleJour, 'i') }));
    const libre = creneauxDuJour(jour, 105).find((s) => s.available)!;
    await userEvent.click(within(screen.getByRole('group', { name: 'Créneaux de 1 h 45' })).getByRole('button', { name: libre.label }));
    await userEvent.click(screen.getByRole('button', { name: 'Continuer' }));

    await userEvent.click(screen.getByRole('button', { name: 'Confirmer le rendez-vous' }));
    expect(screen.getByText('Indiquez votre nom.')).toBeInTheDocument();
    await userEvent.type(screen.getByRole('textbox', { name: /Nom et prénom/ }), 'Jean Test');
    await userEvent.type(screen.getByRole('textbox', { name: /Téléphone/ }), '06 12 34 56 78');
    await userEvent.type(screen.getByRole('textbox', { name: /E-mail/ }), 'jean@example.com');
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Confirmer le rendez-vous' }));

    const confirmation = screen.getByRole('status');
    expect(confirmation).toHaveTextContent('Votre rendez-vous est noté.');
    expect(confirmation).toHaveTextContent('Porsche 911');
    expect(confirmation).toHaveTextContent('rien n’a été envoyé');
  });

  it('une étape terminée se rouvre avec « Modifier »', async () => {
    render(<ReservationTest depart={['freins']} />);
    await userEvent.click(screen.getByRole('button', { name: 'Continuer' }));
    await userEvent.click(screen.getByRole('button', { name: 'Modifier : Prestations' }));
    expect(screen.getByRole('button', { name: /Freins/ })).toHaveAttribute('aria-pressed', 'true');
  });

  it('vérifie les coordonnées', () => {
    expect(verifierContact({ nom: 'A', telephone: '0612345678', email: 'a@b.fr', consentement: true })).toEqual({});
    expect(verifierContact({ nom: '', telephone: '12', email: 'x', consentement: false })).toHaveProperty('telephone');
  });
});

describe('Devis (fictif)', () => {
  it('signale les champs manquants, puis affiche le merci sans rien envoyer', async () => {
    render(<Devis />);
    await userEvent.click(screen.getByRole('button', { name: 'Demander mon devis' }));
    expect(screen.getByText('Indiquez la marque et le modèle.')).toBeInTheDocument();
    await userEvent.type(screen.getByRole('textbox', { name: /Véhicule/ }), 'Audi A4 2018');
    await userEvent.type(screen.getByRole('textbox', { name: /Votre besoin/ }), 'Bruit à l’embrayage au démarrage');
    await userEvent.type(screen.getByRole('textbox', { name: /^Nom/ }), 'Jean Test');
    await userEvent.type(screen.getByRole('textbox', { name: /Téléphone/ }), '0612345678');
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Demander mon devis' }));
    expect(screen.getByRole('status')).toHaveTextContent('rien n’a été envoyé');
  });

  it('valide le besoin et l’e-mail', () => {
    const base = { vehicule: 'Audi', besoin: 'Bruit au freinage', nom: 'A', telephone: '0612345678', email: '', photos: 0, consentement: true };
    expect(verifierDevis(base)).toEqual({});
    expect(verifierDevis({ ...base, besoin: 'court' })).toHaveProperty('besoin');
    expect(verifierDevis({ ...base, email: 'faux' })).toHaveProperty('email');
  });
});

describe('Mentions légales', () => {
  it('site fictif, hébergeur et crédits de chaque photo', () => {
    render(<PageLegale page={mentionsLegales} avecCredits />);
    expect(screen.getByText(/o2switch, SAS/)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Voir la source' })).toHaveLength(credits.length);
  });
});
