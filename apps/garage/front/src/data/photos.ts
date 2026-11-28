/* Photos du site (WebP générés depuis Wikimedia Commons, crédits dans credits.ts). */
import hero1000 from '../assets/photos/hero-1000.webp';
import hero2000 from '../assets/photos/hero-2000.webp';
import diagnostic800 from '../assets/photos/diagnostic-800.webp';
import diagnostic1600 from '../assets/photos/diagnostic-1600.webp';
import freins800 from '../assets/photos/freins-800.webp';
import freins1600 from '../assets/photos/freins-1600.webp';
import vidange800 from '../assets/photos/vidange-800.webp';
import vidange1600 from '../assets/photos/vidange-1600.webp';
import pneus800 from '../assets/photos/pneus-800.webp';
import pneus1600 from '../assets/photos/pneus-1600.webp';
import pont800 from '../assets/photos/pont-800.webp';
import pont1600 from '../assets/photos/pont-1600.webp';
import atelier800 from '../assets/photos/atelier-800.webp';
import atelier1600 from '../assets/photos/atelier-1600.webp';
import interieur800 from '../assets/photos/interieur-800.webp';
import interieur1600 from '../assets/photos/interieur-1600.webp';
import revision800 from '../assets/photos/revision-800.webp';
import revision1600 from '../assets/photos/revision-1600.webp';

export interface Photo {
  src: string;
  srcSet: string;
  alt: string;
}

const photo = (petite: string, grande: string, lp: number, lg: number, alt: string): Photo => ({
  src: petite,
  srcSet: `${petite} ${lp}w, ${grande} ${lg}w`,
  alt,
});

export const photos = {
  hero: photo(hero1000, hero2000, 1000, 2000, 'Voiture de sport blanche dans un garage sombre, d’autres voitures sur des ponts élévateurs.'),
  diagnostic: photo(diagnostic800, diagnostic1600, 800, 1600, 'Mécanicien penché sur un moteur, ordinateur de diagnostic branché.'),
  freins: photo(freins800, freins1600, 800, 1600, 'Jante sombre, disque de frein et étrier doré.'),
  vidange: photo(vidange800, vidange1600, 800, 1600, 'Main qui retire la jauge d’huile d’un moteur.'),
  pneus: photo(pneus800, pneus1600, 800, 1600, 'Machine d’équilibrage des roues, écran et pince en main.'),
  pont: photo(pont800, pont1600, 800, 1600, 'Voiture de sport blanche sous une autre, levée sur un pont.'),
  atelier: photo(atelier800, atelier1600, 800, 1600, 'Atelier lumineux, voitures de sport sur les ponts élévateurs, deux mécaniciens.'),
  interieur: photo(interieur800, interieur1600, 800, 1600, 'Intérieur d’un cabriolet : volant, tableau de bord et sièges en cuir.'),
  revision: photo(revision800, revision1600, 800, 1600, 'Mécanicien qui contrôle le compartiment moteur.'),
} satisfies Record<string, Photo>;
