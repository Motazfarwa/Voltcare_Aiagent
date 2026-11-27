import Glyph from './Glyph.jsx';
import { TBD } from '../../data/company.js';

/** Marqueur d'une information que HYBRVOLT n'a pas encore fournie. */
export function Tbd({ children = TBD }) {
  return <span className="tbd" title="Information à fournir par HYBRVOLT">{children}</span>;
}

/** Affiche la valeur si elle existe, sinon le marqueur. */
export function Val({ v, children }) {
  return v === null || v === undefined || v === '' ? <Tbd>{children}</Tbd> : <>{v}</>;
}

export function Callout({ tone = 'neutral', icon = 'alert', children }) {
  return (
    <div className={`callout${tone === 'signal' ? ' callout--signal' : tone === 'tbd' ? ' callout--tbd' : ''}`} role="note">
      <Glyph name={icon} size={18} />
      <div>{children}</div>
    </div>
  );
}
