import '@fontsource/inter';
import '@motif-ui/react/themes/default-theme.css';
import { MotifProvider } from '@motif-ui/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { team } from '../../../shared/team';
import { TeamDirectory } from './TeamDirectory';
import './app.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotifProvider>
      <TeamDirectory members={team} />
    </MotifProvider>
  </StrictMode>,
);
