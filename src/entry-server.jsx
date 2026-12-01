import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';
import { MetaContext, metaToHtml } from './seo/Meta.jsx';
import { allRoutes } from './routes.js';
import { COMPANY } from './data/company.js';
import './styles/main.css';

export function render(url) {
  const sink = { meta: null };
  const html = renderToString(
    <StrictMode>
      <MetaContext.Provider value={sink}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </MetaContext.Provider>
    </StrictMode>,
  );
  return { html, head: sink.meta ? metaToHtml(sink.meta) : '', noindex: sink.meta?.noindex ?? false };
}

export { allRoutes, COMPANY };
