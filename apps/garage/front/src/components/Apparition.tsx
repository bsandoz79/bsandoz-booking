import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';
import styles from './Apparition.module.css';

/**
 * Fait apparaître son contenu (fondu et glissé) quand il entre à l'écran, une seule fois.
 * `delai` décale l'apparition (en ms) pour enchaîner des éléments voisins. Sans IntersectionObserver ou avec
 * « moins d'animations » : visible tout de suite.
 */
export function Apparition({ children, as: Balise = 'div', className = '', delai = 0, ...reste }: {
  children: ReactNode; as?: ElementType; className?: string; delai?: number; [attribut: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true,
  );
  useEffect(() => {
    const el = ref.current;
    if (visible || !el) return;
    const obs = new IntersectionObserver(([entree]) => {
      if (entree.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { rootMargin: '0px 0px -12% 0px' });
    obs.observe(el);
    return () => obs.disconnect();
  }, [visible]);
  return (
    <Balise ref={ref} className={`${styles.apparition} ${visible ? styles.visible : ''} ${className}`}
      style={{ '--delai': `${delai}ms` } as CSSProperties} data-visible={visible || undefined} {...reste}>
      {children}
    </Balise>
  );
}
