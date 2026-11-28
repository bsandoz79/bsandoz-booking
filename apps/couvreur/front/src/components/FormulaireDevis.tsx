import { useRef, useState, type FormEvent } from 'react';
import { ChoiceChips, Field } from '@bsandoz/ui';
import { devis } from '../data/devis';
import styles from './FormulaireDevis.module.css';

type Champ = keyof typeof devis.erreurs;
type Erreurs = Partial<Record<Champ, string>>;

export interface Demande {
  travaux: string[];
  batiment: string;
  couverture: string;
  surface: string;
  urgent: boolean;
  nom: string;
  telephone: string;
  email: string;
  commune: string;
  rappel: string;
  message: string;
  photos: number;
  consentement: boolean;
}

const VIDE: Demande = {
  travaux: [], batiment: '', couverture: '', surface: '', urgent: false, nom: '', telephone: '', email: '', commune: '',
  rappel: 'indifferent', message: '', photos: 0, consentement: false,
};

/** Champs contrôlés à chaque étape. */
const CHAMPS_ETAPE: Champ[][] = [['travaux'], ['batiment'], ['nom', 'telephone', 'email', 'commune', 'consentement']];

/** Contrôle de la demande : messages d'erreur par champ (vide si tout va bien). */
export function verifier(d: Demande): Erreurs {
  const e: Erreurs = {};
  if (d.travaux.length === 0) e.travaux = devis.erreurs.travaux;
  if (!d.batiment) e.batiment = devis.erreurs.batiment;
  if (!d.nom.trim()) e.nom = devis.erreurs.nom;
  if (!/^0[1-9]\d{8}$/.test(d.telephone.replace(/[\s.-]/g, ''))) e.telephone = devis.erreurs.telephone;
  if (d.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = devis.erreurs.email;
  if (!d.commune.trim()) e.commune = devis.erreurs.commune;
  if (!d.consentement) e.consentement = devis.erreurs.consentement;
  return e;
}

const libelle = (liste: { value: string; label: string }[], v: string) => liste.find((x) => x.value === v)?.label ?? '';

/**
 * Demande de devis en trois étapes (projet, toit, coordonnées) avec une barre de progression. « Continuer » contrôle
 * l'étape en cours : les erreurs s'affichent sous les champs et le premier champ en erreur reçoit le focus.
 * Démonstration : rien n'est envoyé, un récapitulatif s'affiche à la place.
 */
export function FormulaireDevis() {
  const [d, setD] = useState<Demande>(VIDE);
  const [etape, setEtape] = useState(0);
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [envoye, setEnvoye] = useState<Demande | null>(null);
  const formulaire = useRef<HTMLFormElement>(null);
  const merci = useRef<HTMLDivElement>(null);
  const maj = <K extends keyof Demande>(cle: K, valeur: Demande[K]) => setD((x) => ({ ...x, [cle]: valeur }));
  const basculer = (v: string) => maj('travaux', d.travaux.includes(v) ? d.travaux.filter((t) => t !== v) : [...d.travaux, v]);
  const derniere = etape === devis.etapes.length - 1;

  const focaliser = (selecteur: string) => requestAnimationFrame(() => formulaire.current?.querySelector<HTMLElement>(selecteur)?.focus());

  const avancer = (ev: FormEvent) => {
    ev.preventDefault();
    const toutes = verifier(d);
    const e: Erreurs = {};
    for (const c of CHAMPS_ETAPE[etape]) if (toutes[c]) e[c] = toutes[c];
    setErreurs(e);
    if (Object.keys(e).length > 0) {
      focaliser('[aria-invalid="true"], [data-erreur] input, [data-erreur] button');
      return;
    }
    if (!derniere) {
      setEtape(etape + 1);
      focaliser('legend');
      return;
    }
    setEnvoye(d);
    requestAnimationFrame(() => merci.current?.focus());
  };

  if (envoye) {
    return (
      <div ref={merci} className={styles.merci} role="status" tabIndex={-1}>
        <h3>{devis.merci.titre}</h3>
        <p>{devis.merci.texte}</p>
        <dl className={styles.recap}>
          <div><dt>Travaux</dt><dd>{envoye.travaux.map((t) => libelle(devis.travaux, t)).join(', ')}</dd></div>
          <div><dt>Bâtiment</dt><dd>{libelle(devis.batiments, envoye.batiment)}</dd></div>
          {envoye.couverture && <div><dt>Couverture</dt><dd>{libelle(devis.couvertures, envoye.couverture)}</dd></div>}
          <div><dt>Commune</dt><dd>{envoye.commune}</dd></div>
          <div><dt>Rappel</dt><dd>{envoye.telephone} · {libelle(devis.rappels, envoye.rappel).toLowerCase()}</dd></div>
        </dl>
        <button type="button" className={styles.boutonSecondaire} onClick={() => { setD(VIDE); setEtape(0); setEnvoye(null); }}>{devis.merci.nouvelle}</button>
      </div>
    );
  }

  return (
    <form ref={formulaire} className={styles.formulaire} onSubmit={avancer} noValidate aria-describedby="devis-avertissement">
      <ol className={styles.progression} aria-label="Étapes de la demande">
        {devis.etapes.map((nom, i) => (
          <li key={nom} className={i < etape ? styles.faite : i === etape ? styles.enCours : undefined} aria-current={i === etape ? 'step' : undefined}>
            <span aria-hidden="true">{i + 1}</span> {nom}
          </li>
        ))}
      </ol>

      <fieldset key={etape} className={styles.bloc}>
        <legend tabIndex={-1}>{`${etape + 1}. ${devis.etapes[etape]}`}</legend>

        {etape === 0 && (
          <>
            <div data-erreur={erreurs.travaux ? '' : undefined}>
              <p className={styles.question} id="q-travaux">Quels travaux ? <span className={styles.requis}>(plusieurs choix possibles)</span></p>
              <div className={styles.cases} role="group" aria-labelledby="q-travaux" aria-describedby={erreurs.travaux ? 'err-travaux' : undefined}>
                {devis.travaux.map((t) => (
                  <label key={t.value} className={styles.case}>
                    <input type="checkbox" checked={d.travaux.includes(t.value)} onChange={() => basculer(t.value)} />
                    <span>{t.label}</span>
                  </label>
                ))}
              </div>
              {erreurs.travaux && <p id="err-travaux" className={styles.erreur} role="alert">{erreurs.travaux}</p>}
            </div>
            <label className={styles.urgent}>
              <input type="checkbox" checked={d.urgent} onChange={(e) => maj('urgent', e.target.checked)} />
              <span>C’est urgent : fuite en cours ou dégâts après une tempête</span>
            </label>
          </>
        )}

        {etape === 1 && (
          <>
            <div data-erreur={erreurs.batiment ? '' : undefined}>
              <p className={styles.question}>Type de bâtiment</p>
              <ChoiceChips label="Type de bâtiment" choices={devis.batiments} value={d.batiment} onChange={(v) => maj('batiment', v)} />
              {erreurs.batiment && <p className={styles.erreur} role="alert">{erreurs.batiment}</p>}
            </div>
            <div>
              <p className={styles.question}>Couverture <span className={styles.requis}>(facultatif)</span></p>
              <ChoiceChips label="Couverture" choices={devis.couvertures} value={d.couverture} onChange={(v) => maj('couverture', v)} />
            </div>
            <div className={styles.deuxColonnes}>
              <Field label="Surface approximative (m²)" hint="Facultatif." inputMode="numeric" value={d.surface}
                onChange={(e) => maj('surface', e.target.value.replace(/\D/g, '').slice(0, 5))} />
              <div className={styles.photos}>
                <label htmlFor="devis-photos">Photos du toit <span className={styles.requis}>(facultatif)</span></label>
                <input id="devis-photos" type="file" accept="image/*" multiple onChange={(e) => maj('photos', e.target.files?.length ?? 0)} />
                <p className={styles.aide}>{d.photos > 0 ? `${d.photos} photo${d.photos > 1 ? 's' : ''} choisie${d.photos > 1 ? 's' : ''} (non envoyée${d.photos > 1 ? 's' : ''} : démonstration).` : 'Depuis le sol ou une fenêtre.'}</p>
              </div>
            </div>
          </>
        )}

        {etape === 2 && (
          <>
            <div className={styles.deuxColonnes}>
              <Field label="Nom et prénom" required autoComplete="name" value={d.nom} error={erreurs.nom} onChange={(e) => maj('nom', e.target.value)} />
              <Field label="Téléphone" required type="tel" autoComplete="tel" inputMode="tel" value={d.telephone} error={erreurs.telephone}
                onChange={(e) => maj('telephone', e.target.value)} />
              <Field label="E-mail" type="email" autoComplete="email" hint="Facultatif." value={d.email} error={erreurs.email}
                onChange={(e) => maj('email', e.target.value)} />
              <Field label="Commune du chantier" required autoComplete="address-level2" value={d.commune} error={erreurs.commune}
                onChange={(e) => maj('commune', e.target.value)} />
            </div>
            <div>
              <p className={styles.question}>Rappel de préférence</p>
              <ChoiceChips label="Moment du rappel" choices={devis.rappels} value={d.rappel} onChange={(v) => maj('rappel', v)} />
            </div>
            <Field label="Votre message" multiline rows={3} hint="Facultatif." value={d.message} onChange={(e) => maj('message', e.target.value)} />
            <div data-erreur={erreurs.consentement ? '' : undefined}>
              <label className={styles.consentement}>
                <input type="checkbox" checked={d.consentement} onChange={(e) => maj('consentement', e.target.checked)}
                  aria-invalid={erreurs.consentement ? true : undefined} aria-describedby={erreurs.consentement ? 'err-consentement' : undefined} />
                <span>J’accepte que mes coordonnées servent uniquement à me recontacter au sujet de cette demande.</span>
              </label>
              {erreurs.consentement && <p id="err-consentement" className={styles.erreur} role="alert">{erreurs.consentement}</p>}
            </div>
          </>
        )}
      </fieldset>

      <div className={styles.actions}>
        {etape > 0 && <button type="button" className={styles.boutonSecondaire} onClick={() => { setErreurs({}); setEtape(etape - 1); }}>Retour</button>}
        <button type="submit" className={styles.envoyer}>{derniere ? 'Envoyer ma demande' : 'Continuer'}</button>
      </div>
      <p id="devis-avertissement" className={styles.avertissement}>{devis.avertissement}</p>
    </form>
  );
}
