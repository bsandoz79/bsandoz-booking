import { useMemo, useState } from 'react';
import {
  Calendar, ChoiceChips, DataTable, Dialog, Field, PlanningView, Toggle, formatEuros, type PlanningEvent, type PlanningMode,
} from '@bsandoz/ui';
import { categories } from '../data/garage';
import { dureeLisible, moisDe } from '../data/creneaux';
import type { RendezVous } from '../data/demo';
import { useDemo } from '../etat/Demo';
import { fin, heureDe, isoJour, jourCourt, libelleDevis, libelleStatut, lundi, montantRdv, nomsPrestations } from './outils';
import styles from './Pro.module.css';

const COULEURS: Record<string, string> = { entretien: '#8a6a2c', diagnostic: '#3d5a73', controle: '#4f6b4a' };

function Statut({ statut }: { statut: RendezVous['statut'] }) {
  return <span className={`${styles.pastille} ${styles[`statut_${statut}`]}`}>{libelleStatut[statut]}</span>;
}

/** Tableau de bord : chiffres de la semaine et rendez-vous du jour, avec l'action suivante en un clic. */
export function TableauDeBord({ ouvrir }: { ouvrir: (id: string) => void }) {
  const { etat, agir, aujourdhui } = useDemo();
  const jour = isoJour(aujourdhui);
  const l = lundi(aujourdhui);
  const debutSemaine = isoJour(l);
  const finSemaine = isoJour(new Date(l.getFullYear(), l.getMonth(), l.getDate() + 6));
  const actifs = etat.rendezVous.filter((r) => r.statut !== 'annule');
  const duJour = etat.rendezVous.filter((r) => r.start.startsWith(jour));
  const semaine = actifs.filter((r) => r.start.slice(0, 10) >= debutSemaine && r.start.slice(0, 10) <= finSemaine);
  const chiffre = semaine.reduce((t, r) => t + montantRdv(r, etat.prestations), 0);
  const nouveaux = etat.rendezVous.filter((r) => r.source === 'site');
  const aChiffrer = etat.devis.filter((d) => d.statut === 'nouveau').length;

  return (
    <div className={styles.ecran}>
      <ul className={styles.chiffres}>
        <li><span className={styles.chiffre}>{duJour.filter((r) => r.statut !== 'annule').length}</span>rendez-vous aujourd’hui</li>
        <li><span className={styles.chiffre}>{semaine.length}</span>cette semaine</li>
        <li><span className={styles.chiffre}>{formatEuros(chiffre).replace(',00', '')}</span>prévu cette semaine</li>
        <li><span className={styles.chiffre}>{aChiffrer}</span>devis à chiffrer</li>
      </ul>

      {nouveaux.length > 0 && (
        <section className={styles.carte} aria-labelledby="titre-nouveaux">
          <h2 id="titre-nouveaux">Réservés sur le site pendant votre visite</h2>
          <ul className={styles.lignes}>
            {nouveaux.map((r) => (
              <li key={r.id}>
                <button type="button" className={styles.ligne} onClick={() => ouvrir(r.id)}>
                  <span className={styles.heure}>{jourCourt(r.start)} · {heureDe(r.start)}</span>
                  <span><strong>{r.client.nom}</strong> · {r.vehicule.marque} {r.vehicule.modele}</span>
                  <span className={styles.discret}>{nomsPrestations(r, etat.prestations)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={styles.carte} aria-labelledby="titre-jour">
        <h2 id="titre-jour">Aujourd’hui · {jourCourt(jour)}</h2>
        {duJour.length === 0 ? <p className={styles.discret}>Aucun rendez-vous aujourd’hui.</p> : (
          <ul className={styles.lignes}>
            {duJour.map((r) => (
              <li key={r.id} className={styles.ligneJour}>
                <button type="button" className={styles.ligne} onClick={() => ouvrir(r.id)}>
                  <span className={styles.heure}>{heureDe(r.start)}</span>
                  <span><strong>{r.client.nom}</strong> · {r.vehicule.marque} {r.vehicule.modele}</span>
                  <span className={styles.discret}>{nomsPrestations(r, etat.prestations)} · {dureeLisible(r.dureeMin)}</span>
                </button>
                <Statut statut={r.statut} />
                {r.statut === 'prevu' && <button type="button" className={styles.boutonPetit} onClick={() => agir({ type: 'statutRdv', id: r.id, statut: 'arrive' })}>Arrivé</button>}
                {r.statut === 'arrive' && <button type="button" className={styles.boutonPetit} onClick={() => agir({ type: 'statutRdv', id: r.id, statut: 'termine' })}>Terminé</button>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

const LIBELLES_PLANNING = {
  day: 'Jour', week: 'Semaine', month: 'Mois', previous: 'Précédent', next: 'Suivant', today: 'Aujourd’hui',
  empty: 'Aucun rendez-vous.', more: (n: number) => `+ ${n}`, dayWithCount: (j: string, n: number) => `${j}, ${n} rendez-vous`,
};

/** Planning jour / semaine / mois : un rendez-vous par case (couleur selon le type), jours fermés hachurés. */
export function Planning({ ouvrir }: { ouvrir: (id: string) => void }) {
  const { etat, aujourdhui } = useDemo();
  const [mode, setMode] = useState<PlanningMode>('week');
  const [date, setDate] = useState(isoJour(aujourdhui));
  const evenements: PlanningEvent[] = useMemo(() => [
    ...etat.rendezVous.filter((r) => r.statut !== 'annule').map((r) => {
      const p = etat.prestations.find((x) => x.id === r.prestations[0]);
      return {
        id: r.id, start: r.start, end: fin(r), title: `${r.vehicule.marque} ${r.vehicule.modele}`,
        subtitle: `${r.client.nom} · ${nomsPrestations(r, etat.prestations)}`,
        color: COULEURS[p?.categorie ?? 'entretien'], tone: r.statut === 'termine' ? 'muted' as const : 'default' as const,
      };
    }),
    ...etat.fermetures.map((d) => ({ id: `ferme-${d}`, start: `${d}T08:00`, end: `${d}T18:00`, title: 'Fermé', tone: 'blocked' as const })),
  ], [etat]);
  const maintenant = `${String(aujourdhui.getHours()).padStart(2, '0')}:${String(aujourdhui.getMinutes()).padStart(2, '0')}`;
  return (
    <div className={styles.ecran}>
      <ul className={styles.legende} aria-label="Légende">
        {categories.map((c) => <li key={c.id}><span style={{ background: COULEURS[c.id] }} aria-hidden="true" />{c.libelle}</li>)}
      </ul>
      <div className={styles.carte}>
        <PlanningView mode={mode} date={date} today={isoJour(aujourdhui)} events={evenements} labels={LIBELLES_PLANNING}
          onModeChange={setMode} onDateChange={setDate} onEventClick={(e) => !e.id.startsWith('ferme-') && ouvrir(e.id)}
          hourStart={8} hourEnd={18} now={maintenant} />
      </div>
    </div>
  );
}

/** Liste des rendez-vous triable, filtrée par statut. */
export function ListeRdv({ ouvrir }: { ouvrir: (id: string) => void }) {
  const { etat, aujourdhui } = useDemo();
  const [filtre, setFiltre] = useState('avenir');
  const jour = isoJour(aujourdhui);
  const lignes = etat.rendezVous.filter((r) =>
    filtre === 'avenir' ? r.start.slice(0, 10) >= jour && r.statut !== 'annule'
      : filtre === 'passes' ? r.start.slice(0, 10) < jour
        : r.statut === 'annule');
  return (
    <div className={styles.ecran}>
      <ChoiceChips label="Rendez-vous à afficher" value={filtre} onChange={setFiltre}
        choices={[{ value: 'avenir', label: 'À venir' }, { value: 'passes', label: 'Passés' }, { value: 'annules', label: 'Annulés' }]} />
      <div className={styles.carte}>
        <DataTable caption="Rendez-vous" hideCaption rows={lignes} rowKey={(r) => r.id} emptyLabel="Aucun rendez-vous."
          onRowClick={(r) => ouvrir(r.id)} rowActionLabel={(r) => `Ouvrir le rendez-vous de ${r.client.nom}`}
          columns={[
            { key: 'date', header: 'Date', render: (r) => `${jourCourt(r.start)} · ${heureDe(r.start)}`, sortValue: (r) => r.start },
            { key: 'client', header: 'Client', render: (r) => r.client.nom, sortValue: (r) => r.client.nom },
            { key: 'vehicule', header: 'Véhicule', render: (r) => `${r.vehicule.marque} ${r.vehicule.modele}` },
            { key: 'travaux', header: 'Travaux', render: (r) => nomsPrestations(r, etat.prestations) },
            { key: 'montant', header: 'Montant', align: 'end', render: (r) => formatEuros(montantRdv(r, etat.prestations)), sortValue: (r) => montantRdv(r, etat.prestations) },
            { key: 'statut', header: 'Statut', render: (r) => <Statut statut={r.statut} /> },
          ]} />
      </div>
    </div>
  );
}

/** Demandes de devis : chiffrer (montant et message) ou refuser. */
export function DevisPro() {
  const { etat, agir } = useDemo();
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [montant, setMontant] = useState('');
  const [message, setMessage] = useState('');
  const [erreur, setErreur] = useState('');
  const demande = etat.devis.find((d) => d.id === ouvert);
  const chiffrer = () => {
    const euros = Number(montant.replace(',', '.'));
    if (!euros || euros <= 0) return setErreur('Indiquez un montant.');
    agir({ type: 'repondreDevis', id: demande!.id, statut: 'chiffre', montantCents: Math.round(euros * 100), reponse: message.trim() });
    setOuvert(null);
  };
  return (
    <div className={styles.ecran}>
      <ul className={styles.devis}>
        {etat.devis.map((d) => (
          <li key={d.id} className={styles.carte}>
            <p className={styles.enteteDevis}><span className={`${styles.pastille} ${styles[`devis_${d.statut}`]}`}>{libelleDevis[d.statut]}</span> {jourCourt(d.date)}{d.source === 'site' ? ' · envoyé pendant votre visite' : ''}</p>
            <h3>{d.vehicule}</h3>
            <p>{d.besoin}</p>
            <p className={styles.discret}>{d.nom} · {d.telephone}{d.photos ? ` · ${d.photos} photo${d.photos > 1 ? 's' : ''}` : ''}</p>
            {d.statut === 'chiffre' && <p className={styles.reponse}><strong>{formatEuros(d.montantCents ?? 0)}</strong>{d.reponse ? ` · ${d.reponse}` : ''}</p>}
            {d.statut === 'nouveau' && (
              <div className={styles.actionsFiche}>
                <button type="button" className={styles.boutonPrincipal} onClick={() => { setOuvert(d.id); setMontant(''); setMessage(''); setErreur(''); }}>Chiffrer</button>
                <button type="button" className={styles.bouton} onClick={() => agir({ type: 'repondreDevis', id: d.id, statut: 'refuse' })}>Refuser</button>
              </div>
            )}
          </li>
        ))}
      </ul>
      <Dialog open={!!demande} onClose={() => setOuvert(null)} title={`Chiffrer : ${demande?.vehicule ?? ''}`} description={demande?.besoin}
        actions={<button type="button" className={styles.boutonPrincipal} onClick={chiffrer}>Envoyer le devis (démonstration)</button>}>
        <Field label="Montant TTC (€)" inputMode="decimal" value={montant} error={erreur} onChange={(e) => setMontant(e.target.value)} />
        <Field label="Message au client" multiline rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
      </Dialog>
    </div>
  );
}

const DUREES = [30, 45, 60, 75, 90, 105, 120, 150, 180, 240];

/** Prestations : tarif, durée et visibilité sur le site, appliqués tout de suite au site public. */
export function PrestationsPro() {
  const { etat, agir } = useDemo();
  return (
    <div className={styles.ecran}>
      <p className={styles.info}>Les changements s’appliquent tout de suite au site : prix affichés, durées et créneaux proposés.</p>
      <ul className={styles.prestations}>
        {etat.prestations.map((p) => (
          <li key={p.id} className={styles.carte}>
            <div className={styles.prestationNom}>
              <h3>{p.nom}</h3>
              <p className={styles.discret}>{categories.find((c) => c.id === p.categorie)?.libelle}</p>
            </div>
            <label className={styles.champCourt}>
              <span>Prix de départ (€)</span>
              <input inputMode="decimal" defaultValue={(p.prixCents / 100).toString().replace('.', ',')} key={p.prixCents}
                onBlur={(e) => { const v = Number(e.target.value.replace(',', '.')); if (v >= 0) agir({ type: 'majPrestation', id: p.id, modif: { prixCents: Math.round(v * 100) } }); }} />
            </label>
            <label className={styles.champCourt}>
              <span>Durée</span>
              <select value={p.dureeMin} onChange={(e) => agir({ type: 'majPrestation', id: p.id, modif: { dureeMin: Number(e.target.value) } })}>
                {DUREES.map((d) => <option key={d} value={d}>{dureeLisible(d)}</option>)}
              </select>
            </label>
            <Toggle label="Sur le site" checked={p.active !== false} onChange={(v) => agir({ type: 'majPrestation', id: p.id, modif: { active: v } })} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Fermetures exceptionnelles : un jour touché dans le calendrier est fermé (plus de créneaux sur le site). */
export function Fermetures() {
  const { etat, agir, aujourdhui } = useDemo();
  const [mois, setMois] = useState(moisDe(aujourdhui));
  const jours = useMemo(() => {
    const [a, m] = mois.split('-').map(Number);
    const liste: string[] = [];
    for (let d = new Date(a, m - 1, 1); d.getMonth() === m - 1; d.setDate(d.getDate() + 1)) {
      if (d.getDay() !== 0 && d >= new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate())) liste.push(isoJour(d));
    }
    return liste;
  }, [mois, aujourdhui]);
  const touches = (d: string) => etat.rendezVous.filter((r) => r.start.startsWith(d) && r.statut !== 'annule').length;
  return (
    <div className={`${styles.ecran} ${styles.fermetures}`}>
      <div className={styles.carte}>
        <p className={styles.info}>Touchez un jour pour le fermer ou le rouvrir. Le site ne propose plus de créneau ce jour-là.</p>
        <Calendar month={mois} availableDays={jours} onSelect={(d) => agir({ type: 'basculerFermeture', date: d })} onMonthChange={setMois}
          minMonth={moisDe(aujourdhui)} maxMonth={moisDe(new Date(aujourdhui.getFullYear(), aujourdhui.getMonth() + 3, 1))} />
      </div>
      <section className={styles.carte} aria-labelledby="titre-fermes">
        <h2 id="titre-fermes">Jours fermés</h2>
        {etat.fermetures.length === 0 ? <p className={styles.discret}>Aucune fermeture prévue.</p> : (
          <ul className={styles.lignes}>
            {etat.fermetures.map((d) => (
              <li key={d} className={styles.ligneJour}>
                <span><strong>{jourCourt(d)}</strong>{touches(d) ? <span className={styles.alerte}> · {touches(d)} rendez-vous à prévenir</span> : null}</span>
                <button type="button" className={styles.boutonPetit} onClick={() => agir({ type: 'basculerFermeture', date: d })}>Rouvrir</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
