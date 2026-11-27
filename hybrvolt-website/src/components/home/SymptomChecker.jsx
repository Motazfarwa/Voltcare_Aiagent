import { useState } from 'react';
import { Link } from 'react-router';
import { SYMPTOMS, assess } from '../../data/symptoms.js';
import { quoteHref } from '../../lib/finder.js';
import { pushEvent } from '../../lib/leads.js';

/**
 * Auto-évaluation : le visiteur coche ses symptômes et reçoit une orientation.
 * Ce n'est pas un diagnostic, et la page le dit.
 */
export default function SymptomChecker({ headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  const [picked, setPicked] = useState([]);
  const result = assess(picked);

  const toggle = (id) => {
    const next = picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id];
    setPicked(next);
    pushEvent('symptom_check', { count: next.length });
  };

  return (
    <div className="checker">
      <fieldset style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
        <legend className="kicker">Cochez ce que vous constatez</legend>
        <ul className="symptoms">
          {SYMPTOMS.map((s) => (
            <li className="symptom" key={s.id}>
              <input type="checkbox" id={`sym-${s.id}`} checked={picked.includes(s.id)} onChange={() => toggle(s.id)} />
              <span><label htmlFor={`sym-${s.id}`} style={{ cursor: 'pointer' }}>{s.label}</label></span>
            </li>
          ))}
        </ul>
      </fieldset>

      <div className="verdict" data-level={result?.level || 'none'} aria-live="polite">
        <div className="verdict__meter" aria-hidden="true"><i /><i /><i /></div>
        {result ? (
          <>
            <H>{result.title}</H>
            <p>{result.text}</p>
            <Link className="btn btn--signal" to={quoteHref({ besoin: result.need, symptomes: picked.join(',') })}>
              {result.cta}
            </Link>
          </>
        ) : (
          <>
            <H>Votre orientation s’affiche ici</H>
            <p>Sélectionnez un ou plusieurs symptômes. Nous vous indiquons s’il est temps de faire contrôler la batterie.</p>
          </>
        )}
        <small>Orientation indicative : seul un diagnostic sur le véhicule permet de conclure.</small>
      </div>
    </div>
  );
}
