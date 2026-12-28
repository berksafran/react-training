import '@fontsource-variable/literata';
import '@fontsource-variable/ibm-plex-sans';
import '@fontsource-variable/jetbrains-mono';
import './styles/deck.css';
import './styles/day-3.css';
import './styles/day-4.css';
import './styles/day-5.css';
import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

const root = document.getElementById('root');
if (!root) throw new Error('#root element is missing from index.html');

createRoot(root).render(
  <StrictMode>
    <Suspense fallback={<p className="loading">Sunum yükleniyor…</p>}>
      <App />
    </Suspense>
  </StrictMode>,
);
