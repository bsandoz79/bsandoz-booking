import { garage } from './garage';

export interface SectionLegale {
  titre: string;
  paragraphes: string[];
}

export interface PageLegale {
  titre: string;
  intro: string;
  sections: SectionLegale[];
}

/** Hébergeur : page d'accueil d'o2switch et annuaire des entreprises (relevés le 20/11/2026, comme pour Croc's). */
const HEBERGEUR =
  'o2switch, SAS au capital de 100 000 €, RCS Clermont-Ferrand, SIRET 510 909 807 00032. Siège : chemin des Pardiaux, 63000 Clermont-Ferrand. Téléphone : 04 44 44 60 40. Site : www.o2switch.fr.';

export const mentionsLegales: PageLegale = {
  titre: 'Mentions légales',
  intro: 'Ce site est une démonstration : le garage, l’adresse, le téléphone, l’e-mail et les tarifs sont fictifs.',
  sections: [
    {
      titre: 'Nature du site',
      paragraphes: [
        garage.bandeau,
        'Les prestations, durées, tarifs et engagements présentés sont imaginés pour montrer à quoi peut ressembler le site d’un garagiste avec prise de rendez-vous en ligne. Les règles citées (contrôle technique, garantie constructeur) sont présentées de façon générale.',
      ],
    },
    {
      titre: 'Éditeur du site',
      paragraphes: [
        'Baptiste Sandoz, développeur web (création de sites internet).',
        'Directeur de la publication : Baptiste Sandoz. Contact : bsandoz.fr.',
      ],
    },
    { titre: 'Hébergeur', paragraphes: [HEBERGEUR] },
    {
      titre: 'Propriété intellectuelle',
      paragraphes: ['Les textes et la mise en page de ce site appartiennent à Baptiste Sandoz. Les photographies restent la propriété de leurs auteurs (voir « Crédits photos »).'],
    },
    { titre: 'Données personnelles', paragraphes: ['Leur traitement est décrit dans la politique de confidentialité.'] },
    { titre: 'Droit applicable', paragraphes: ['Ce site est soumis au droit français.'] },
  ],
};

export const confidentialite: PageLegale = {
  titre: 'Politique de confidentialité',
  intro: 'Ce site ne collecte aucune donnée personnelle.',
  sections: [
    {
      titre: 'Rendez-vous et devis',
      paragraphes: [
        'La prise de rendez-vous et la demande de devis sont des démonstrations : ce que vous y saisissez reste dans votre navigateur. Rien n’est envoyé, rien n’est enregistré, et tout disparaît quand vous quittez la page. Les photos choisies ne quittent pas votre appareil.',
        'Le téléphone et l’e-mail affichés sont fictifs : n’y envoyez aucune information.',
      ],
    },
    {
      titre: 'Cookies et mesure d’audience',
      paragraphes: ['Aucun cookie, aucun outil de mesure d’audience, aucune publicité : aucun bandeau de consentement n’est donc nécessaire.'],
    },
    {
      titre: 'Hébergement',
      paragraphes: [
        `Comme tout hébergeur, ${HEBERGEUR.split(',')[0]} enregistre des journaux techniques (adresse IP, page demandée, date) pour la sécurité du serveur.`,
      ],
    },
    {
      titre: 'Vos droits',
      paragraphes: ['Pour toute question, contactez Baptiste Sandoz par bsandoz.fr. Vous pouvez aussi saisir la CNIL (cnil.fr).'],
    },
  ],
};
