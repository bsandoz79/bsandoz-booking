import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import styles from './Onglets.module.css';

/**
 * Onglets accessibles (tablist) : un panneau visible à la fois, flèches gauche / droite, Début et Fin au clavier.
 * Le panneau change avec un fondu.
 */
export function Onglets<T>({ libelle, elements, titre, panneau, clair = false }: {
  libelle: string;
  elements: T[];
  titre: (e: T) => string;
  panneau: (e: T) => ReactNode;
  clair?: boolean;
}) {
  const [actif, setActif] = useState(0);
  const id = useId();
  const boutons = useRef<(HTMLButtonElement | null)[]>([]);
  const aller = (i: number) => {
    const n = (i + elements.length) % elements.length;
    setActif(n);
    boutons.current[n]?.focus();
  };
  const clavier = (e: KeyboardEvent) => {
    const cibles: Record<string, number> = { ArrowRight: actif + 1, ArrowLeft: actif - 1, Home: 0, End: elements.length - 1 };
    if (e.key in cibles) { e.preventDefault(); aller(cibles[e.key]); }
  };
  return (
    <div className={clair ? `${styles.onglets} ${styles.clair}` : styles.onglets}>
      <div role="tablist" aria-label={libelle} className={styles.liste} onKeyDown={clavier}>
        {elements.map((e, i) => (
          <button
            key={titre(e)}
            ref={(b) => { boutons.current[i] = b; }}
            type="button"
            role="tab"
            id={`${id}-onglet-${i}`}
            aria-selected={i === actif}
            aria-controls={`${id}-panneau`}
            tabIndex={i === actif ? 0 : -1}
            className={styles.onglet}
            onClick={() => setActif(i)}
          >
            {titre(e)}
          </button>
        ))}
      </div>
      <div key={actif} role="tabpanel" id={`${id}-panneau`} aria-labelledby={`${id}-onglet-${actif}`} className={styles.panneau}>
        {panneau(elements[actif])}
      </div>
    </div>
  );
}
