import { Link } from 'react-router';

/** Fil d'Ariane accessible. Le JSON-LD correspondant est généré par la page via breadcrumbSchema(). */
export default function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Fil d'Ariane">
      <ol>
        {items.map((it, i) =>
          i === items.length - 1 ? (
            <li key={it.to} aria-current="page">
              {it.label}
            </li>
          ) : (
            <li key={it.to}>
              <Link to={it.to}>{it.label}</Link>
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}
