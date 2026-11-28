import { useId, useState, type CSSProperties } from 'react';
import styles from './Comparateur.module.css';

export interface ImageComparee {
  src: string;
  alt: string;
  srcSet?: string;
}

export interface ComparateurProps {
  avant: ImageComparee;
  apres: ImageComparee;
  /** Libellés posés sur les images (par défaut « Avant » et « Après »). */
  libelleAvant?: string;
  libelleApres?: string;
  /** Nom du curseur pour les lecteurs d'écran. */
  libelleCurseur?: string;
  /** Position de départ du séparateur, en pourcentage (50 par défaut). */
  depart?: number;
  /** Largeurs d'affichage (attribut `sizes`) quand les images ont un `srcSet`. */
  sizes?: string;
  /** Rapport largeur / hauteur du cadre (ex. « 4 / 3 »). */
  ratio?: string;
}

/**
 * Comparaison avant / après de deux images de même cadrage : un séparateur que l'on fait glisser (souris, doigt ou
 * clavier, car c'est un vrai curseur `input type="range"`) découvre l'image « après ».
 */
export function Comparateur({
  avant, apres, libelleAvant = 'Avant', libelleApres = 'Après', libelleCurseur = 'Comparer avant et après',
  depart = 50, sizes, ratio = '4 / 3',
}: ComparateurProps) {
  const [position, setPosition] = useState(depart);
  const id = useId();
  return (
    <div className={styles.cadre} style={{ '--position': `${position}%`, '--ratio': ratio } as CSSProperties}>
      <img className={styles.image} src={avant.src} srcSet={avant.srcSet} sizes={sizes} alt={avant.alt} loading="lazy" decoding="async" />
      <div className={styles.apres}>
        <img className={styles.image} src={apres.src} srcSet={apres.srcSet} sizes={sizes} alt={apres.alt} loading="lazy" decoding="async" />
      </div>
      <span className={`${styles.etiquette} ${styles.etiquetteAvant}`} aria-hidden="true">{libelleAvant}</span>
      <span className={`${styles.etiquette} ${styles.etiquetteApres}`} aria-hidden="true">{libelleApres}</span>
      <span className={styles.separateur} aria-hidden="true"><span className={styles.poignee} /></span>
      <label className={styles.masque} htmlFor={id}>{libelleCurseur}</label>
      <input
        id={id}
        className={styles.curseur}
        type="range"
        min={0}
        max={100}
        step={1}
        value={position}
        aria-valuetext={`${position} % ${libelleApres.toLowerCase()}`}
        onChange={(e) => setPosition(Number(e.target.value))}
      />
    </div>
  );
}
