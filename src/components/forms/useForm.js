import { useRef, useState } from 'react';
import { validate } from './validation.js';
import { submitLead } from '../../lib/leads.js';

/** Logique commune : saisie, validation au blur puis à l'envoi, état d'envoi. */
export default function useForm({ initial, schema, type }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done
  const [result, setResult] = useState(null);
  const formRef = useRef(null);

  /** Met à jour un ou plusieurs champs d'un coup (ex. changer de marque réinitialise le modèle). */
  const setFields = (patch) => {
    const next = { ...values, ...patch };
    setValues(next);
    const recheck = Object.keys(patch).filter((k) => touched[k]);
    if (recheck.length) {
      const sub = Object.fromEntries(recheck.map((k) => [k, schema[k] || []]));
      const found = validate(next, sub);
      setErrors((e) => ({ ...e, ...Object.fromEntries(recheck.map((k) => [k, found[k]])) }));
    }
  };
  const setField = (name, value) => setFields({ [name]: value });

  const bind = (name) => ({
    name,
    value: values[name] ?? '',
    onChange: (e) => setField(name, e.target.type === 'checkbox' ? e.target.checked : e.target.value),
    onBlur: () => {
      setTouched((t) => ({ ...t, [name]: true }));
      setErrors((e) => ({ ...e, [name]: validate(values, { [name]: schema[name] || [] })[name] }));
    },
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values, schema);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(schema).map((k) => [k, true])));
    if (Object.keys(errs).length) {
      // Attendre le rendu des erreurs avant de placer le focus sur le premier champ invalide.
      setTimeout(() => formRef.current?.querySelector('[aria-invalid="true"]')?.focus(), 0);
      return;
    }
    setStatus('sending');
    const res = await submitLead(type, values);
    setResult(res);
    setStatus('done');
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    setTouched({});
    setStatus('idle');
    setResult(null);
  };

  return { values, setValues, errors, status, result, bind, setField, setFields, onSubmit, reset, formRef };
}
