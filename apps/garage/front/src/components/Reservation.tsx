import { useMemo, useRef, useState, type FormEvent } from 'react';
import { Calendar, Field, OptionCard, PriceSummary, SlotPicker, StepCard, formatEuros } from '@bsandoz/ui';
import { categories, options, reservation } from '../data/garage';
import { useDemo } from '../etat/Demo';
import { creneauxDuJour, dateLisible, dureeLisible, joursDisponibles, moisDe } from '../data/creneaux';
import styles from './Reservation.module.css';

interface Vehicule { marque: string; modele: string; immatriculation: string; kilometrage: string }
interface Contact { nom: string; telephone: string; email: string; consentement: boolean }
type Erreurs = Partial<Record<string, string>>;

const IMMAT = /^[A-Z]{2}-?\d{3}-?[A-Z]{2}$/i;

/** Contrôle des coordonnées (exporté pour les tests). */
export function verifierContact(c: Contact): Erreurs {
  const e: Erreurs = {};
  if (!c.nom.trim()) e.nom = 'Indiquez votre nom.';
  if (!/^0[1-9]\d{8}$/.test(c.telephone.replace(/[\s.-]/g, ''))) e.telephone = 'Indiquez un numéro à 10 chiffres.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim())) e.email = 'Indiquez une adresse e-mail valide.';
  if (!c.consentement) e.consentement = 'Cochez la case pour confirmer.';
  return e;
}

/**
 * Prise de rendez-vous en quatre étapes repliables (prestations, véhicule, date et heure, coordonnées), avec le
 * récapitulatif et le total à côté. Les créneaux proposés tiennent compte de la durée totale des prestations.
 * Démonstration : rien n'est envoyé, une confirmation s'affiche à la place.
 */
export function Reservation({ choix, setChoix }: { choix: string[]; setChoix: (ids: string[]) => void }) {
  const { etat, agir, aujourdhui, naviguer } = useDemo();
  const prestations = etat.prestations.filter((p) => p.active !== false);
  const [etape, setEtape] = useState(0);
  const [faites, setFaites] = useState<number[]>([]);
  const [opts, setOpts] = useState<string[]>([]);
  const [vehicule, setVehicule] = useState<Vehicule>({ marque: '', modele: '', immatriculation: '', kilometrage: '' });
  const [mois, setMois] = useState(moisDe(new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate() + 1)));
  const [jour, setJour] = useState<string>();
  const [creneau, setCreneau] = useState<string>();
  const [contact, setContact] = useState<Contact>({ nom: '', telephone: '', email: '', consentement: false });
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [confirme, setConfirme] = useState(false);
  const confirmation = useRef<HTMLDivElement>(null);

  const choisies = prestations.filter((p) => choix.includes(p.id));
  const optionsChoisies = options.filter((o) => opts.includes(o.id));
  const duree = choisies.reduce((t, p) => t + p.dureeMin, 0);
  const lignes = [...choisies.map((p) => ({ label: p.nom, amountCents: p.prixCents })), ...optionsChoisies.map((o) => ({ label: o.nom, amountCents: o.prixCents }))];
  const total = lignes.reduce((t, l) => t + l.amountCents, 0);
  const jours = useMemo(() => joursDisponibles(mois, aujourdhui, duree, etat.rendezVous, etat.fermetures), [mois, aujourdhui, duree, etat.rendezVous, etat.fermetures]);
  const creneaux = useMemo(() => (jour ? creneauxDuJour(jour, duree, etat.rendezVous, etat.fermetures) : []), [jour, duree, etat.rendezVous, etat.fermetures]);

  const basculer = (liste: string[], id: string) => (liste.includes(id) ? liste.filter((x) => x !== id) : [...liste, id]);
  const valider = (i: number) => { setErreurs({}); setFaites((f) => [...new Set([...f, i])]); setEtape(i + 1); };
  const statut = (i: number) => (i === etape ? 'active' : faites.includes(i) ? 'done' : 'upcoming');
  const modifier = (i: number) => () => { setErreurs({}); setEtape(i); };

  const suivantPrestations = () => (choisies.length ? valider(0) : setErreurs({ prestations: reservation.aucunePrestation }));
  const suivantVehicule = (e: FormEvent) => {
    e.preventDefault();
    const err: Erreurs = {};
    if (!vehicule.marque.trim()) err.marque = 'Indiquez la marque.';
    if (!vehicule.modele.trim()) err.modele = 'Indiquez le modèle.';
    if (vehicule.immatriculation && !IMMAT.test(vehicule.immatriculation.trim())) err.immatriculation = 'Format attendu : AB-123-CD.';
    if (Object.keys(err).length) return setErreurs(err);
    valider(1);
  };
  const suivantDate = () => (creneau ? valider(2) : setErreurs({ creneau: 'Choisissez un jour puis un horaire.' }));
  const confirmer = (e: FormEvent) => {
    e.preventDefault();
    const err = verifierContact(contact);
    if (Object.keys(err).length) return setErreurs(err);
    agir({
      type: 'ajouterRdv',
      rdv: {
        id: `site-${Date.now()}`, start: creneau!, dureeMin: duree, prestations: choisies.map((p) => p.id), options: opts,
        client: { nom: contact.nom.trim(), telephone: contact.telephone.trim(), email: contact.email.trim() },
        vehicule: { marque: vehicule.marque.trim(), modele: vehicule.modele.trim(), immatriculation: vehicule.immatriculation.trim().toUpperCase() },
        statut: 'prevu', note: '', source: 'site',
      },
    });
    setConfirme(true);
    requestAnimationFrame(() => confirmation.current?.focus());
  };
  const recommencer = () => {
    setChoix([]); setOpts([]); setEtape(0); setFaites([]); setJour(undefined); setCreneau(undefined); setConfirme(false);
    setVehicule({ marque: '', modele: '', immatriculation: '', kilometrage: '' });
    setContact({ nom: '', telephone: '', email: '', consentement: false });
  };

  if (confirme && creneau) {
    return (
      <div ref={confirmation} className={styles.confirmation} role="status" tabIndex={-1}>
        <span className={styles.sceau} aria-hidden="true" />
        <h3>{reservation.confirmation.titre}</h3>
        <p className={styles.quand}>{dateLisible(creneau)}</p>
        <p>{choisies.map((p) => p.nom).join(' · ')} — {vehicule.marque} {vehicule.modele}</p>
        <p className={styles.discret}>{reservation.confirmation.texte}</p>
        <p className={styles.discret}>{reservation.confirmation.voirPro} <a href="/pro" className={styles.lienOr} onClick={(e) => { e.preventDefault(); naviguer('/pro'); }}>{reservation.confirmation.lienPro}</a></p>
        <button type="button" className={styles.boutonClair} onClick={recommencer}>{reservation.confirmation.nouveau}</button>
      </div>
    );
  }

  return (
    <div className={styles.module}>
      <div className={styles.etapes}>
        <StepCard number={1} title={reservation.etapes[0]} status={statut(0)} onEdit={modifier(0)}
          summary={`${choisies.map((p) => p.nom).join(', ')} · ${dureeLisible(duree)}`}>
          {categories.map((c) => (
            <fieldset key={c.id} className={styles.groupe}>
              <legend>{c.libelle}</legend>
              <div className={styles.cartes}>
                {prestations.filter((p) => p.categorie === c.id).map((p) => (
                  <OptionCard key={p.id} title={p.nom} description={`${p.detail} · ${dureeLisible(p.dureeMin)}`}
                    priceLabel={`dès ${formatEuros(p.prixCents)}`} selected={choix.includes(p.id)} onToggle={() => setChoix(basculer(choix, p.id))} />
                ))}
              </div>
            </fieldset>
          ))}
          {erreurs.prestations && <p className={styles.erreur} role="alert">{erreurs.prestations}</p>}
          <div className={styles.actions}>
            <button type="button" className={styles.bouton} onClick={suivantPrestations}>Continuer</button>
            <a href="#devis" className={styles.lien}>{reservation.autreBesoin}</a>
          </div>
        </StepCard>

        <StepCard number={2} title={reservation.etapes[1]} status={statut(1)} onEdit={modifier(1)}
          summary={`${vehicule.marque} ${vehicule.modele}${vehicule.immatriculation ? ` · ${vehicule.immatriculation.toUpperCase()}` : ''}${optionsChoisies.length ? ` · ${optionsChoisies.map((o) => o.nom).join(', ')}` : ''}`}>
          <form onSubmit={suivantVehicule} noValidate>
            <div className={styles.grille}>
              <Field label="Marque" required value={vehicule.marque} error={erreurs.marque} onChange={(e) => setVehicule({ ...vehicule, marque: e.target.value })} />
              <Field label="Modèle" required value={vehicule.modele} error={erreurs.modele} onChange={(e) => setVehicule({ ...vehicule, modele: e.target.value })} />
              <Field label="Immatriculation" hint="Facultatif, ex. AB-123-CD" value={vehicule.immatriculation} error={erreurs.immatriculation}
                onChange={(e) => setVehicule({ ...vehicule, immatriculation: e.target.value })} />
              <Field label="Kilométrage" hint="Facultatif" inputMode="numeric" value={vehicule.kilometrage}
                onChange={(e) => setVehicule({ ...vehicule, kilometrage: e.target.value.replace(/\D/g, '').slice(0, 7) })} />
            </div>
            <div className={styles.cartes}>
              {options.map((o) => (
                <OptionCard key={o.id} title={o.nom} description={o.detail} priceLabel={o.prixCents ? `+ ${formatEuros(o.prixCents)}` : 'Offert'}
                  selected={opts.includes(o.id)} onToggle={() => setOpts(basculer(opts, o.id))} />
              ))}
            </div>
            <div className={styles.actions}><button type="submit" className={styles.bouton}>Continuer</button></div>
          </form>
        </StepCard>

        <StepCard number={3} title={reservation.etapes[2]} status={statut(2)} onEdit={modifier(2)} summary={creneau ? dateLisible(creneau) : ''}>
          <div className={styles.agenda}>
            <Calendar month={mois} availableDays={jours} selected={jour} onSelect={(d) => { setJour(d); setCreneau(undefined); }}
              onMonthChange={setMois} minMonth={moisDe(aujourdhui)} maxMonth={moisDe(new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate() + 60))} />
            <div>
              {jour ? (
                <SlotPicker title={`Créneaux de ${dureeLisible(duree)}`} slots={creneaux} selected={creneau} onSelect={setCreneau} emptyMessage="Plus de créneau libre ce jour-là." />
              ) : (
                <p className={styles.indication}>Choisissez un jour en surbrillance.</p>
              )}
            </div>
          </div>
          {erreurs.creneau && <p className={styles.erreur} role="alert">{erreurs.creneau}</p>}
          <div className={styles.actions}><button type="button" className={styles.bouton} onClick={suivantDate}>Continuer</button></div>
        </StepCard>

        <StepCard number={4} title={reservation.etapes[3]} status={statut(3)}>
          <form onSubmit={confirmer} noValidate>
            <div className={styles.grille}>
              <Field label="Nom et prénom" required autoComplete="name" value={contact.nom} error={erreurs.nom} onChange={(e) => setContact({ ...contact, nom: e.target.value })} />
              <Field label="Téléphone" required type="tel" autoComplete="tel" value={contact.telephone} error={erreurs.telephone} onChange={(e) => setContact({ ...contact, telephone: e.target.value })} />
              <Field label="E-mail" required type="email" autoComplete="email" value={contact.email} error={erreurs.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
            </div>
            <label className={styles.case}>
              <input type="checkbox" checked={contact.consentement} onChange={(e) => setContact({ ...contact, consentement: e.target.checked })}
                aria-invalid={erreurs.consentement ? true : undefined} />
              <span>J’accepte que mes coordonnées servent uniquement à ce rendez-vous.</span>
            </label>
            {erreurs.consentement && <p className={styles.erreur} role="alert">{erreurs.consentement}</p>}
            <div className={styles.actions}><button type="submit" className={styles.bouton}>Confirmer le rendez-vous</button></div>
          </form>
        </StepCard>
      </div>

      <aside className={styles.recap} aria-label="Récapitulatif du rendez-vous">
        <PriceSummary title="Votre rendez-vous" lines={lignes} totalCents={total}
          footnote={<>{duree ? <>Durée estimée : {dureeLisible(duree)}. </> : null}{reservation.noteRecap}</>} />
        {creneau && <p className={styles.recapDate}>{dateLisible(creneau)}</p>}
      </aside>
    </div>
  );
}
