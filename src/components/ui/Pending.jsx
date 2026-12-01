import Icon from './Icon.jsx';
import { PENDING } from '../../data/site.js';

/** Repère visuel d'une information commerciale non encore fournie. */
export function Pending({ children = PENDING, title = 'Information non encore confirmée par Voltéo' }) {
  return (
    <span className="pending" title={title}>
      {children}
    </span>
  );
}

/** Affiche la valeur si elle existe, sinon le repère « À compléter ». */
export function Value({ value, children }) {
  if (value === null || value === undefined || value === '') return <Pending>{children}</Pending>;
  return <>{value}</>;
}

export function Notice({ children, variant = 'pending' }) {
  return (
    <div className={`notice${variant === 'info' ? ' notice--info' : ''}`} role="note">
      <Icon name={variant === 'info' ? 'info' : 'alert'} size={18} />
      <div>{children}</div>
    </div>
  );
}
