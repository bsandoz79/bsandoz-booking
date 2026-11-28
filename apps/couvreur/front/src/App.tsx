import { Comparateur } from '@bsandoz/ui';
import { Cadre } from './components/Cadre';
import { FormulaireDevis } from './components/FormulaireDevis';
import { HeroToit } from './components/HeroToit';
import { devis as devisSection } from './data/devis';
import {
  avis, deroule, engagements, entreprise, faq, garanties, neufAncien, realisations, services, zone,
} from './data/entreprise';
import type { Photo } from './data/photos';
import styles from './App.module.css';

function EnTete({ surtitre, titre, id, clair = false }: { surtitre: string; titre: string; id: string; clair?: boolean }) {
  return (
    <>
      <p className={clair ? `${styles.surtitre} ${styles.surtitreClair}` : styles.surtitre}>{surtitre}</p>
      <h2 id={id} className={styles.titre}>{titre}</h2>
    </>
  );
}

function Image({ photo, sizes }: { photo: Photo; sizes: string }) {
  return <img src={photo.src} srcSet={photo.srcSet} sizes={sizes} alt={photo.alt} loading="lazy" decoding="async" />;
}

/** Accueil : une seule page, menu par ancres. Contenu dans data/entreprise.ts et data/devis.ts. */
export function App() {
  const colonnes = [neufAncien.neuve, neufAncien.ancienne];
  return (
    <Cadre surAccueil>
      <HeroToit />

      <section className={styles.engagements} aria-label="Nos engagements">
        <ul>
          {engagements.map((e) => (
            <li key={e.titre}>
              <h2>{e.titre}</h2>
              <p>{e.texte}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="services" className={styles.section} aria-labelledby="titre-services">
        <div className={styles.interieur}>
          <EnTete surtitre={services.surtitre} titre={services.titre} id="titre-services" />
          <ul className={styles.services}>
            {services.liste.map((s, i) => (
              <li key={s.titre}>
                <span className={styles.numero} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.titre}</h3>
                <p>{s.texte}</p>
                <ul className={styles.puces}>
                  {s.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="realisations" className={`${styles.section} ${styles.sombre}`} aria-labelledby="titre-realisations">
        <div className={styles.interieur}>
          <EnTete surtitre={realisations.surtitre} titre={realisations.titre} id="titre-realisations" clair />
          <p className={styles.intro}>{realisations.intro}</p>
          <div className={styles.realisations}>
            {realisations.liste.map((r) => (
              <article key={r.titre} className={styles.realisation} aria-labelledby={`real-${r.titre}`}>
                <Comparateur
                  avant={r.avant}
                  apres={r.apres}
                  sizes="(min-width: 60rem) 36rem, 100vw"
                  libelleCurseur={`Comparer avant et après : ${r.titre.toLowerCase()}`}
                />
                <p className={styles.lieu}>{r.lieu}</p>
                <h3 id={`real-${r.titre}`}>{r.titre}</h3>
                <p>{r.description}</p>
                <ul className={styles.puces}>
                  {r.travaux.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className={styles.noteClaire}>{realisations.avertissement}</p>
        </div>
      </section>

      <section id="neuf-ancien" className={styles.section} aria-labelledby="titre-neuf-ancien">
        <div className={styles.interieur}>
          <EnTete surtitre={neufAncien.surtitre} titre={neufAncien.titre} id="titre-neuf-ancien" />
          <div className={styles.neufAncien}>
            {colonnes.map((c) => (
              <article key={c.titre} className={styles.colonne} aria-labelledby={`col-${c.titre}`}>
                <div className={styles.photo}><Image photo={c.photo} sizes="(min-width: 60rem) 36rem, 100vw" /></div>
                <h3 id={`col-${c.titre}`}>{c.titre}</h3>
                <p>{c.intro}</p>
                <ol className={styles.etapes}>
                  {c.etapes.map((e) => (
                    <li key={e.titre}><strong>{e.titre}</strong> {e.texte}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.clair}`} aria-labelledby="titre-deroule">
        <div className={styles.interieur}>
          <EnTete surtitre={deroule.surtitre} titre={deroule.titre} id="titre-deroule" />
          <ol className={styles.deroule}>
            {deroule.etapes.map((e) => (
              <li key={e.titre}>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="garanties" className={styles.section} aria-labelledby="titre-garanties">
        <div className={styles.interieur}>
          <EnTete surtitre={garanties.surtitre} titre={garanties.titre} id="titre-garanties" />
          <dl className={styles.garanties}>
            {garanties.liste.map((g) => (
              <div key={g.titre}>
                <dt>{g.titre}</dt>
                <dd>{g.texte}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>{garanties.note}</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.clair}`} aria-labelledby="titre-zone">
        <div className={`${styles.interieur} ${styles.zoneAvis}`}>
          <div>
            <EnTete surtitre={zone.surtitre} titre={zone.titre} id="titre-zone" />
            <p>{zone.texte}</p>
            <ul className={styles.communes}>
              {zone.communes.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
          <div className={styles.avis} aria-labelledby="titre-avis" role="region">
            <p className={styles.surtitre}>{avis.surtitre}</p>
            <h2 id="titre-avis" className={styles.titrePetit}>{avis.titre}</h2>
            <p>{avis.texte}</p>
          </div>
        </div>
      </section>

      <section id="faq" className={styles.section} aria-labelledby="titre-faq">
        <div className={`${styles.interieur} ${styles.etroit}`}>
          <EnTete surtitre={faq.surtitre} titre={faq.titre} id="titre-faq" />
          <div className={styles.faq}>
            {faq.liste.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="devis" className={`${styles.section} ${styles.clair}`} aria-labelledby="titre-devis">
        <div className={`${styles.interieur} ${styles.devis}`}>
          <div>
            <EnTete surtitre={devisSection.surtitre} titre={devisSection.titre} id="titre-devis" />
            <p>{devisSection.intro}</p>
            <div className={styles.contactDirect}>
              <p>Vous préférez appeler ?</p>
              <a href={entreprise.telephoneLien}>{entreprise.telephone}</a> <span className={styles.fictif}>(fictif)</span>
              <p className={styles.horaires}>{entreprise.horaires}</p>
            </div>
          </div>
          <FormulaireDevis />
        </div>
      </section>
    </Cadre>
  );
}
