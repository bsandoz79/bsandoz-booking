import { useRef, useState, type FormEvent } from 'react';
import { Field } from '@bsandoz/ui';
import { devis } from '../data/garage';
import { useDemo } from '../etat/Demo';
import styles from './Devis.module.css';

interface Demande { vehicule: string; besoin: string; nom: string; telephone: string; email: string; photos: number; consentement: boolean }
const VIDE: Demande = { vehicule: '', besoin: '', nom: '', telephone: '', email: '', photos: 0, consentement: false };

/** Contrôle de la demande de devis (exporté pour les tests). */
export function verifierDevis(d: Demande) {
  const e: Partial<Record<keyof Demande, string>> = {};
  if (!d.vehicule.trim()) e.vehicule = 'Indiquez la marque et le modèle.';
  if (d.besoin.trim().length < 10) e.besoin = 'Décrivez le besoin en quelques mots.';
  if (!d.nom.trim()) e.nom = 'Indiquez votre nom.';
  if (!/^0[1-9]\d{8}$/.test(d.telephone.replace(/[\s.-]/g, ''))) e.telephone = 'Indiquez un numéro à 10 chiffres.';
  if (d.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = 'Adresse e-mail non valide.';
  if (!d.consentement) e.consentement = 'Cochez la case pour confirmer.';
  return e;
}

/** Demande de devis courte (véhicule, besoin, photos, coordonnées). Démonstration : rien n'est envoyé. */
export function Devis() {
  const { agir, aujourdhui } = useDemo();
  const [d, setD] = useState<Demande>(VIDE);
  const [erreurs, setErreurs] = useState<ReturnType<typeof verifierDevis>>({});
  const [envoye, setEnvoye] = useState(false);
  const formulaire = useRef<HTMLFormElement>(null);
  const merci = useRef<HTMLDivElement>(null);
  const maj = <K extends keyof Demande>(k: K, v: Demande[K]) => setD((x) => ({ ...x, [k]: v }));

  const envoyer = (ev: FormEvent) => {
    ev.preventDefault();
    const e = verifierDevis(d);
    setErreurs(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => formulaire.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    const jour = `${aujourdhui.getFullYear()}-${String(aujourdhui.getMonth() + 1).padStart(2, '0')}-${String(aujourdhui.getDate()).padStart(2, '0')}`;
    agir({ type: 'ajouterDevis', devis: { id: `site-${Date.now()}`, date: jour, vehicule: d.vehicule.trim(), besoin: d.besoin.trim(), nom: d.nom.trim(), telephone: d.telephone.trim(), email: d.email.trim(), photos: d.photos, statut: 'nouveau', source: 'site' } });
    setEnvoye(true);
    requestAnimationFrame(() => merci.current?.focus());
  };

  if (envoye) {
    return (
      <div ref={merci} className={styles.merci} role="status" tabIndex={-1}>
        <h3>{devis.merci.titre}</h3>
        <p>{devis.merci.texte}</p>
        <button type="button" className={styles.secondaire} onClick={() => { setD(VIDE); setEnvoye(false); }}>{devis.merci.nouvelle}</button>
      </div>
    );
  }

  return (
    <form ref={formulaire} className={styles.formulaire} onSubmit={envoyer} noValidate aria-label="Demande de devis">
      <Field label="Véhicule" required placeholder="Marque, modèle, année" value={d.vehicule} error={erreurs.vehicule} onChange={(e) => maj('vehicule', e.target.value)} />
      <Field label="Votre besoin" required multiline rows={3} value={d.besoin} error={erreurs.besoin} onChange={(e) => maj('besoin', e.target.value)} />
      <div className={styles.photos}>
        <label htmlFor="devis-photos">Photos <span>(facultatif)</span></label>
        <input id="devis-photos" type="file" accept="image/*" multiple onChange={(e) => maj('photos', e.target.files?.length ?? 0)} />
        {d.photos > 0 && <p>{d.photos} photo{d.photos > 1 ? 's' : ''} choisie{d.photos > 1 ? 's' : ''} (non envoyée{d.photos > 1 ? 's' : ''} : démonstration).</p>}
      </div>
      <div className={styles.grille}>
        <Field label="Nom" required autoComplete="name" value={d.nom} error={erreurs.nom} onChange={(e) => maj('nom', e.target.value)} />
        <Field label="Téléphone" required type="tel" autoComplete="tel" value={d.telephone} error={erreurs.telephone} onChange={(e) => maj('telephone', e.target.value)} />
      </div>
      <Field label="E-mail" type="email" autoComplete="email" hint="Facultatif" value={d.email} error={erreurs.email} onChange={(e) => maj('email', e.target.value)} />
      <label className={styles.case}>
        <input type="checkbox" checked={d.consentement} onChange={(e) => maj('consentement', e.target.checked)} aria-invalid={erreurs.consentement ? true : undefined} />
        <span>J’accepte que mes coordonnées servent uniquement à ce devis.</span>
      </label>
      {erreurs.consentement && <p className={styles.erreur} role="alert">{erreurs.consentement}</p>}
      <button type="submit" className={styles.envoyer}>Demander mon devis</button>
      <p className={styles.avertissement}>{devis.avertissement}</p>
    </form>
  );
}
