/**
 * Photos d'origine (Wikimedia Commons). Les images « avant » du site sont fabriquées à partir de ces photos : mousse,
 * lichens et coulures ajoutés en code (texture tirée de la photo de mousse ci-dessous). Ces images modifiées sont
 * diffusées sous la même licence que l'original.
 */
export interface Credit {
  usage: string;
  titre: string;
  auteur: string;
  licence: string;
  licenceUrl?: string;
  source: string;
}

const BY_SA_4 = { licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const BY_SA_3 = { licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };

export const credits: Credit[] = [
  { usage: 'Haut de page (toit propre, et version « avant » retouchée)', titre: 'Church at Mashbury, Essex, England, porch tiled roof', auteur: 'Acabashi', ...BY_SA_4, source: 'https://commons.wikimedia.org/wiki/File:Church_at_Mashbury,_Essex,_England,_porch_tiled_roof.JPG' },
  { usage: 'Texture de mousse des images « avant »', titre: 'A mossy tiled roof at Nuthurst, West Sussex, England', auteur: 'Acabashi', ...BY_SA_4, source: 'https://commons.wikimedia.org/wiki/File:A_mossy_tiled_roof_at_Nuthurst,_West_Sussex,_England.jpg' },
  { usage: 'Avant / après : maison ancienne (après d’origine, avant retouché)', titre: 'Sainte-Innocence bourg maison', auteur: 'Père Igor', ...BY_SA_4, source: 'https://commons.wikimedia.org/wiki/File:Sainte-Innocence_bourg_maison.jpg' },
  { usage: 'Avant / après : toit d’ardoises (après d’origine, avant retouché)', titre: 'Flint and slate house in Barham', auteur: 'David Anstiss (geograph.org.uk)', licence: 'CC BY-SA 2.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', source: 'https://commons.wikimedia.org/wiki/File:Flint_and_slate_house_in_Barham_-_geograph.org.uk_-_1778122.jpg' },
  { usage: 'Maison neuve : charpente', titre: 'Stavba střechy, latě', auteur: 'Juandev', ...BY_SA_3, source: 'https://commons.wikimedia.org/wiki/File:Stavba_st%C5%99echy,_lat%C4%9B.JPG' },
  { usage: 'Maison neuve : écran de sous-toiture et fenêtres de toit', titre: 'Unfertige Dinge 003 2022 10 26', auteur: 'Friedrich Haag', ...BY_SA_4, source: 'https://commons.wikimedia.org/wiki/File:Unfertige_Dinge_003_2022_10_26.jpg' },
  { usage: 'Maison neuve : pose des tuiles', titre: 'Kattotiilien asentaminen', auteur: 'D100a', ...BY_SA_3, source: 'https://commons.wikimedia.org/wiki/File:Kattotiilien_asentaminen.jpg' },
  { usage: 'Couverture neuve', titre: 'FEMA - 25683 - Photograph by Mark Wolfe taken on 08-15-2006 in Mississippi', auteur: 'Mark Wolfe (FEMA)', licence: 'Domaine public', source: 'https://commons.wikimedia.org/wiki/File:FEMA_-_25683_-_Photograph_by_Mark_Wolfe_taken_on_08-15-2006_in_Mississippi.jpg' },
  { usage: 'Maison ancienne : réfection', titre: '00486 couvreur', auteur: 'Heurtelions', ...BY_SA_3, source: 'https://commons.wikimedia.org/wiki/File:00486_couvreur.jpg' },
  { usage: 'Démoussage et nettoyage', titre: 'Manual worker - pressure cleaning', auteur: 'GeorgeTan#5 (Flickr)', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://commons.wikimedia.org/wiki/File:Manual_worker_-_pressure_cleaning_-_Flickr_-_GeorgeTan%5E5.jpg' },
];
