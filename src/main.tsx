import '@fontsource-variable/rubik';
import '@fontsource-variable/frank-ruhl-libre';
import 'leaflet/dist/leaflet.css';
import './styles/guide.css';
import './styles/itinerary.css';
import './styles/maps.css';
import './styles/library.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { App } from './App';

// Reloads the page once a newer version has been downloaded, instead of showing the saved one until the next visit.
registerSW({ immediate: true });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
