import { Link } from 'react-router';
import Field from './Field.jsx';
import FormSuccess from './FormSuccess.jsx';
import useForm from './useForm.js';
import { rules } from './validation.js';

const SUBJECTS = ['Question sur une batterie', 'Compatibilité', 'Commande', 'Partenariat garage', 'Autre'];

const INITIAL = { name: '', email: '', phone: '', subject: SUBJECTS[0], vehicle: '', message: '', consent: false };

const SCHEMA = {
  name: [rules.required('Indiquez votre nom.'), rules.minLength(2, 'Nom trop court.')],
  email: [rules.required('Indiquez votre e-mail.'), rules.email()],
  phone: [rules.phoneFr()],
  message: [rules.required('Écrivez votre message.'), rules.minLength(10, 'Message trop court (10 caractères minimum).')],
  consent: [rules.checked('Votre accord est nécessaire pour traiter le message.')],
};

export default function ContactForm() {
  const f = useForm({ initial: INITIAL, schema: SCHEMA, type: 'contact' });
  const { values, errors, bind } = f;

  if (f.status === 'done') {
    return <FormSuccess result={f.result} title="Votre message est prêt" summary={`Merci ${values.name.split(' ')[0]}.`} onReset={f.reset} />;
  }

  return (
    <form className="form" noValidate onSubmit={f.onSubmit} ref={f.formRef} aria-label="Formulaire de contact">
      <div className="form__row">
        <Field label="Nom et prénom" error={errors.name}>
          <input className="input" autoComplete="name" {...bind('name')} />
        </Field>
        <Field label="E-mail" error={errors.email}>
          <input className="input" type="email" autoComplete="email" {...bind('email')} />
        </Field>
      </div>
      <div className="form__row">
        <Field label="Téléphone" optional error={errors.phone}>
          <input className="input" type="tel" autoComplete="tel" inputMode="tel" {...bind('phone')} />
        </Field>
        <Field label="Sujet">
          <select className="select" {...bind('subject')}>
            {SUBJECTS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Véhicule concerné" optional hint="Marque, modèle et année.">
        <input className="input" {...bind('vehicle')} />
      </Field>
      <Field label="Message" error={errors.message}>
        <textarea className="textarea" {...bind('message')} />
      </Field>
      <div className={`field${errors.consent ? ' has-error' : ''}`}>
        <label className="checkbox">
          <input type="checkbox" checked={values.consent} {...bind('consent')} value={undefined} aria-invalid={errors.consent ? true : undefined} />
          <span>
            J’accepte que mes données soient utilisées pour répondre à mon message, conformément à la{' '}
            <Link to="/politique-de-confidentialite/">politique de confidentialité</Link>.
          </span>
        </label>
        {errors.consent && <span className="field__error">{errors.consent}</span>}
      </div>
      <button className="btn btn--primary" type="submit" disabled={f.status === 'sending'}>
        {f.status === 'sending' ? 'Vérification…' : 'Envoyer le message'}
      </button>
    </form>
  );
}
