import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/bodoni-moda';
import '@fontsource-variable/manrope';
import '../../../../packages/ui/src/styles/tokens.css';
import './index.css';
import { DemoProvider } from './etat/Demo';
import { Site } from './Site';

/** Toutes les pages sont servies par index.html (voir public/.htaccess) ; l'état de la démonstration vit en mémoire. */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DemoProvider>
      <Site />
    </DemoProvider>
  </StrictMode>,
);
