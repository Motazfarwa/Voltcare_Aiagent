import Icon from './Icon.jsx';
import { Pending } from './Pending.jsx';

/**
 * Accordéon natif <details> : fonctionne sans JavaScript, contenu présent dans le HTML
 * (donc indexable).
 */
export default function FaqList({ items, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <div className="faq-list">
      {items.map((f) => (
        <details className="faq-item" key={f.id}>
          <summary>
            <H style={{ margin: 0, font: 'inherit', color: 'inherit', letterSpacing: 'inherit' }}>{f.q}</H>
            <Icon name="chevronDown" className="chev" />
          </summary>
          <div className="faq-item__answer">
            <p>{f.a}</p>
            {f.pending && <Pending>Information à confirmer</Pending>}
          </div>
        </details>
      ))}
    </div>
  );
}
