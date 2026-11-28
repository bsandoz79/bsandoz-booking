import { Dialog, formatEuros } from '@bsandoz/ui';
import { options } from '../data/garage';
import { dureeLisible } from '../data/creneaux';
import { useDemo } from '../etat/Demo';
import { heureDe, jourCourt, libelleStatut, montantRdv } from './outils';
import styles from './Pro.module.css';

/** Fiche d'un rendez-vous : client, véhicule, travaux, note, et changement de statut (arrivé, terminé, annulé). */
export function FicheRdv({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { etat, agir } = useDemo();
  const rdv = etat.rendezVous.find((r) => r.id === id);
  if (!rdv) return null;
  const statut = (s: typeof rdv.statut) => agir({ type: 'statutRdv', id: rdv.id, statut: s });

  return (
    <Dialog
      open={id !== null}
      onClose={onClose}
      title={`${rdv.client.nom} · ${rdv.vehicule.marque} ${rdv.vehicule.modele}`}
      description={`${jourCourt(rdv.start)} à ${heureDe(rdv.start)} · ${dureeLisible(rdv.dureeMin)} · ${libelleStatut[rdv.statut]}`}
      actions={
        <div className={styles.actionsFiche}>
          {rdv.statut === 'prevu' && <button type="button" className={styles.boutonPrincipal} onClick={() => statut('arrive')}>Véhicule arrivé</button>}
          {rdv.statut === 'arrive' && <button type="button" className={styles.boutonPrincipal} onClick={() => statut('termine')}>Travaux terminés</button>}
          {(rdv.statut === 'termine' || rdv.statut === 'annule') && <button type="button" className={styles.bouton} onClick={() => statut('prevu')}>Remettre à « prévu »</button>}
          {rdv.statut !== 'annule' && rdv.statut !== 'termine' && <button type="button" className={styles.boutonDanger} onClick={() => statut('annule')}>Annuler le rendez-vous</button>}
        </div>
      }
    >
      <dl className={styles.fiche}>
        <div><dt>Téléphone</dt><dd><a href={`tel:${rdv.client.telephone.replace(/\s/g, '')}`}>{rdv.client.telephone}</a></dd></div>
        <div><dt>E-mail</dt><dd>{rdv.client.email}</dd></div>
        <div><dt>Immatriculation</dt><dd>{rdv.vehicule.immatriculation || '—'}</dd></div>
        <div>
          <dt>Travaux</dt>
          <dd>
            <ul>
              {rdv.prestations.map((pid) => {
                const p = etat.prestations.find((x) => x.id === pid);
                return <li key={pid}>{p?.nom ?? pid} <span>{p ? formatEuros(p.prixCents) : ''}</span></li>;
              })}
              {rdv.options.map((oid) => {
                const o = options.find((x) => x.id === oid);
                return <li key={oid}>{o?.nom} <span>{o?.prixCents ? formatEuros(o.prixCents) : 'offert'}</span></li>;
              })}
            </ul>
          </dd>
        </div>
        <div><dt>Total</dt><dd><strong>{formatEuros(montantRdv(rdv, etat.prestations))}</strong></dd></div>
        {rdv.source === 'site' && <div><dt>Origine</dt><dd>Réservé sur le site pendant cette visite</dd></div>}
      </dl>
      <label className={styles.champNote}>
        <span>Note interne</span>
        <textarea key={rdv.id} rows={2} defaultValue={rdv.note} onBlur={(e) => agir({ type: 'noteRdv', id: rdv.id, note: e.target.value })}
          placeholder="Ex. pneus d’hiver dans le coffre" />
      </label>
    </Dialog>
  );
}
