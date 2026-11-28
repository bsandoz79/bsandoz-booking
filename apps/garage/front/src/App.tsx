import { useState } from 'react';
import { Apparition } from './components/Apparition';
import { Cadre } from './components/Cadre';
import { Devis } from './components/Devis';
import { Prestations } from './components/Prestations';
import { Reservation } from './components/Reservation';
import { atelier, devis, faq, garage, hero, pagePrestations, reservation, signature } from './data/garage';
import styles from './App.module.css';

function EnTete({ surtitre, titre, id, phrase }: { surtitre: string; titre: string; id: string; phrase?: string }) {
  return (
    <Apparition className={styles.enTete}>
      <p className={styles.surtitre}>{surtitre}</p>
      <h2 id={id} className={styles.titre}>{titre}</h2>
      {phrase && <p className={styles.phrase}>{phrase}</p>}
    </Apparition>
  );
}

/**
 * Accueil : une grande photo avec le texte au premier plan, puis la carte des prestations, la prise de rendez-vous,
 * l'atelier, le devis et les infos. Les prestations choisies dans la carte remplissent le module de rendez-vous.
 */
export function App() {
  const [choix, setChoix] = useState<string[]>([]);
  const reserver = (id: string) => {
    setChoix((c) => (c.includes(id) ? c : [...c, id]));
    document.getElementById('reserver')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Cadre surAccueil>
      <section className={styles.hero} aria-labelledby="titre-accueil">
        <img className={styles.heroImage} src={hero.photo.src} srcSet={hero.photo.srcSet} sizes="100vw" alt="" fetchPriority="high" />
        <div className={styles.heroVoile} aria-hidden="true" />
        <div className={styles.heroTexte}>
          <p className={styles.heroSurtitre}>{hero.surtitre}</p>
          <h1 id="titre-accueil" className={styles.heroTitre}>{hero.titre}</h1>
          <p className={styles.heroPhrase}>{hero.phrase}</p>
          <div className={styles.heroBoutons}>
            <a href="#reserver" className={styles.boutonOr}>{hero.reserver}</a>
            <a href="#devis" className={styles.boutonContour}>{hero.devis}</a>
          </div>
        </div>
      </section>

      <section className={styles.signature} aria-label="Nos engagements">
        <ul>
          {signature.map((s, i) => <Apparition as="li" key={s} delai={i * 100}>{s}</Apparition>)}
        </ul>
      </section>

      <section id="prestations" className={styles.section} aria-labelledby="titre-prestations">
        <div className={styles.interieur}>
          <EnTete surtitre={pagePrestations.surtitre} titre={pagePrestations.titre} id="titre-prestations" />
          <Apparition><Prestations onReserver={reserver} /></Apparition>
        </div>
      </section>

      <section id="reserver" className={`${styles.section} ${styles.sombre}`} aria-labelledby="titre-reserver">
        <div className={styles.interieur}>
          <EnTete surtitre={reservation.surtitre} titre={reservation.titre} id="titre-reserver" phrase={reservation.phrase} />
          <Reservation choix={choix} setChoix={setChoix} />
        </div>
      </section>

      <section id="atelier" className={styles.atelier} aria-labelledby="titre-atelier">
        <img src={atelier.photo.src} srcSet={atelier.photo.srcSet} sizes="(min-width: 60rem) 55vw, 100vw" alt={atelier.photo.alt} loading="lazy" decoding="async" />
        <div className={styles.atelierTexte}>
          <EnTete surtitre={atelier.surtitre} titre={atelier.titre} id="titre-atelier" />
          <ol>
            {atelier.points.map((p, i) => (
              <Apparition as="li" key={p.titre} delai={i * 120}>
                <span className={styles.numero} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.titre}</h3>
                <p>{p.texte}</p>
              </Apparition>
            ))}
          </ol>
        </div>
      </section>

      <section id="devis" className={`${styles.section} ${styles.ivoire}`} aria-labelledby="titre-devis">
        <div className={`${styles.interieur} ${styles.devis}`}>
          <EnTete surtitre={devis.surtitre} titre={devis.titre} id="titre-devis" phrase={devis.phrase} />
          <Apparition><Devis /></Apparition>
        </div>
      </section>

      <section id="infos" className={styles.section} aria-labelledby="titre-infos">
        <div className={`${styles.interieur} ${styles.infos}`}>
          <div>
            <EnTete surtitre="Infos" titre="Questions fréquentes" id="titre-infos" />
            {faq.map((f) => (
              <details key={f.q} className={styles.question}>
                <summary>{f.q}</summary>
                <p>{f.r}</p>
              </details>
            ))}
          </div>
          <Apparition className={styles.carteInfos}>
            <p className={styles.surtitre}>L’atelier</p>
            <p className={styles.adresse}>{garage.adresse}<br />{garage.ville}</p>
            <p className={styles.fictif}>({garage.adresseNote})</p>
            <dl>
              {garage.horaires.map((h) => <div key={h.jours}><dt>{h.jours}</dt><dd>{h.heures}</dd></div>)}
            </dl>
            <a href={garage.telephoneLien} className={styles.telephone}>{garage.telephone}</a> <span className={styles.fictif}>(fictif)</span>
          </Apparition>
        </div>
      </section>
    </Cadre>
  );
}
