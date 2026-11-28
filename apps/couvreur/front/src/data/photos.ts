/* Photos du site (WebP générés depuis Wikimedia Commons). Les images « avant » sont retouchées : voir credits.ts. */
import heroSale1000 from '../assets/photos/hero-sale-1000.webp';
import heroSale2000 from '../assets/photos/hero-sale-2000.webp';
import heroPropre1000 from '../assets/photos/hero-propre-1000.webp';
import heroPropre2000 from '../assets/photos/hero-propre-2000.webp';
import ancienneAvant800 from '../assets/photos/ancienne-avant-800.webp';
import ancienneAvant1600 from '../assets/photos/ancienne-avant-1600.webp';
import ancienneApres800 from '../assets/photos/ancienne-apres-800.webp';
import ancienneApres1600 from '../assets/photos/ancienne-apres-1600.webp';
import ardoiseAvant800 from '../assets/photos/ardoise-avant-800.webp';
import ardoiseAvant1600 from '../assets/photos/ardoise-avant-1600.webp';
import ardoiseApres800 from '../assets/photos/ardoise-apres-800.webp';
import ardoiseApres1600 from '../assets/photos/ardoise-apres-1600.webp';
import charpente800 from '../assets/photos/charpente-800.webp';
import charpente1600 from '../assets/photos/charpente-1600.webp';
import poseLiteaux800 from '../assets/photos/pose-liteaux-800.webp';
import poseLiteaux1600 from '../assets/photos/pose-liteaux-1600.webp';
import chantierVelux800 from '../assets/photos/chantier-velux-800.webp';
import chantierVelux1600 from '../assets/photos/chantier-velux-1600.webp';
import poseTuiles800 from '../assets/photos/pose-tuiles-800.webp';
import poseTuiles1600 from '../assets/photos/pose-tuiles-1600.webp';
import renovation800 from '../assets/photos/renovation-couvreur-800.webp';
import renovation1600 from '../assets/photos/renovation-couvreur-1600.webp';
import nettoyage800 from '../assets/photos/nettoyage-toit-800.webp';
import nettoyage1600 from '../assets/photos/nettoyage-toit-1600.webp';
import mousseTraitement from '../assets/photos/mousse-traitement.webp';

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
  heroSale: photo(heroSale1000, heroSale2000, 1000, 2000, 'Toit de tuiles plates couvert de mousse, de lichens et de traces noires.'),
  heroPropre: photo(heroPropre1000, heroPropre2000, 1000, 2000, 'Le même toit de tuiles plates en terre cuite, propre.'),
  ancienneAvant: photo(ancienneAvant800, ancienneAvant1600, 800, 1600, 'Maison ancienne en pierre : toits de tuiles envahis par la mousse.'),
  ancienneApres: photo(ancienneApres800, ancienneApres1600, 800, 1600, 'La même maison ancienne, toits de tuiles propres.'),
  ardoiseAvant: photo(ardoiseAvant800, ardoiseAvant1600, 800, 1600, 'Maison en silex et brique : toit d’ardoises couvert de mousse.'),
  ardoiseApres: photo(ardoiseApres800, ardoiseApres1600, 800, 1600, 'La même maison, toit d’ardoises propre.'),
  charpente: photo(charpente800, charpente1600, 800, 1600, 'Charpente en bois neuve, liteaux posés sur les chevrons.'),
  poseLiteaux: photo(poseLiteaux800, poseLiteaux1600, 800, 1600, 'Couvreur posant des tuiles sur les liteaux, harnais et casque.'),
  chantierVelux: photo(chantierVelux800, chantierVelux1600, 800, 1600, 'Toiture en cours de pose : écran de sous-toiture rouge, liteaux, fenêtres de toit et premières tuiles.'),
  poseTuiles: photo(poseTuiles800, poseTuiles1600, 800, 1600, 'Couvreur fixant des tuiles au-dessus d’un écran de sous-toiture.'),
  renovation: photo(renovation800, renovation1600, 800, 1600, 'Couvreur refaisant un toit ancien : tuiles déposées, liteaux neufs.'),
  nettoyage: photo(nettoyage800, nettoyage1600, 800, 1600, 'Ouvrier encordé nettoyant un toit de tuiles au jet.'),
} satisfies Record<string, Photo>;

/** Couche de mousse de traitement (fabriquée en code, transparente), posée sur le toit pendant l'animation du haut de page. */
export const mousse = mousseTraitement;
