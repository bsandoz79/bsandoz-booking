/** Formulaire de demande de devis (fictif : rien n'est envoyé). Choix proposés et messages d'erreur. */
export const devis = {
  surtitre: 'Devis gratuit',
  titre: 'Demandez votre devis',
  intro: 'Décrivez votre projet en quelques clics : nous vous rappelons pour fixer une visite gratuite. Réponse sous 48 heures ouvrées.',
  avertissement: 'Formulaire de démonstration : aucune donnée n’est envoyée ni enregistrée.',
  travaux: [
    { value: 'demoussage', label: 'Démoussage / nettoyage' },
    { value: 'reparation', label: 'Réparation, fuite' },
    { value: 'renovation', label: 'Rénovation complète' },
    { value: 'neuf', label: 'Couverture neuve' },
    { value: 'zinguerie', label: 'Gouttières, zinguerie' },
    { value: 'isolation', label: 'Isolation de toiture' },
    { value: 'fenetre', label: 'Fenêtre de toit' },
  ],
  batiments: [
    { value: 'neuve', label: 'Maison neuve (en construction)' },
    { value: 'recente', label: 'Maison de moins de 10 ans' },
    { value: 'ancienne', label: 'Maison ancienne' },
    { value: 'autre', label: 'Autre bâtiment' },
  ],
  couvertures: [
    { value: 'tuile-mecanique', label: 'Tuiles mécaniques' },
    { value: 'tuile-plate', label: 'Tuiles plates' },
    { value: 'ardoise', label: 'Ardoises' },
    { value: 'zinc', label: 'Zinc, bac acier' },
    { value: 'inconnu', label: 'Je ne sais pas' },
  ],
  rappels: [
    { value: 'matin', label: 'Le matin' },
    { value: 'midi', label: 'Entre 12 h et 14 h' },
    { value: 'apres-midi', label: 'L’après-midi' },
    { value: 'indifferent', label: 'Peu importe' },
  ],
  erreurs: {
    travaux: 'Choisissez au moins un type de travaux.',
    batiment: 'Indiquez le type de bâtiment.',
    nom: 'Indiquez votre nom.',
    telephone: 'Indiquez un numéro de téléphone à 10 chiffres.',
    email: 'Indiquez une adresse e-mail valide, ou laissez le champ vide.',
    commune: 'Indiquez la commune du chantier.',
    consentement: 'Cochez la case pour que nous puissions vous recontacter.',
  },
  merci: {
    titre: 'Merci, votre demande est prête.',
    texte: 'Sur un vrai site, elle serait partie chez l’artisan, qui vous rappellerait sous 48 heures. Ici, c’est une démonstration : rien n’a été envoyé.',
    nouvelle: 'Faire une autre demande',
  },
};
