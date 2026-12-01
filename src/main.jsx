import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { startAnalytics } from './lib/analytics.js';
import './styles/main.css';

startAnalytics();

const root = document.getElementById('root');
const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
// HTML pré-rendu pour CETTE URL → hydratation. Sinon (serveur de dev, ou hébergeur qui renvoie
// le HTML d'une autre page pour une URL inconnue) → rendu neuf, sans erreur d'hydratation.
const route = root.dataset.route;
const matches = route === '*' || route === window.location.pathname;
if (root.firstElementChild && matches) {
  hydrateRoot(root, tree);
} else {
  root.textContent = '';
  createRoot(root).render(tree);
}
