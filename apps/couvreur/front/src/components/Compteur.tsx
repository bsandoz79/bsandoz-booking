import { useEffect, useRef, useState } from 'react';

/**
 * Nombre qui défile de 0 à sa valeur quand il entre à l'écran (une fois). Les lecteurs d'écran lisent directement la
 * valeur finale ; sans IntersectionObserver ou avec « moins d'animations », la valeur finale s'affiche tout de suite.
 */
export function Compteur({ valeur, dureeMs = 1200 }: { valeur: number; dureeMs?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const fixe = typeof IntersectionObserver === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
  const [affiche, setAffiche] = useState(fixe ? valeur : 0);
  useEffect(() => {
    const el = ref.current;
    if (fixe || !el) return;
    let image = 0;
    const obs = new IntersectionObserver(([entree]) => {
      if (!entree.isIntersecting) return;
      obs.disconnect();
      const debut = performance.now();
      const pas = (t: number) => {
        const p = Math.min(1, (t - debut) / dureeMs);
        setAffiche(Math.round(valeur * (1 - (1 - p) ** 3)));
        if (p < 1) image = requestAnimationFrame(pas);
      };
      image = requestAnimationFrame(pas);
    });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(image); };
  }, [fixe, valeur, dureeMs]);
  return (
    <>
      <span ref={ref} aria-hidden="true">{affiche}</span>
      <span className="visuellement-cache">{valeur}</span>
    </>
  );
}
