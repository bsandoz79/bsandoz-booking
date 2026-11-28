import { useState, type ReactNode } from 'react';
import { entreprise, menu, piedDePage } from '../data/entreprise';
import styles from './Cadre.module.css';

/** Logo : un toit à deux pans et une cheminée, dessiné en code. */
export function Logo() {
  return (
    <svg viewBox="0 0 48 40" className={styles.logo} aria-hidden="true" focusable="false">
      <path d="M3 22 24 5l21 17" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M33 13V7h5v10" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M10 22v13h28V22" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.55" />
    </svg>
  );
}

/** Lien du menu : ancre de l'accueil, ou accueil + ancre depuis une page légale. */
const lien = (ancre: string, surAccueil: boolean) => (surAccueil ? `#${ancre}` : `/#${ancre}`);

/**
 * Cadre commun : bandeau « site fictif », en-tête (logo, menu, téléphone), pied de page.
 * Sur téléphone, le menu se replie derrière un bouton et une barre fixe propose « Appeler » et « Devis gratuit ».
 */
export function Cadre({ children, surAccueil = false }: { children: ReactNode; surAccueil?: boolean }) {
  const [menuOuvert, setMenuOuvert] = useState(false);
  return (
    <>
      <a href="#contenu" className={styles.evitement}>Aller au contenu</a>
      <p className={styles.bandeau} role="note">
        {entreprise.bandeau} <a href={entreprise.createurLien}>bsandoz.fr</a>
      </p>
      <header className={styles.entete}>
        <div className={styles.enteteInterieur}>
          <a href="/" className={styles.marque}>
            <Logo />
            <span>
              <span className={styles.marqueNom}>{entreprise.nom}</span>
              <span className={styles.marqueMetier}>{entreprise.metier}</span>
            </span>
          </a>
          <button
            type="button"
            className={styles.boutonMenu}
            aria-expanded={menuOuvert}
            aria-controls="menu-principal"
            onClick={() => setMenuOuvert((o) => !o)}
          >
            {menuOuvert ? 'Fermer' : 'Menu'}
          </button>
          <nav id="menu-principal" aria-label="Menu principal" className={menuOuvert ? `${styles.menu} ${styles.menuOuvert}` : styles.menu}>
            <ul>
              {menu.map((m) => (
                <li key={m.ancre}>
                  <a href={lien(m.ancre, surAccueil)} onClick={() => setMenuOuvert(false)} className={m.ancre === 'devis' ? styles.menuDevis : undefined}>
                    {m.libelle}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={entreprise.telephoneLien} className={styles.telephone}>
            {entreprise.telephone} <span className={styles.fictif}>(fictif)</span>
          </a>
        </div>
      </header>
      <main id="contenu">{children}</main>
      <footer className={styles.pied}>
        <div className={styles.piedInterieur}>
          <div className={styles.piedMarque}>
            <Logo />
            <p>
              <strong>{entreprise.nom}</strong>
              <br />
              {entreprise.slogan}
            </p>
          </div>
          <nav aria-label="Plan du site">
            <ul className={styles.piedMenu}>
              {menu.map((m) => (
                <li key={m.ancre}><a href={lien(m.ancre, surAccueil)}>{m.libelle}</a></li>
              ))}
            </ul>
          </nav>
          <p className={styles.piedCoordonnees}>
            {entreprise.adresse}, {entreprise.ville} ({entreprise.adresseNote})
            <br />
            <a href={entreprise.telephoneLien}>{entreprise.telephone}</a> (fictif)
            <br />
            {entreprise.horaires}
          </p>
        </div>
        <div className={styles.piedBas}>
          <p>
            <a href="/mentions-legales">Mentions légales et crédits photos</a>
            {' · '}
            <a href="/confidentialite">Politique de confidentialité</a>
            {' · '}
            {piedDePage.realisation} : <a href={entreprise.createurLien}>bsandoz.fr</a>
          </p>
        </div>
      </footer>
      <div className={styles.barreMobile}>
        <a href={entreprise.telephoneLien}>Appeler</a>
        <a href={lien('devis', surAccueil)} className={styles.barreDevis}>Devis gratuit</a>
      </div>
    </>
  );
}
