import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { FormulaireDevis, verifier } from './components/FormulaireDevis';
import { HeroToit } from './components/HeroToit';
import { credits } from './data/credits';
import { confidentialite, mentionsLegales } from './data/legal';
import { PageLegale } from './pages/PageLegale';

describe('Site fictif de couvreur', () => {
  it('dit clairement que le site est fictif et que Baptiste Sandoz n’est pas couvreur', () => {
    render(<App />);
    expect(screen.getByRole('note')).toHaveTextContent('Site fictif');
    expect(screen.getByRole('note')).toHaveTextContent('Baptiste Sandoz n’est pas couvreur');
    expect(screen.getByRole('contentinfo')).toHaveTextContent('Site fictif réalisé par Baptiste Sandoz');
  });

  it('présente les services, les avant / après, le neuf et l’ancien, les garanties et la FAQ', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Votre toit, comme au premier jour.' })).toBeInTheDocument();
    const services = screen.getByRole('region', { name: 'Nos services' });
    expect(within(services).getAllByRole('heading', { level: 3 })).toHaveLength(6);
    const realisations = screen.getByRole('region', { name: 'Avant / après' });
    expect(within(realisations).getAllByRole('slider')).toHaveLength(2);
    expect(realisations).toHaveTextContent('photos « avant » ont été retouchées');
    const neufAncien = screen.getByRole('region', { name: 'Maison neuve ou maison ancienne' });
    expect(within(neufAncien).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['Maison neuve', 'Maison ancienne']);
    expect(screen.getByRole('region', { name: 'Garanties, assurances et aides' })).toHaveTextContent('Garantie décennale');
    expect(screen.getByRole('region', { name: 'Avis clients' })).toHaveTextContent('[à compléter]');
    expect(within(screen.getByRole('region', { name: 'Vos questions' })).getAllByRole('group').length).toBeGreaterThanOrEqual(5);
  });

  it('le menu et les boutons mènent au formulaire de devis', () => {
    render(<App />);
    const menu = screen.getByRole('navigation', { name: 'Menu principal' });
    expect(within(menu).getByRole('link', { name: 'Devis gratuit' })).toHaveAttribute('href', '#devis');
    expect(screen.getByRole('link', { name: 'Demander un devis gratuit' })).toHaveAttribute('href', '#devis');
  });
});

describe('Haut de page animé', () => {
  it('avec « moins d’animations », montre directement le toit propre et le texte, sans bouton pour rejouer', () => {
    const avant = window.matchMedia;
    window.matchMedia = ((q: string) => ({ matches: q.includes('reduce'), media: q, addEventListener: () => {}, removeEventListener: () => {} })) as unknown as typeof window.matchMedia;
    const { container } = render(<HeroToit />);
    expect(container.querySelector('section')).toHaveStyle({ '--rincage': '100' });
    expect(screen.queryByRole('button', { name: 'Revoir le nettoyage' })).not.toBeInTheDocument();
    window.matchMedia = avant;
  });
});

describe('Formulaire de devis (fictif)', () => {
  it('signale les champs manquants et met le focus sur le premier', async () => {
    render(<FormulaireDevis />);
    await userEvent.click(screen.getByRole('button', { name: 'Envoyer ma demande de devis' }));
    expect(screen.getByText('Choisissez au moins un type de travaux.')).toBeInTheDocument();
    expect(screen.getByText('Indiquez le type de bâtiment.')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: /Nom et prénom/ })).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Cochez la case pour que nous puissions vous recontacter.')).toBeInTheDocument();
  });

  it('vérifie le téléphone et l’e-mail', () => {
    const base = {
      travaux: ['demoussage'], batiment: 'ancienne', couverture: '', surface: '', urgent: false, nom: 'Jean Test',
      telephone: '06 12 34 56 78', email: '', commune: 'Abbeville', rappel: 'matin', message: '', photos: 0, consentement: true,
    };
    expect(verifier(base)).toEqual({});
    expect(verifier({ ...base, telephone: '1234' })).toHaveProperty('telephone');
    expect(verifier({ ...base, email: 'pas-un-email' })).toHaveProperty('email');
  });

  it('une demande complète affiche le récapitulatif et précise que rien n’est envoyé', async () => {
    render(<FormulaireDevis />);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Démoussage / nettoyage' }));
    await userEvent.click(screen.getByRole('radio', { name: 'Maison ancienne' }));
    await userEvent.click(screen.getByRole('radio', { name: 'Ardoises' }));
    await userEvent.type(screen.getByRole('textbox', { name: /Nom et prénom/ }), 'Jean Test');
    await userEvent.type(screen.getByRole('textbox', { name: /Téléphone/ }), '06 12 34 56 78');
    await userEvent.type(screen.getByRole('textbox', { name: /Commune du chantier/ }), 'Rue');
    await userEvent.click(screen.getByRole('checkbox', { name: /J’accepte/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Envoyer ma demande de devis' }));
    const merci = screen.getByRole('status');
    expect(merci).toHaveTextContent('rien n’a été envoyé');
    expect(merci).toHaveTextContent('Démoussage / nettoyage');
    expect(merci).toHaveTextContent('Ardoises');
    await userEvent.click(within(merci).getByRole('button', { name: 'Faire une autre demande' }));
    expect(screen.getByRole('button', { name: 'Envoyer ma demande de devis' })).toBeInTheDocument();
  });
});

describe('Pages légales', () => {
  it('mentions légales : site fictif, hébergeur et crédits de chaque photo', () => {
    render(<PageLegale page={mentionsLegales} avecCredits />);
    expect(screen.getByRole('heading', { level: 1, name: 'Mentions légales' })).toBeInTheDocument();
    expect(screen.getByText(/o2switch, SAS/)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Crédits photos' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Voir la source' })).toHaveLength(credits.length);
  });

  it('confidentialité : le formulaire n’envoie rien', () => {
    render(<PageLegale page={confidentialite} />);
    expect(screen.getByText(/Rien n’est envoyé, rien n’est enregistré/)).toBeInTheDocument();
  });
});
