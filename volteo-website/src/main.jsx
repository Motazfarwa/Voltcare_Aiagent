import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { initAnalytics } from './lib/analytics.js';
import './styles/index.css';

initAnalytics();

const container = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Page pré-rendue (production) : on « hydrate » le HTML existant.
// Serveur de développement : la racine est vide, on rend normalement.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
