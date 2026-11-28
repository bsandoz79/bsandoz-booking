import { Cadre } from '../components/Cadre';
import { credits } from '../data/credits';
import type { PageLegale as Contenu } from '../data/legal';
import styles from './PageLegale.module.css';

/** Page légale (mentions légales, confidentialité) ; les mentions légales listent aussi les crédits photos. */
export function PageLegale({ page, avecCredits = false }: { page: Contenu; avecCredits?: boolean }) {
  return (
    <Cadre>
      <article className={styles.page}>
        <h1>{page.titre}</h1>
        <p className={styles.intro}>{page.intro}</p>
        {page.sections.map((s) => (
          <section key={s.titre}>
            <h2>{s.titre}</h2>
            {s.paragraphes.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
        {avecCredits && (
          <section>
            <h2>Crédits photos</h2>
            <p>
              Photographies de Wikimedia Commons. Les images « avant » sont des montages : mousse, lichens et coulures ont
              été ajoutés en code sur les photos d’origine, et ces images modifiées sont diffusées sous la même licence.
              Les bâtiments photographiés n’ont aucun lien avec cette entreprise fictive.
            </p>
            <ul className={styles.credits}>
              {credits.map((c) => (
                <li key={c.source}>
                  <strong>{c.usage}</strong> : « {c.titre} », {c.auteur},{' '}
                  {c.licenceUrl ? <a href={c.licenceUrl}>{c.licence}</a> : c.licence}.{' '}
                  <a href={c.source}>Voir la source</a>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p><a href="/">Retour à l’accueil</a></p>
      </article>
    </Cadre>
  );
}
