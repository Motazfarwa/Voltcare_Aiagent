import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import Fld from './Fld.jsx';
import Glyph from '../ui/Glyph.jsx';
import { Callout } from '../ui/Tbd.jsx';
import { check, need, min, tel, mail, vin, cp, year, km, ticked } from './rules.js';
import { MAKERS, span } from '../../data/fleet.js';
import { SYMPTOMS } from '../../data/symptoms.js';
import { sendRequest } from '../../lib/leads.js';

export const NEEDS = [
  { v: 'achat-neuve', t: 'Acheter une batterie neuve', d: 'Pack neuf pour mon véhicule.' },
  { v: 'achat-reconditionnee', t: 'Acheter une batterie reconditionnée', d: 'Pack d’origine contrôlé et rééquilibré.' },
  { v: 'reparation', t: 'Faire réparer ma batterie', d: 'Reconditionnement de mon pack d’origine.' },
  { v: 'remplacement', t: 'Remplacement avec installation', d: 'Fourniture et pose par un technicien habilité.' },
  { v: 'diagnostic', t: 'Diagnostic', d: 'Savoir si la batterie est en cause.' },
  { v: 'question', t: 'Question technique', d: 'Compatibilité, symptôme, référence…' },
];
const OTHER = 'autre';
const ONSITE = ['reparation', 'remplacement', 'diagnostic'];

const START = {
  besoin: '', pose: false,
  marque: '', modele: '', modeleAutre: '', annee: '', vin: '', reference: '', km: '', symptomes: [],
  nom: '', tel: '', email: '', cp: '', message: '', rgpd: false,
};

const STEPS = [
  { title: 'Votre besoin', schema: { besoin: [need('Choisissez ce dont vous avez besoin.')] } },
  {
    title: 'Votre véhicule',
    schema: {
      marque: [need('Choisissez la marque.')],
      modele: [need('Choisissez le modèle.')],
      modeleAutre: [(v, a) => (a.modele === OTHER && !String(v).trim() ? 'Précisez le véhicule.' : '')],
      annee: [need('Indiquez l’année du véhicule.'), year],
      vin: [vin],
      km: [km],
    },
  },
  {
    title: 'Vos coordonnées',
    schema: {
      nom: [need('Indiquez votre nom.'), min(2, 'Nom trop court.')],
      tel: [need('Un numéro est nécessaire pour organiser l’intervention.'), tel],
      email: [need('Indiquez votre e-mail.'), mail],
      cp: [(v, a) => (ONSITE.includes(a.besoin) && !v ? 'Code postal requis pour une intervention.' : ''), cp],
      rgpd: [ticked('Votre accord est nécessaire pour traiter la demande.')],
    },
  },
  { title: 'Récapitulatif', schema: {} },
];

const labelOf = (list, v) => list.find((x) => x.v === v)?.t || v;

/**
 * Assistant de devis en 4 étapes.
 * `preset` (paramètres d'URL) est appliqué après le montage pour rester identique au HTML pré-rendu.
 */
export default function QuoteWizard({ preset }) {
  const [step, setStep] = useState(0);
  const [v, setV] = useState(START);
  const [errs, setErrs] = useState({});
  const [state, setState] = useState('edit'); // edit | sending | done
  const [res, setRes] = useState(null);
  const panel = useRef(null);

  useEffect(() => {
    if (!preset) return;
    const p = {};
    const maker = MAKERS.find((m) => m.slug === preset.marque);
    if (maker) {
      p.marque = maker.slug;
      if (maker.models.some((m) => m.slug === preset.modele)) p.modele = preset.modele;
    }
    if (/^\d{4}$/.test(preset.annee || '')) p.annee = preset.annee;
    const sol = { neuve: 'achat-neuve', reconditionnee: 'achat-reconditionnee', reparation: 'reparation' }[preset.solution];
    if (sol) p.besoin = sol;
    if (NEEDS.some((n) => n.v === preset.besoin)) p.besoin = preset.besoin;
    if (preset.pose === '1') { p.pose = true; if (p.besoin !== 'reparation') p.besoin = 'remplacement'; }
    if (preset.symptomes) p.symptomes = preset.symptomes.split(',').filter((s) => SYMPTOMS.some((x) => x.id === s));
    if (Object.keys(p).length) setV((o) => ({ ...o, ...p }));
  }, [preset]);

  const set = (patch) => {
    const next = { ...v, ...patch };
    setV(next);
    const keys = Object.keys(patch).filter((k) => errs[k]);
    if (keys.length) {
      const sub = Object.fromEntries(keys.map((k) => [k, STEPS[step].schema[k] || []]));
      const found = check(next, sub);
      setErrs((e) => ({ ...e, ...Object.fromEntries(keys.map((k) => [k, found[k] || ''])) }));
    }
  };
  const bind = (k) => ({ value: v[k], onChange: (e) => set({ [k]: e.target.value }) });

  const focusPanel = () => setTimeout(() => {
    const bad = panel.current?.querySelector('[aria-invalid="true"]');
    (bad || panel.current?.querySelector('h3, legend'))?.focus?.();
    panel.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, 0);

  const next = () => {
    const e = check(v, STEPS[step].schema);
    setErrs(e);
    if (Object.keys(e).length) { focusPanel(); return; }
    setStep((s) => s + 1);
    focusPanel();
  };
  const back = () => { setErrs({}); setStep((s) => s - 1); focusPanel(); };
  const submit = async () => {
    setState('sending');
    const r = await sendRequest('quote', v);
    setRes(r);
    setState('done');
  };

  const maker = MAKERS.find((m) => m.slug === v.marque);
  const model = maker?.models.find((m) => m.slug === v.modele);
  const vehicle = v.marque === OTHER || v.modele === OTHER ? v.modeleAutre : [maker?.name, model?.name].filter(Boolean).join(' ');

  if (state === 'done') {
    return (
      <div className="wizard__panel" ref={panel}>
        <div className="sent" role="status">
          <span className="sent__badge"><Glyph name="check" size={28} /> Demande prête</span>
          <p style={{ margin: 0 }}>Merci {v.nom.split(' ')[0]}. Demande : <strong>{labelOf(NEEDS, v.besoin)}</strong> pour <strong>{vehicle} {v.annee}</strong>.</p>
          {!res?.sent && (
            <Callout tone="tbd">
              <p><strong>Démonstration :</strong> la demande est complète et valide, mais elle n’a été transmise à personne. L’envoi sera activé lors du raccordement au système de gestion des demandes.</p>
            </Callout>
          )}
          <div><button type="button" className="btn btn--line btn--sm" onClick={() => { setV(START); setStep(0); setState('edit'); }}>Nouvelle demande</button></div>
        </div>
      </div>
    );
  }

  const pct = Math.round(((step + 1) / STEPS.length) * 100);
  const errCount = Object.values(errs).filter(Boolean).length;

  return (
    <div className="wizard__panel" ref={panel}>
      <div className="wizard__top">
        <h2>{STEPS[step].title}</h2>
        <span className="wizard__count mono">Étape {step + 1}/{STEPS.length}</span>
      </div>
      <div className="wizard__bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></div>

      <div className="wizard__body">
        {errCount > 0 && <Callout tone="signal"><p>{errCount} information{errCount > 1 ? 's' : ''} à compléter ou corriger.</p></Callout>}

        {step === 0 && (
          <>
            <fieldset className="choices choices--grid" aria-describedby={errs.besoin ? 'err-besoin' : undefined}>
              <legend tabIndex={-1}>Que souhaitez-vous faire ?</legend>
              {NEEDS.map((n) => (
                <label className="choice" key={n.v}>
                  <input type="radio" name="besoin" value={n.v} checked={v.besoin === n.v} onChange={() => set({ besoin: n.v })} aria-invalid={errs.besoin ? true : undefined} />
                  <span className="choice__box">
                    <span className="choice__title">{n.t}</span>
                    <span />
                    <span className="choice__desc">{n.d}</span>
                  </span>
                </label>
              ))}
            </fieldset>
            {errs.besoin && <span className="fld__err" id="err-besoin">{errs.besoin}</span>}
            {(v.besoin === 'achat-neuve' || v.besoin === 'achat-reconditionnee') && (
              <label className="check">
                <input type="checkbox" checked={v.pose} onChange={(e) => set({ pose: e.target.checked })} />
                <span>Je souhaite aussi l’installation par un technicien habilité.</span>
              </label>
            )}
          </>
        )}

        {step === 1 && (
          <>
            <div className="form-row">
              <Fld label="Marque" error={errs.marque}>
                <select className="ctl" value={v.marque} onChange={(e) => set({ marque: e.target.value, modele: e.target.value === OTHER ? OTHER : '' })}>
                  <option value="">Choisir…</option>
                  {MAKERS.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}
                  <option value={OTHER}>Autre marque</option>
                </select>
              </Fld>
              <Fld label="Modèle" error={errs.modele}>
                <select className="ctl" value={v.modele} disabled={!v.marque} onChange={(e) => set({ modele: e.target.value })}>
                  <option value="">{v.marque ? 'Choisir…' : 'Marque d’abord'}</option>
                  {maker?.models.map((m) => <option key={m.slug} value={m.slug}>{m.name} ({span(m.years)})</option>)}
                  <option value={OTHER}>Autre / je ne sais pas</option>
                </select>
              </Fld>
              <Fld label="Année" error={errs.annee}>
                <input className="ctl num" inputMode="numeric" maxLength={4} placeholder="ex. 2013" {...bind('annee')} />
              </Fld>
            </div>
            {v.modele === OTHER && (
              <Fld label="Précisez le véhicule" error={errs.modeleAutre}>
                <input className="ctl" placeholder="ex. Toyota Prius+ 7 places" {...bind('modeleAutre')} />
              </Fld>
            )}
            <div className="form-row">
              <Fld label="Numéro VIN" optional hint="Case E de la carte grise, 17 caractères." error={errs.vin}>
                <input className="ctl mono" maxLength={20} autoComplete="off" style={{ textTransform: 'uppercase' }} {...bind('vin')} />
              </Fld>
              <Fld label="Référence de la batterie" optional hint="Sur l’étiquette du pack, si visible.">
                <input className="ctl mono" autoComplete="off" {...bind('reference')} />
              </Fld>
              <Fld label="Kilométrage" optional error={errs.km}>
                <input className="ctl num" inputMode="numeric" placeholder="ex. 185000" {...bind('km')} />
              </Fld>
            </div>
            <fieldset className="choices" style={{ gap: 8 }}>
              <legend>Symptômes constatés <small style={{ fontWeight: 400, color: 'var(--muted)' }}>(facultatif)</small></legend>
              {SYMPTOMS.map((s) => (
                <label className="check" key={s.id}>
                  <input
                    type="checkbox"
                    checked={v.symptomes.includes(s.id)}
                    onChange={(e) => set({ symptomes: e.target.checked ? [...v.symptomes, s.id] : v.symptomes.filter((x) => x !== s.id) })}
                  />
                  <span>{s.label}</span>
                </label>
              ))}
            </fieldset>
          </>
        )}

        {step === 2 && (
          <>
            <div className="form-row">
              <Fld label="Nom et prénom" error={errs.nom}><input className="ctl" autoComplete="name" {...bind('nom')} /></Fld>
              <Fld label="Téléphone" error={errs.tel}><input className="ctl" type="tel" autoComplete="tel" inputMode="tel" placeholder="06 12 34 56 78" {...bind('tel')} /></Fld>
            </div>
            <div className="form-row">
              <Fld label="E-mail" error={errs.email}><input className="ctl" type="email" autoComplete="email" {...bind('email')} /></Fld>
              <Fld label="Code postal" optional={!ONSITE.includes(v.besoin)} hint={ONSITE.includes(v.besoin) ? 'Pour organiser l’intervention.' : undefined} error={errs.cp}>
                <input className="ctl num" inputMode="numeric" maxLength={5} autoComplete="postal-code" {...bind('cp')} />
              </Fld>
            </div>
            <Fld label="Message" optional hint="Contexte, disponibilités, questions…">
              <textarea className="ctl" {...bind('message')} />
            </Fld>
            <div className={`fld${errs.rgpd ? ' bad' : ''}`}>
              <label className="check">
                <input type="checkbox" checked={v.rgpd} onChange={(e) => set({ rgpd: e.target.checked })} aria-invalid={errs.rgpd ? true : undefined} />
                <span>J’accepte que HYBRVOLT utilise ces informations pour traiter ma demande (<Link to="/confidentialite/">politique de confidentialité</Link>).</span>
              </label>
              {errs.rgpd && <span className="fld__err">{errs.rgpd}</span>}
            </div>
          </>
        )}

        {step === 3 && (
          <dl className="recap">
            <div><dt>Besoin</dt><dd>{labelOf(NEEDS, v.besoin)}{v.pose ? ' + installation' : ''}</dd></div>
            <div><dt>Véhicule</dt><dd>{vehicle} {v.annee}</dd></div>
            {v.vin && <div><dt>VIN</dt><dd className="mono">{v.vin.toUpperCase()}</dd></div>}
            {v.reference && <div><dt>Référence</dt><dd className="mono">{v.reference}</dd></div>}
            {v.km && <div><dt>Kilométrage</dt><dd className="num">{v.km} km</dd></div>}
            {v.symptomes.length > 0 && <div><dt>Symptômes</dt><dd>{v.symptomes.map((s) => SYMPTOMS.find((x) => x.id === s)?.label).join(' ; ')}</dd></div>}
            <div><dt>Contact</dt><dd>{v.nom} · {v.tel} · {v.email}{v.cp ? ` · ${v.cp}` : ''}</dd></div>
            {v.message && <div><dt>Message</dt><dd>{v.message}</dd></div>}
          </dl>
        )}
      </div>

      <div className="wizard__nav">
        {step > 0 ? <button type="button" className="btn btn--line btn--sm" onClick={back}>← Retour</button> : <span />}
        {step < STEPS.length - 1 ? (
          <button type="button" className="btn btn--dark btn--sm" onClick={next}>Continuer →</button>
        ) : (
          <button type="button" className="btn btn--signal btn--sm" onClick={submit} disabled={state === 'sending'}>
            {state === 'sending' ? 'Envoi…' : 'Envoyer la demande'}
          </button>
        )}
      </div>
    </div>
  );
}
