import { App } from './App';
import { confidentialite, mentionsLegales } from './data/legal';
import { useDemo } from './etat/Demo';
import { PageLegale } from './pages/PageLegale';
import { EspacePro } from './pro/EspacePro';

/** Choix de la page selon l'adresse, sans rechargement (voir `naviguer`). */
export function Site() {
  const { chemin } = useDemo();
  if (chemin === '/mentions-legales') return <PageLegale page={mentionsLegales} avecCredits />;
  if (chemin === '/confidentialite') return <PageLegale page={confidentialite} />;
  if (chemin === '/pro') return <EspacePro />;
  return <App />;
}
