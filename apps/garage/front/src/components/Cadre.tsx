import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { garage, menu, piedDePage } from '../data/garage';
import { useDemo } from '../etat/Demo';
import styles from './Cadre.module.css';

/** Monogramme : un « S » dans un losange fin, dessiné en code. */
export function Monogramme() {
  return (
    <svg viewBox="0 0 40 40" className={styles.monogramme} aria-hidden="true" focusable="false">
      <path d="M20 2 38 20 20 38 2 20Z" fill="none" stroke="currentColor" strokeWidth="1" />
      <text x="20" y="26.5" textAnchor="middle" fontSize="17" fontFamily="'Bodoni Moda Variable', Georgia, serif" fill="currentColor">S</text>
    </svg>
  );
}

const lien = (ancre: string, surAccueil: boolean) => (surAccueil ? `#${ancre}` : `/#${ancre}`);

/**
 * Cadre commun : bandeau « site fictif », en-tête transparent sur la photo d'accueil qui devient opaque au défilement,
 * pied de page avec horaires. Sur téléphone, menu repliable et barre « Appeler / Rendez-vous » en bas de l'écran.
 */
export function Cadre({ children, surAccueil = false }: { children: ReactNode; surAccueil?: boolean }) {
  const { naviguer } = useDemo();
  /** Lien interne vers une autre page : sans rechargement, pour garder l'état de la démonstration. */
  const interne = (chemin: string) => (e: MouseEvent) => {
    if (!chemin.startsWith('/')) return;
    e.preventDefault();
    setMenuOuvert(false);
    naviguer(chemin);
  };
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [defile, setDefile] = useState(!surAccueil);
  useEffect(() => {
    if (!surAccueil) return;
    const surveiller = () => setDefile(window.scrollY > 40);
    surveiller();
    window.addEventListener('scroll', surveiller, { passive: true });
    return () => window.removeEventListener('scroll', surveiller);
  }, [surAccueil]);

  return (
    <>
      <a href="#contenu" className={styles.evitement}>Aller au contenu</a>
      <p className={styles.bandeau} role="note">
        {garage.bandeau} <a href={garage.createurLien}>bsandoz.fr</a>
      </p>
      <header className={`${styles.entete} ${surAccueil ? styles.surPhoto : ''} ${defile || menuOuvert ? styles.opaque : ''}`}>
        <div className={styles.enteteInterieur}>
          <a href="/" className={styles.marque} onClick={interne('/')}>
            <Monogramme />
            <span>
              <span className={styles.marqueNom}>{garage.nom}</span>
              <span className={styles.marqueMetier}>{garage.metier}</span>
            </span>
          </a>
          <button type="button" className={styles.boutonMenu} aria-expanded={menuOuvert} aria-controls="menu-principal" onClick={() => setMenuOuvert((o) => !o)}>
            {menuOuvert ? 'Fermer' : 'Menu'}
          </button>
          <nav id="menu-principal" aria-label="Menu principal" className={menuOuvert ? `${styles.menu} ${styles.menuOuvert}` : styles.menu}>
            <ul>
              {menu.map((m) => (
                <li key={m.ancre}>
                  <a href={lien(m.ancre, surAccueil)} onClick={surAccueil ? () => setMenuOuvert(false) : interne(lien(m.ancre, false))}
                    className={m.ancre === 'reserver' ? styles.menuRdv : undefined}>{m.libelle}</a>
                </li>
              ))}
              <li><a href="/pro" onClick={interne('/pro')} className={styles.menuPro}>Espace pro</a></li>
            </ul>
          </nav>
        </div>
      </header>
      <main id="contenu">{children}</main>
      <footer className={styles.pied}>
        <div className={styles.piedInterieur}>
          <div className={styles.piedMarque}>
            <Monogramme />
            <p><span className={styles.piedNom}>{garage.nom}</span><br />{garage.metier}</p>
          </div>
          <dl className={styles.horaires}>
            {garage.horaires.map((h) => (
              <div key={h.jours}><dt>{h.jours}</dt><dd>{h.heures}</dd></div>
            ))}
          </dl>
          <p className={styles.coordonnees}>
            {garage.adresse}, {garage.ville} ({garage.adresseNote})
            <br /><a href={garage.telephoneLien}>{garage.telephone}</a> (fictif)
          </p>
        </div>
        <p className={styles.piedBas}>
          <a href="/mentions-legales" onClick={interne('/mentions-legales')}>Mentions légales et crédits photos</a> · <a href="/confidentialite" onClick={interne('/confidentialite')}>Confidentialité</a> · <a href="/pro" onClick={interne('/pro')}>Espace pro (démonstration)</a> · {piedDePage.realisation} : <a href={garage.createurLien}>bsandoz.fr</a>
        </p>
      </footer>
      <div className={styles.barreMobile}>
        <a href={garage.telephoneLien}>Appeler</a>
        <a href={lien('reserver', surAccueil)} className={styles.barreRdv} onClick={surAccueil ? undefined : interne('/#reserver')}>Rendez-vous</a>
      </div>
    </>
  );
}
