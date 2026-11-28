import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import { entreprise, hero } from '../data/entreprise';
import { mousse } from '../data/photos';
import styles from './HeroToit.module.css';

const entre = (p: number, [debut, fin]: readonly [number, number]) => Math.min(1, Math.max(0, (p - debut) / (fin - debut)));
const moinsDAnimations = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;

/**
 * Haut de page animé, joué une fois à l'arrivée : toit couvert de mousse → la mousse de traitement descend sur les
 * tuiles → un jet d'eau rince de gauche à droite et découvre le toit propre → le titre et les boutons arrivent.
 * « Revoir le nettoyage » le rejoue. « Moins d'animations » : directement le toit propre et le texte.
 */
export function HeroToit() {
  const section = useRef<HTMLElement>(null);
  const [fixe] = useState(moinsDAnimations);
  const [tour, setTour] = useState(0);
  const [etape, setEtape] = useState(fixe ? -1 : 0);
  const [fini, setFini] = useState(fixe);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const poser = (p: number) => {
      el.style.setProperty('--traitement', String(entre(p, hero.moments.traitement) * 100));
      el.style.setProperty('--rincage', String(entre(p, hero.moments.rincage) * 100));
      setEtape(hero.etapes.findIndex((e) => p >= e.de && p < e.a));
      setFini(p >= hero.moments.final);
    };
    if (fixe) { poser(1); return; }
    let image = 0;
    let depart = 0;
    const pas = (maintenant: number) => {
      depart ||= maintenant;
      const p = Math.min(1, (maintenant - depart) / hero.dureeMs);
      poser(p);
      if (p < 1) image = requestAnimationFrame(pas);
    };
    poser(0);
    image = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(image);
  }, [fixe, tour]);

  return (
    <section ref={section} className={`${styles.hero} ${fini ? styles.fini : ''}`} aria-labelledby="titre-accueil"
      style={{ '--traitement': fixe ? 100 : 0, '--rincage': fixe ? 100 : 0 } as CSSProperties}>
      <div className={styles.images} aria-hidden="true">
        <img className={styles.image} src={hero.images.sale.src} srcSet={hero.images.sale.srcSet} sizes="100vw" alt="" fetchPriority="high" />
        <div className={styles.mousse} style={{ backgroundImage: `url(${mousse})` }} />
        <div className={styles.propre}>
          <img className={styles.image} src={hero.images.propre.src} srcSet={hero.images.propre.srcSet} sizes="100vw" alt="" />
        </div>
        <span className={styles.jet} />
      </div>
      <div className={styles.voile} aria-hidden="true" />

      {hero.etapes.map((e, i) => (
        <p key={e.texte} className={`${styles.etape} ${etape === i ? styles.etapeVisible : ''}`} aria-hidden="true">
          {e.texte.split('\n').map((ligne, j) => <Fragment key={j}>{j > 0 && <br />}{ligne}</Fragment>)}
        </p>
      ))}

      <div className={styles.contenu}>
        <div className={styles.carte}>
          <p className={styles.surtitre}>{hero.surtitre}</p>
          <h1 id="titre-accueil" className={styles.titre}>{hero.titre}</h1>
          <p className={styles.introduction}>{hero.introduction}</p>
          <div className={styles.boutons}>
            <a href="#devis" className={styles.bouton}>{hero.boutonDevis}</a>
            <a href={entreprise.telephoneLien} className={styles.boutonClair}>Appeler le {entreprise.telephone}</a>
          </div>
          <ul className={styles.points}>
            {hero.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      </div>

      {fini && !fixe && (
        <button type="button" className={styles.rejouer} onClick={() => setTour((t) => t + 1)}>{hero.rejouer}</button>
      )}
    </section>
  );
}
