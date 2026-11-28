import { useState } from 'react';
import { formatEuros } from '@bsandoz/ui';
import { categories, pagePrestations, type CategorieId } from '../data/garage';
import { useDemo } from '../etat/Demo';
import { dureeLisible } from '../data/creneaux';
import styles from './Prestations.module.css';

/**
 * Carte des prestations façon menu : une catégorie à la fois, une ligne par prestation (nom, durée, prix de départ,
 * bouton « Réserver »). La photo à côté change avec la ligne survolée ou sélectionnée au clavier.
 * « Réserver » ajoute la prestation au module de rendez-vous et y fait descendre.
 */
export function Prestations({ onReserver }: { onReserver: (id: string) => void }) {
  const prestations = useDemo().etat.prestations.filter((p) => p.active !== false);
  const [categorie, setCategorie] = useState<CategorieId>('entretien');
  const liste = prestations.filter((p) => p.categorie === categorie);
  const [survol, setSurvol] = useState(liste[0]?.id ?? '');
  const active = prestations.find((p) => p.id === survol) ?? liste[0] ?? prestations[0];
  const choisir = (c: CategorieId) => { setCategorie(c); setSurvol(prestations.find((p) => p.categorie === c)?.id ?? ''); };

  return (
    <div className={styles.prestations}>
      <div className={styles.photo} aria-hidden="true">
        {prestations.map((p) => (
          <img key={p.id} src={p.photo.src} srcSet={p.photo.srcSet} sizes="(min-width: 60rem) 40vw, 100vw" alt="" loading="lazy" decoding="async"
            className={p.id === active?.id ? styles.visible : undefined} />
        ))}
      </div>
      <div>
        <div className={styles.filtres} role="group" aria-label="Catégorie de prestations">
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={c.id === categorie} onClick={() => choisir(c.id)}>{c.libelle}</button>
          ))}
        </div>
        <ul key={categorie} className={styles.liste}>
          {liste.map((p, i) => (
            <li key={p.id} onMouseEnter={() => setSurvol(p.id)} onFocus={() => setSurvol(p.id)} style={{ animationDelay: `${i * 70}ms` }}
              className={p.id === active?.id ? styles.ligneActive : undefined}>
              <div className={styles.texte}>
                <h3>{p.nom}</h3>
                <p>{p.detail}</p>
              </div>
              <p className={styles.meta}><span>{dureeLisible(p.dureeMin)}</span><span>dès {formatEuros(p.prixCents)}</span></p>
              <button type="button" className={styles.reserver} onClick={() => onReserver(p.id)} aria-label={`${pagePrestations.reserver} : ${p.nom}`}>
                {pagePrestations.reserver}
              </button>
            </li>
          ))}
        </ul>
        {categorie === 'controle' && <p className={styles.note}>{pagePrestations.noteControle}</p>}
        <p className={styles.noteDiscrete}>{pagePrestations.noteTarifs}</p>
      </div>
    </div>
  );
}
