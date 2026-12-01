import { cloneElement, useId } from 'react';

/** Enveloppe de champ : libellé, aide, message d'erreur, attributs ARIA. */
export default function Field({ label, optional, hint, error, children }) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  const control = cloneElement(children, {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': [hintId, errId].filter(Boolean).join(' ') || undefined,
  });
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label className="field__label" htmlFor={id}>
        {label} {optional && <span className="opt">(facultatif)</span>}
      </label>
      {control}
      {hint && <span className="field__hint" id={hintId}>{hint}</span>}
      {error && <span className="field__error" id={errId}>{error}</span>}
    </div>
  );
}
