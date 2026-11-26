import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';
import { SeoContext, headToHtml } from './seo/Seo.jsx';
import { getStaticRoutes } from './routes.js';
import { SITE } from './data/site.js';
import './styles/index.css';

/** Rendu HTML d'une URL, utilisé par scripts/prerender.mjs. */
export function render(url) {
  const collector = { head: null };
  const html = renderToString(
    <StrictMode>
      <SeoContext.Provider value={collector}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </SeoContext.Provider>
    </StrictMode>,
  );
  return { html, head: collector.head ? headToHtml(collector.head) : '', noindex: collector.head?.noindex ?? false };
}

export { getStaticRoutes, SITE };
