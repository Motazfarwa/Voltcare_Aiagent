import { Link } from 'react-router';

/** Fil d'Ariane. items : [[libellé, chemin], …] (le JSON-LD est produit par ldTrail). */
export default function Trail({ items }) {
  return (
    <nav className="trail" aria-label="Fil d'Ariane">
      <ol>
        {items.map(([label, to], i) => (
          <li key={to} aria-current={i === items.length - 1 ? 'page' : undefined}>
            {i === items.length - 1 ? label : <Link to={to}>{label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
