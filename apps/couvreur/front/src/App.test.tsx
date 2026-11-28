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

  it('présente les services en photos, les garanties en chiffres, la frise et la FAQ', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Votre toit, comme au premier jour.' })).toBeInTheDocument();
    const services = screen.getByRole('region', { name: 'Du démoussage au toit neuf' });
    expect(within(services).getAllByRole('heading', { level: 3 })).toHaveLength(6);
    const garanties = screen.getByRole('region', { name: 'Protégé, longtemps' });
    expect(garanties).toHaveTextContent('Décennale');
    expect(garanties).toHaveTextContent('10');
    expect(within(screen.getByRole('region', { name: 'Cinq étapes, zéro surprise' })).getAllByRole('heading', { level: 3 })).toHaveLength(5);
    expect(screen.getByRole('region', { name: 'Avis clients' })).toHaveTextContent('[à compléter]');
    expect(within(screen.getByRole('region', { name: 'Vos questions' })).getAllByRole('group').length).toBeGreaterThanOrEqual(5);
  });

  it('avant / après : un exemple par onglet, avec le comparateur et la mention des photos retouchées', async () => {
    render(<App />);
    const realisations = screen.getByRole('region', { name: 'Avant / après' });
    expect(realisations).toHaveTextContent('photos « avant » ont été retouchées');
    const onglets = within(realisations).getAllByRole('tab');
    expect(onglets.map((o) => o.textContent)).toEqual(['Maison ancienne', 'Toit d’ardoises']);
    expect(within(realisations).getByRole('slider', { name: /maison ancienne/ })).toBeInTheDocument();
    await userEvent.click(onglets[1]);
    expect(onglets[1]).toHaveAttribute('aria-selected', 'true');
    expect(within(realisations).getByRole('slider', { name: /toit d’ardoises/ })).toBeInTheDocument();
  });

  it('neuf ou ancien : les onglets se pilotent aussi au clavier', async () => {
    render(<App />);
    const section = screen.getByRole('region', { name: 'Neuf ou ancien, deux métiers' });
    const [neuve, ancienne] = within(section).getAllByRole('tab');
    expect(within(section).getByRole('tabpanel')).toHaveTextContent('Charpente');
    neuve.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(ancienne).toHaveAttribute('aria-selected', 'true');
    expect(ancienne).toHaveFocus();
    expect(within(section).getByRole('tabpanel')).toHaveTextContent('Diagnostic');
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

describe('Formulaire de devis en trois étapes (fictif)', () => {
  it('ne passe pas à l’étape suivante sans les champs obligatoires', async () => {
    render(<FormulaireDevis />);
    expect(screen.getByRole('group', { name: '1. Votre projet' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Continuer' }));
    expect(screen.getByText('Choisissez au moins un type de travaux.')).toBeInTheDocument();
    expect(screen.getByRole('group', { name: '1. Votre projet' })).toBeInTheDocument();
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

  it('une demande complète, étape par étape, affiche le récapitulatif et précise que rien n’est envoyé', async () => {
    render(<FormulaireDevis />);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Démoussage / nettoyage' }));
    await userEvent.click(screen.getByRole('button', { name: 'Continuer' }));

    expect(screen.getByRole('group', { name: '2. Votre toit' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Continuer' }));
    expect(screen.getByText('Indiquez le type de bâtiment.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('radio', { name: 'Maison ancienne' }));
    await userEvent.click(screen.getByRole('radio', { name: 'Ardoises' }));
    await userEvent.click(screen.getByRole('button', { name: 'Continuer' }));

    expect(screen.getByRole('group', { name: '3. Vos coordonnées' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Envoyer ma demande' }));
    expect(screen.getByRole('textbox', { name: /Nom et prénom/ })).toHaveAttribute('aria-invalid', 'true');
    await userEvent.type(screen.getByRole('textbox', { name: /Nom et prénom/ }), 'Jean Test');
    await userEvent.type(screen.getByRole('textbox', { name: /Téléphone/ }), '06 12 34 56 78');
    await userEvent.type(screen.getByRole('textbox', { name: /Commune du chantier/ }), 'Rue');
    await userEvent.click(screen.getByRole('checkbox', { name: /J’accepte/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Envoyer ma demande' }));

    const merci = screen.getByRole('status');
    expect(merci).toHaveTextContent('rien n’a été envoyé');
    expect(merci).toHaveTextContent('Démoussage / nettoyage');
    expect(merci).toHaveTextContent('Ardoises');
    await userEvent.click(within(merci).getByRole('button', { name: 'Faire une autre demande' }));
    expect(screen.getByRole('group', { name: '1. Votre projet' })).toBeInTheDocument();
  });

  it('« Retour » revient à l’étape précédente sans perdre les choix', async () => {
    render(<FormulaireDevis />);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Gouttières, zinguerie' }));
    await userEvent.click(screen.getByRole('button', { name: 'Continuer' }));
    await userEvent.click(screen.getByRole('button', { name: 'Retour' }));
    expect(screen.getByRole('checkbox', { name: 'Gouttières, zinguerie' })).toBeChecked();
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
