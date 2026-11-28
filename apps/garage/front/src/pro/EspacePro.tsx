import { useState, type FormEvent, type MouseEvent } from 'react';
import { Field } from '@bsandoz/ui';
import { Monogramme } from '../components/Cadre';
import { garage } from '../data/garage';
import { useDemo } from '../etat/Demo';
import { DevisPro, Fermetures, ListeRdv, Planning, PrestationsPro, TableauDeBord } from './Ecrans';
import { FicheRdv } from './FicheRdv';
import styles from './Pro.module.css';

const ONGLETS = [
  { id: 'accueil', libelle: 'Tableau de bord' },
  { id: 'planning', libelle: 'Planning' },
  { id: 'rdv', libelle: 'Rendez-vous' },
  { id: 'devis', libelle: 'Devis' },
  { id: 'prestations', libelle: 'Prestations' },
  { id: 'fermetures', libelle: 'Fermetures' },
] as const;
type Onglet = (typeof ONGLETS)[number]['id'];

export const avertissementPro = 'Démonstration : tout fonctionne, mais rien n’est enregistré. Un rechargement de la page remet tout à zéro.';

/**
 * Espace pro du garage (démonstration) : connexion sans vrai mot de passe, puis tableau de bord, planning, rendez-vous,
 * devis, prestations et fermetures. Tout agit sur l'état en mémoire partagé avec le site public.
 */
export function EspacePro() {
  const { connecte, setConnecte, naviguer, etat } = useDemo();
  const [onglet, setOnglet] = useState<Onglet>('accueil');
  const [fiche, setFiche] = useState<string | null>(null);
  const aChiffrer = etat.devis.filter((d) => d.statut === 'nouveau').length;

  const retourSite = (e: MouseEvent) => { e.preventDefault(); naviguer('/'); };

  if (!connecte) {
    const entrer = (e: FormEvent) => { e.preventDefault(); setConnecte(true); };
    return (
      <main className={styles.connexion}>
        <form className={styles.carteConnexion} onSubmit={entrer} aria-labelledby="titre-connexion">
          <Monogramme />
          <h1 id="titre-connexion">Espace pro</h1>
          <p className={styles.discret}>{garage.nom} · démonstration</p>
          <Field label="E-mail" type="email" defaultValue={garage.email} autoComplete="username" />
          <Field label="Mot de passe" type="password" defaultValue="demonstration" autoComplete="current-password" />
          <button type="submit" className={styles.boutonPrincipal}>Se connecter</button>
          <p className={styles.info}>{avertissementPro} Identifiants déjà remplis : il suffit de valider.</p>
          <a href="/" onClick={retourSite} className={styles.lienRetour}>Revenir au site</a>
        </form>
      </main>
    );
  }

  return (
    <div className={styles.pro}>
      <p className={styles.bandeau} role="note">{avertissementPro}</p>
      <header className={styles.entete}>
        <div className={styles.marque}><Monogramme /><span>{garage.nom} <small>Espace pro</small></span></div>
        <nav aria-label="Espace pro" className={styles.onglets}>
          {ONGLETS.map((o) => (
            <button key={o.id} type="button" aria-current={onglet === o.id ? 'page' : undefined} onClick={() => setOnglet(o.id)}>
              {o.libelle}{o.id === 'devis' && aChiffrer > 0 && <span className={styles.compteur} aria-label={`${aChiffrer} à chiffrer`}>{aChiffrer}</span>}
            </button>
          ))}
        </nav>
        <div className={styles.outils}>
          <a href="/" onClick={retourSite}>Voir le site</a>
          <button type="button" onClick={() => { setConnecte(false); naviguer('/'); }}>Se déconnecter</button>
        </div>
      </header>
      <main id="contenu" className={styles.contenu}>
        <h1 className={styles.titre}>{ONGLETS.find((o) => o.id === onglet)!.libelle}</h1>
        {onglet === 'accueil' && <TableauDeBord ouvrir={setFiche} />}
        {onglet === 'planning' && <Planning ouvrir={setFiche} />}
        {onglet === 'rdv' && <ListeRdv ouvrir={setFiche} />}
        {onglet === 'devis' && <DevisPro />}
        {onglet === 'prestations' && <PrestationsPro />}
        {onglet === 'fermetures' && <Fermetures />}
      </main>
      <FicheRdv id={fiche} onClose={() => setFiche(null)} />
    </div>
  );
}
