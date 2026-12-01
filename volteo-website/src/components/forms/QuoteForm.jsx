import { useEffect } from 'react';
import { Link } from 'react-router';
import Field from './Field.jsx';
import FormSuccess from './FormSuccess.jsx';
import useForm from './useForm.js';
import { rules } from './validation.js';
import { BRANDS, getBrand } from '../../data/brands.js';
import { VEHICLES, vehiclesByBrand, formatYears } from '../../data/vehicles.js';
import { productBySlug } from '../../data/products.js';

const REQUESTS = [
  { value: 'achat', label: 'Batterie haute tension' },
  { value: 'diagnostic', label: 'Diagnostic' },
  { value: 'information', label: 'Demande d’information' },
];

const OTHER = '__autre';

const INITIAL = {
  request: 'achat',
  brand: '',
  vehicle: '',
  modelOther: '',
  year: '',
  plate: '',
  vin: '',
  product: '',
  name: '',
  phone: '',
  email: '',
  postcode: '',
  message: '',
  consent: false,
};

const SCHEMA = {
  brand: [rules.required('Choisissez la marque du véhicule.')],
  vehicle: [rules.required('Choisissez le modèle.')],
  modelOther: [(v, all) => (all.vehicle === OTHER && !String(v).trim() ? 'Précisez le modèle.' : null)],
  year: [rules.required('Indiquez l’année du véhicule.'), rules.year()],
  plate: [rules.plateFr()],
  vin: [rules.vin()],
  name: [rules.required('Indiquez votre nom.'), rules.minLength(2, 'Nom trop court.')],
  phone: [rules.required('Un numéro permet de vous rappeler rapidement.'), rules.phoneFr()],
  email: [rules.required('Indiquez votre e-mail.'), rules.email()],
  postcode: [rules.postcode()],
  consent: [rules.checked('Votre accord est nécessaire pour traiter la demande.')],
};

/**
 * Formulaire de devis. `prefill` provient de l'URL (?marque=&vehicule=&annee=&produit=)
 * et n'est appliqué qu'après le montage, pour rester identique au HTML pré-rendu.
 */
export default function QuoteForm({ prefill }) {
  const f = useForm({ initial: INITIAL, schema: SCHEMA, type: 'quote' });
  const { values, errors, bind, setFields } = f;

  useEffect(() => {
    if (!prefill) return;
    const patch = {};
    const v = prefill.vehicule && VEHICLES.find((x) => x.id === prefill.vehicule);
    if (prefill.marque && getBrand(prefill.marque)) patch.brand = prefill.marque;
    if (v) {
      patch.brand = v.brand;
      patch.vehicle = v.id;
    }
    if (prefill.annee && /^\d{4}$/.test(prefill.annee)) patch.year = prefill.annee;
    if (prefill.produit && productBySlug(prefill.produit)) patch.product = prefill.produit;
    if (Object.keys(patch).length) f.setValues((prev) => ({ ...prev, ...patch }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefill?.marque, prefill?.vehicule, prefill?.annee, prefill?.produit]);

  const product = values.product ? productBySlug(values.product) : null;
  const models = values.brand && values.brand !== OTHER ? vehiclesByBrand(values.brand) : [];

  if (f.status === 'done') {
    return (
      <FormSuccess
        result={f.result}
        title="Votre demande de devis est prête"
        summary={`Merci ${values.name.split(' ')[0]}. Votre demande concerne : ${describeVehicle(values)}.`}
        onReset={f.reset}
      />
    );
  }

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <form className="form" noValidate onSubmit={f.onSubmit} ref={f.formRef} aria-label="Demande de devis">
      {errorCount > 0 && (
        <p className="form-errors-summary" role="alert">
          {errorCount} champ{errorCount > 1 ? 's' : ''} à corriger avant l’envoi.
        </p>
      )}

      <fieldset className="choice-group">
        <legend>Votre demande</legend>
        {REQUESTS.map((r) => (
          <label className="choice" key={r.value}>
            <input type="radio" name="request" value={r.value} checked={values.request === r.value} onChange={() => setFields({ request: r.value })} />
            <span>{r.label}</span>
          </label>
        ))}
      </fieldset>

      {product && (
        <p className="notice notice--info" style={{ margin: 0, alignItems: 'center' }}>
          <span>Fiche concernée : <strong>{product.name}</strong></span>
          <button type="button" className="filters__reset" style={{ marginLeft: 'auto' }} onClick={() => setFields({ product: '' })}>
            Retirer
          </button>
        </p>
      )}

      <div className="form__row">
        <Field label="Marque" error={errors.brand}>
          <select
            className="select"
            {...bind('brand')}
            onChange={(e) => setFields({ brand: e.target.value, vehicle: '', modelOther: '', product: '' })}
          >
            <option value="">Choisir</option>
            {BRANDS.map((b) => (
              <option key={b.slug} value={b.slug}>{b.name}</option>
            ))}
            <option value={OTHER}>Autre marque</option>
          </select>
        </Field>

        <Field label="Modèle" error={errors.vehicle}>
          <select
            className="select"
            {...bind('vehicle')}
            onChange={(e) => setFields({ vehicle: e.target.value, product: '' })}
            disabled={!values.brand}
          >
            <option value="">{values.brand ? 'Choisir' : 'Choisissez d’abord la marque'}</option>
            {models.map((v) => (
              <option key={v.id} value={v.id}>{v.name} ({formatYears(v.years)})</option>
            ))}
            <option value={OTHER}>Autre / je ne sais pas</option>
          </select>
        </Field>

        <Field label="Année" error={errors.year}>
          <input className="input tnum" inputMode="numeric" maxLength={4} placeholder="ex. 2014" autoComplete="off" {...bind('year')} />
        </Field>
      </div>

      {values.vehicle === OTHER && (
        <Field label="Précisez la marque et le modèle" error={errors.modelOther}>
          <input className="input" placeholder="ex. Toyota Corolla Touring Sports" {...bind('modelOther')} />
        </Field>
      )}

      <div className="form__row">
        <Field label="Immatriculation du véhicule" optional hint="Case A de la carte grise, par exemple AB-123-CD." error={errors.plate}>
          <input className="input" autoComplete="off" maxLength={12} placeholder="AB-123-CD" style={{ textTransform: 'uppercase' }} {...bind('plate')} />
        </Field>
        <Field label="Numéro VIN" optional hint="17 caractères, en case E de la carte grise." error={errors.vin}>
          <input className="input" autoComplete="off" maxLength={20} style={{ textTransform: 'uppercase' }} {...bind('vin')} />
        </Field>
      </div>

      <div className="form__row">
        <Field label="Nom et prénom" error={errors.name}>
          <input className="input" autoComplete="name" {...bind('name')} />
        </Field>
        <Field label="Téléphone" error={errors.phone}>
          <input className="input" type="tel" autoComplete="tel" inputMode="tel" placeholder="06 12 34 56 78" {...bind('phone')} />
        </Field>
      </div>

      <div className="form__row">
        <Field label="E-mail" error={errors.email}>
          <input className="input" type="email" autoComplete="email" {...bind('email')} />
        </Field>
        <Field label="Code postal" optional hint="Pour vous proposer la solution la plus proche de chez vous." error={errors.postcode}>
          <input className="input tnum" inputMode="numeric" maxLength={5} autoComplete="postal-code" {...bind('postcode')} />
        </Field>
      </div>

      <Field label="Votre message" optional hint="Symptômes, voyant allumé, code défaut, kilométrage…">
        <textarea className="textarea" {...bind('message')} />
      </Field>

      <div className={`field${errors.consent ? ' has-error' : ''}`}>
        <label className="checkbox">
          <input type="checkbox" checked={values.consent} {...bind('consent')} value={undefined} aria-invalid={errors.consent ? true : undefined} />
          <span>
            J’accepte que mes données soient utilisées pour traiter ma demande, conformément à la{' '}
            <Link to="/politique-de-confidentialite/">politique de confidentialité</Link>.
          </span>
        </label>
        {errors.consent && <span className="field__error">{errors.consent}</span>}
      </div>

      <button className="btn btn--primary" type="submit" disabled={f.status === 'sending'}>
        {f.status === 'sending' ? 'Vérification…' : 'Envoyer ma demande de devis'}
      </button>
    </form>
  );
}

function describeVehicle(v) {
  const brand = getBrand(v.brand)?.name || 'véhicule';
  const vehicle = VEHICLES.find((x) => x.id === v.vehicle);
  const model = vehicle ? vehicle.name : v.modelOther;
  return [brand, model, v.year].filter(Boolean).join(' ');
}
