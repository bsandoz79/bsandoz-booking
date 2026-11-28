import { useState, type ReactNode } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { Devis, verifierDevis } from './components/Devis';
import { Reservation, verifierContact } from './components/Reservation';
import { creneauxDuJour, dureeLisible, joursDisponibles } from './data/creneaux';
import { credits } from './data/credits';
import { CAPACITE_ATELIER, etatDeDepart, type RendezVous } from './data/demo';
import { mentionsLegales } from './data/legal';
import { DemoProvider, reducteur } from './etat/Demo';
import { PageLegale } from './pages/PageLegale';
import { Site } from './Site';

/** Mardi 1er décembre 2026, 9 h : premier jour réservable le lendemain. */
const AUJOURDHUI = new Date(2026, 11, 1, 9, 0);

const avecDemo = (ui: ReactNode, chemin = '/') => render(<DemoProvider aujourdhui={AUJOURDHUI} cheminInitial={chemin}>{ui}</DemoProvider>);

function ReservationTest({ depart = [] as string[] }) {
  const [choix, setChoix] = useState<string[]>(depart);
  return <Reservation choix={choix} setChoix={setChoix} />;
}

beforeAll(() => { Element.prototype.scrollIntoView = () => {}; });

describe('Site fictif de garage', () => {
  it('dit clairement que le site est fictif et que Baptiste Sandoz n’est pas garagiste', () => {
    avecDemo(<App />);
    expect(screen.getByRole('note')).toHaveTextContent('Baptiste Sandoz n’est pas garagiste');
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Site fictif réalisé par Baptiste Sandoz');
  });

  it('accueil : le titre au premier plan, les boutons vers le rendez-vous et le devis', () => {
    avecDemo(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'L’exigence, jusque dans l’entretien.' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Réserver un créneau' })).toHaveAttribute('href', '#reserver');
    expect(screen.getByRole('link', { name: 'Demander un devis' })).toHaveAttribute('href', '#devis');
  });

  it('prestations : par catégorie, avec la note sur le contrôle technique fait par un centre agréé', async () => {
    avecDemo(<App />);
    const section = screen.getByRole('region', { name: 'Tout l’entretien, une seule adresse' });
    expect(within(section).getByRole('heading', { name: 'Vidange et filtres' })).toBeInTheDocument();
    await userEvent.click(within(section).getByRole('button', { name: 'Contrôle technique' }));
    expect(within(section).getByRole('heading', { name: 'Pré-contrôle technique' })).toBeInTheDocument();
    expect(section).toHaveTextContent('centre agréé');
    expect(section).toHaveTextContent('Tarifs et durées fictifs');
  });

  it('« Réserver » sur une prestation la coche dans le module de rendez-vous', async () => {
    avecDemo(<App />);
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
    const longs = creneauxDuJour('2026-12-02', 120).map((s) => s.start.slice(11));
    expect(longs).not.toContain('11:00');
    expect(longs).toContain('10:00');
  });

  it('un créneau est pris quand les deux ponts sont occupés, et un jour fermé n’en a plus', () => {
    const rdv = (id: string, start: string) => ({ ...etatDeDepart(AUJOURDHUI).rendezVous[0], id, start, dureeMin: 60, statut: 'prevu' }) as RendezVous;
    const occupes = Array.from({ length: CAPACITE_ATELIER }, (_, i) => rdv(`r${i}`, '2026-12-02T10:00'));
    const libre = (h: string, rdvs: RendezVous[]) => creneauxDuJour('2026-12-02', 60, rdvs).find((s) => s.start.endsWith(h))!.available;
    expect(libre('10:00', occupes.slice(0, 1))).toBe(true);
    expect(libre('10:00', occupes)).toBe(false);
    expect(libre('09:30', occupes)).toBe(false);
    expect(libre('11:00', occupes)).toBe(true);
    expect(creneauxDuJour('2026-12-02', 60, [], ['2026-12-02'])).toEqual([]);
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
    avecDemo(<ReservationTest />);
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

    const etat = etatDeDepart(AUJOURDHUI);
    const jour = joursDisponibles('2026-12', AUJOURDHUI, 105, etat.rendezVous)[0];
    const [a, m, j] = jour.split('-').map(Number);
    const libelleJour = new Date(a, m - 1, j).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    await userEvent.click(screen.getByRole('button', { name: new RegExp(libelleJour, 'i') }));
    const libre = creneauxDuJour(jour, 105, etat.rendezVous).find((s) => s.available)!;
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
    expect(within(confirmation).getByRole('link', { name: 'ouvrir l’espace pro' })).toHaveAttribute('href', '/pro');
  });

  it('une étape terminée se rouvre avec « Modifier »', async () => {
    avecDemo(<ReservationTest depart={['freins']} />);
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
    avecDemo(<Devis />);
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

describe('Espace pro (démonstration en mémoire)', () => {
  const entrer = async () => {
    avecDemo(<Site />, '/pro');
    await userEvent.click(screen.getByRole('button', { name: 'Se connecter' }));
  };

  it('connexion sans vrai mot de passe, avec l’avertissement que rien n’est enregistré', async () => {
    await entrer();
    expect(screen.getByRole('note')).toHaveTextContent('Un rechargement de la page remet tout à zéro');
    expect(screen.getByRole('heading', { level: 1, name: 'Tableau de bord' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /Aujourd’hui/ })).toBeInTheDocument();
  });

  it('change le statut d’un rendez-vous du jour depuis sa fiche', async () => {
    await entrer();
    const jour = screen.getByRole('region', { name: /Aujourd’hui/ });
    const premiere = within(jour).getAllByRole('listitem')[0];
    await userEvent.click(within(premiere).getAllByRole('button')[0]);
    const fiche = screen.getByRole('dialog');
    const avant = within(fiche).getAllByRole('button').map((b) => b.textContent);
    const action = within(fiche).getAllByRole('button').find((b) => /arrivé|terminés|Remettre/.test(b.textContent ?? ''))!;
    await userEvent.click(action);
    expect(within(screen.getByRole('dialog')).getAllByRole('button').map((b) => b.textContent)).not.toEqual(avant);
  });

  it('un tarif changé dans l’espace pro change sur le site, et une prestation masquée disparaît', async () => {
    await entrer();
    await userEvent.click(screen.getByRole('button', { name: 'Prestations' }));
    const prix = screen.getAllByRole('textbox', { name: /Prix de départ/ })[0];
    await userEvent.clear(prix);
    await userEvent.type(prix, '95');
    await userEvent.tab();
    await userEvent.click(screen.getAllByRole('switch', { name: 'Sur le site' })[1]);
    await userEvent.click(screen.getByRole('link', { name: 'Voir le site' }));
    const section = screen.getByRole('region', { name: 'Tout l’entretien, une seule adresse' });
    expect(section).toHaveTextContent('dès 95,00 €');
    expect(within(section).queryByRole('heading', { name: 'Révision constructeur' })).not.toBeInTheDocument();
  });

  it('chiffre une demande de devis', async () => {
    await entrer();
    await userEvent.click(screen.getByRole('button', { name: /^Devis/ }));
    await userEvent.click(screen.getAllByRole('button', { name: 'Chiffrer' })[0]);
    await userEvent.type(screen.getByRole('textbox', { name: /Montant/ }), '650');
    await userEvent.click(screen.getByRole('button', { name: /Envoyer le devis/ }));
    expect(screen.getAllByText('650,00 €').length).toBeGreaterThan(0);
  });

  it('un jour fermé dans l’espace pro apparaît dans la liste et se rouvre', async () => {
    await entrer();
    await userEvent.click(screen.getByRole('button', { name: 'Fermetures' }));
    await userEvent.click(screen.getByRole('button', { name: /jeudi 3 décembre 2026/i }));
    const liste = screen.getByRole('region', { name: 'Jours fermés' });
    expect(liste).toHaveTextContent('jeudi 3 déc.');
    await userEvent.click(within(liste).getByRole('button', { name: 'Rouvrir' }));
    expect(liste).toHaveTextContent('Aucune fermeture prévue.');
  });

  it('les actions agissent sur l’état sans rien garder ailleurs', () => {
    const depart = etatDeDepart(AUJOURDHUI);
    const ferme = reducteur(depart, { type: 'basculerFermeture', date: '2026-12-03' });
    expect(ferme.fermetures).toEqual(['2026-12-03']);
    expect(reducteur(ferme, { type: 'basculerFermeture', date: '2026-12-03' }).fermetures).toEqual([]);
    expect(etatDeDepart(AUJOURDHUI)).toEqual(depart);
  });
});

describe('Mentions légales', () => {
  it('site fictif, hébergeur et crédits de chaque photo', () => {
    avecDemo(<PageLegale page={mentionsLegales} avecCredits />);
    expect(screen.getByText(/o2switch, SAS/)).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Voir la source' })).toHaveLength(credits.length);
  });
});
