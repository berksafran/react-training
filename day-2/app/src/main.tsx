import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { DensityProvider } from './density';
import { RenderFlashToggle } from './render-flash';
import './app.css';

// The whole app lives in one <div id="root">. From here on React owns that part of the DOM.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DensityProvider>
      <App />
      <RenderFlashToggle />
    </DensityProvider>
  </StrictMode>,
);
