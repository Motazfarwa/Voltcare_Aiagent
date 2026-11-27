import { cloneElement, useId } from 'react';

/** Champ de formulaire : libellé, aide, erreur et attributs d'accessibilité. */
export default function Fld({ label, optional, hint, error, children }) {
  const id = useId();
  const hintId = hint ? `${id}-h` : undefined;
  const errId = error ? `${id}-e` : undefined;
  return (
    <div className={`fld${error ? ' bad' : ''}`}>
      <label className="fld__label" htmlFor={id}>
        {label} {optional && <small>(facultatif)</small>}
      </label>
      {cloneElement(children, {
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': [hintId, errId].filter(Boolean).join(' ') || undefined,
      })}
      {hint && <span className="fld__hint" id={hintId}>{hint}</span>}
      {error && <span className="fld__err" id={errId}>{error}</span>}
    </div>
  );
}
