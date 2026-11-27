import { Tbd } from './Tbd.jsx';

/** Questions / réponses en <details> natifs : contenu présent dans le HTML, ouvrable sans JavaScript. */
export default function QA({ items, level = 3 }) {
  const H = `h${level}`;
  return (
    <div className="qa">
      {items.map((f) => (
        <details key={f.id}>
          <summary>
            <H>{f.q}</H>
            <span className="qa__sign" aria-hidden="true" />
          </summary>
          <div className="qa__a">
            <p>{f.a}</p>
            {f.tbd && <Tbd>Réponse définitive à renseigner</Tbd>}
          </div>
        </details>
      ))}
    </div>
  );
}
