/** Photos d'origine (Wikimedia Commons), redimensionnées pour le site. Elles n'ont aucun lien avec ce garage fictif. */
export interface Credit {
  usage: string;
  titre: string;
  auteur: string;
  licence: string;
  licenceUrl?: string;
  source: string;
}

const BY_2 = { licence: 'CC BY 2.0', licenceUrl: 'https://creativecommons.org/licenses/by/2.0/' };
const BY_SA_4 = { licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };

export const credits: Credit[] = [
  { usage: 'Photo d’accueil', titre: 'Luxury Vehicle Resort (Unsplash)', auteur: 'Peter Broomfield', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://commons.wikimedia.org/wiki/File:Luxury_Vehicle_Resort_(Unsplash).jpg' },
  { usage: 'Diagnostic électronique', titre: 'Young mechanic with laptop doing car diagnostic at automobile repair shop close', auteur: 'Shixart1985', ...BY_2, source: 'https://commons.wikimedia.org/wiki/File:Young_mechanic_with_laptop_doing_car_diagnostic_at_automobile_repair_shop_close.jpg' },
  { usage: 'Freins', titre: 'Disc brakes', auteur: 'Envy fstop', ...BY_SA_4, source: 'https://commons.wikimedia.org/wiki/File:Disc_brakes.jpg' },
  { usage: 'Vidange', titre: 'Close up of a car mechanic pulling the oil stick from the car and checking oil levels', auteur: 'Shixart1985', ...BY_2, source: 'https://commons.wikimedia.org/wiki/File:Close_up_of_a_car_mechanic_pulling_the_oil_stick_from_the_car_and_checking_oil_levels.jpg' },
  { usage: 'Pneumatiques', titre: 'Mechanic works on machine at an automotive service center', auteur: 'Shixart1985', ...BY_2, source: 'https://commons.wikimedia.org/wiki/File:Mechanic_works_on_machine_at_an_automotive_service_center.jpg' },
  { usage: 'Bilan et pré-contrôle', titre: '2 Porsche 997 GT2 in the Sportec workshop', auteur: 'Falk Lademann', ...BY_2, source: 'https://commons.wikimedia.org/wiki/File:2_Porsche_997_GT2_in_the_Sportec_workshop.jpg' },
  { usage: 'L’atelier', titre: 'Two on ramps', auteur: 'Iain Cameron', ...BY_2, source: 'https://commons.wikimedia.org/wiki/File:Two_on_ramps_(41411586832).jpg' },
  { usage: 'Climatisation', titre: 'Münster, Beresa, Mercedes-Benz C-Klasse Cabrio -- 2018 -- 1738', auteur: 'Dietmar Rabich', ...BY_SA_4, source: 'https://commons.wikimedia.org/wiki/File:M%C3%BCnster,_Beresa,_Mercedes-Benz_C-Klasse_Cabrio_--_2018_--_1738.jpg' },
  { usage: 'Révision', titre: 'Mechanic works on car engine performing routine maintenance and inspections on vehicle parts', auteur: 'Shixart1985', ...BY_2, source: 'https://commons.wikimedia.org/wiki/File:Mechanic_works_on_car_engine_performing_routine_maintenance_and_inspections_on_vehicle_parts.jpg' },
];
