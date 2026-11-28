import { Comparateur } from '@bsandoz/ui';
import { Apparition } from './components/Apparition';
import { Cadre } from './components/Cadre';
import { Compteur } from './components/Compteur';
import { FormulaireDevis } from './components/FormulaireDevis';
import { HeroToit } from './components/HeroToit';
import { Onglets } from './components/Onglets';
import { devis as devisSection } from './data/devis';
import {
  avis, deroule, engagements, entreprise, faq, garanties, neufAncien, realisations, services, zone,
} from './data/entreprise';
import { photos } from './data/photos';
import styles from './App.module.css';

/** Pictogrammes au trait de la bande des engagements. */
const ICONES: Record<(typeof engagements)[number]['icone'], string> = {
  devis: 'M7 3h7l4 4v14H7z M14 3v4h4 M10 12h5 M10 16h5',
  bouclier: 'M12 3 5 6v6c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6z M9 12l2 2 4-4',
  casque: 'M4 16h16 M5 16a7 7 0 0 1 14 0 M12 9V6 M3 19h18',
  balai: 'M14 4 9 13 M6 13h7l2 7H4z M8 17v3 M11 17v3',
};

function EnTete({ surtitre, titre, id, clair = false }: { surtitre: string; titre: string; id: string; clair?: boolean }) {
  return (
    <Apparition className={styles.enTete}>
      <p className={clair ? `${styles.surtitre} ${styles.surtitreClair}` : styles.surtitre}>{surtitre}</p>
      <h2 id={id} className={styles.titre}>{titre}</h2>
    </Apparition>
  );
}

/**
 * Accueil : une seule page, menu par ancres. Peu de texte, une mise en page différente par section (mosaïque de photos,
 * onglets, frise, grands chiffres, formulaire en étapes) et des apparitions au défilement.
 */
export function App() {
  return (
    <Cadre surAccueil>
      <HeroToit />

      <section className={styles.engagements} aria-label="Nos engagements">
        <ul>
          {engagements.map((e, i) => (
            <Apparition as="li" key={e.titre} delai={i * 90}>
              <svg viewBox="0 0 24 24" className={styles.icone} aria-hidden="true" focusable="false">
                <path d={ICONES[e.icone]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p><strong>{e.titre}</strong> {e.texte}</p>
            </Apparition>
          ))}
        </ul>
      </section>

      <section id="services" className={styles.section} aria-labelledby="titre-services">
        <div className={styles.interieur}>
          <EnTete surtitre={services.surtitre} titre={services.titre} id="titre-services" />
          <ul className={styles.mosaique}>
            {services.liste.map((s, i) => (
              <Apparition as="li" key={s.titre} delai={(i % 3) * 100} className={styles.tuile}>
                <img src={s.photo.src} srcSet={s.photo.srcSet} sizes="(min-width: 60rem) 40vw, 100vw" alt="" loading="lazy" decoding="async" />
                <div className={styles.tuileTexte}>
                  <h3>{s.titre}</h3>
                  <p>{s.texte}</p>
                </div>
              </Apparition>
            ))}
          </ul>
        </div>
      </section>

      <section id="realisations" className={`${styles.section} ${styles.sombre}`} aria-labelledby="titre-realisations">
        <div className={`${styles.interieur} ${styles.etroit}`}>
          <EnTete surtitre={realisations.surtitre} titre={realisations.titre} id="titre-realisations" clair />
          <Apparition>
            <Onglets
              clair
              libelle="Choisir une réalisation"
              elements={realisations.liste}
              titre={(r) => r.titre}
              panneau={(r) => (
                <figure className={styles.comparaison}>
                  <Comparateur avant={r.avant} apres={r.apres} sizes="(min-width: 60rem) 56rem, 100vw" ratio="16 / 10"
                    libelleCurseur={`Comparer avant et après : ${r.titre.toLowerCase()}`} />
                  <figcaption><strong>{r.travaux}</strong> · {realisations.consigne}</figcaption>
                </figure>
              )}
            />
          </Apparition>
          <p className={styles.noteClaire}>{realisations.avertissement}</p>
        </div>
      </section>

      <section id="neuf-ancien" className={styles.section} aria-labelledby="titre-neuf-ancien">
        <div className={styles.interieur}>
          <EnTete surtitre={neufAncien.surtitre} titre={neufAncien.titre} id="titre-neuf-ancien" />
          <Apparition>
            <Onglets
              libelle="Type de maison"
              elements={neufAncien.chantiers}
              titre={(c) => c.onglet}
              panneau={(c) => (
                <div className={styles.chantier}>
                  <img src={c.photo.src} srcSet={c.photo.srcSet} sizes="(min-width: 60rem) 36rem, 100vw" alt={c.photo.alt} loading="lazy" decoding="async" />
                  <div>
                    <p className={styles.phrase}>{c.phrase}</p>
                    <ol className={styles.pastilles}>
                      {c.etapes.map((e, i) => (
                        <li key={e.titre} style={{ animationDelay: `${i * 90}ms` }}>
                          <span className={styles.rang} aria-hidden="true">{i + 1}</span>
                          <strong>{e.titre}</strong> <span>{e.texte}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}
            />
          </Apparition>
        </div>
      </section>

      <section className={styles.bandeauPhoto} aria-labelledby="titre-deroule">
        <img src={photos.charpente.src} srcSet={photos.charpente.srcSet} sizes="100vw" alt="" loading="lazy" decoding="async" />
        <div className={styles.interieur}>
          <EnTete surtitre={deroule.surtitre} titre={deroule.titre} id="titre-deroule" clair />
          <Apparition as="ol" className={styles.frise}>
            {deroule.etapes.map((e, i) => (
              <li key={e.titre} style={{ transitionDelay: `${200 + i * 140}ms` }}>
                <span className={styles.point} aria-hidden="true">{i + 1}</span>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </li>
            ))}
          </Apparition>
        </div>
      </section>

      <section id="garanties" className={styles.section} aria-labelledby="titre-garanties">
        <div className={styles.interieur}>
          <EnTete surtitre={garanties.surtitre} titre={garanties.titre} id="titre-garanties" />
          <dl className={styles.durees}>
            {garanties.durees.map((g, i) => (
              <Apparition key={g.titre} delai={i * 120} className={styles.duree}>
                <dt>
                  <span className={styles.chiffre}><Compteur valeur={g.valeur} /></span>
                  <span className={styles.unite}>{g.unite}</span>
                  <span className={styles.dureeTitre}>{g.titre}</span>
                </dt>
                <dd>{g.texte}<small>{g.loi}</small></dd>
              </Apparition>
            ))}
          </dl>
          <ul className={styles.plus}>
            {garanties.plus.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <p className={styles.note}>{garanties.note}</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.zone}`} aria-labelledby="titre-zone">
        <div className={`${styles.interieur} ${styles.zoneGrille}`}>
          <div>
            <EnTete surtitre={zone.surtitre} titre={zone.titre} id="titre-zone" />
            <p className={styles.chapo}>{zone.texte}</p>
            <ul className={styles.communes}>
              {zone.communes.map((c, i) => (
                <Apparition as="li" key={c} delai={i * 50}>{c}</Apparition>
              ))}
            </ul>
          </div>
          <Apparition className={styles.avis} role="region" aria-labelledby="titre-avis">
            <h2 id="titre-avis">{avis.titre}</h2>
            <p>{avis.texte}</p>
          </Apparition>
        </div>
      </section>

      <section id="faq" className={`${styles.section} ${styles.clair}`} aria-labelledby="titre-faq">
        <div className={`${styles.interieur} ${styles.etroit}`}>
          <EnTete surtitre={faq.surtitre} titre={faq.titre} id="titre-faq" />
          <div className={styles.faq}>
            {faq.liste.map((f, i) => (
              <Apparition as="details" key={f.q} delai={i * 60}>
                <summary>{f.q}</summary>
                <p>{f.r}</p>
              </Apparition>
            ))}
          </div>
        </div>
      </section>

      <section id="devis" className={`${styles.section} ${styles.devisFond}`} aria-labelledby="titre-devis">
        <div className={`${styles.interieur} ${styles.devis}`}>
          <div>
            <EnTete surtitre={devisSection.surtitre} titre={devisSection.titre} id="titre-devis" />
            <p className={styles.chapo}>{devisSection.intro}</p>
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
