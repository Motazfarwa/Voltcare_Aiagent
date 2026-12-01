import { Link } from 'react-router';
import PackArt from './PackArt.jsx';
import Glyph from '../ui/Glyph.jsx';
import { Val } from '../ui/Tbd.jsx';
import { span } from '../../data/fleet.js';

export function PackListHead() {
  return (
    <div className="pack-list__head" aria-hidden="true">
      <span />
      <span>Véhicule</span>
      <span>Années</span>
      <span>Technologie</span>
      <span>Tension</span>
      <span />
    </div>
  );
}

/** Ligne « fiche technique » d'une batterie (présentation propre à HYBRVOLT). */
export default function PackRow({ b, level = 3 }) {
  const H = `h${level}`;
  return (
    <article className="pack-row">
      <div className="pack-row__img" aria-hidden="true"><PackArt battery={b} small /></div>
      <div className="pack-row__name">
        <small>{b.makerName} · {b.gen}</small>
        <H style={{ margin: 0, fontSize: 'inherit', fontFamily: 'inherit', textTransform: 'none' }}>
          <Link to={b.url}>{b.model}</Link>
        </H>
      </div>
      <div className="pack-row__cell pack-row__cell--keep num"><span>Années</span>{span(b.years)} · {b.pack.chem.split(' ')[0]}</div>
      <div className="pack-row__cell"><span>Technologie</span>{b.pack.chem}</div>
      <div className="pack-row__cell num"><span>Tension</span><Val v={b.pack.volts}>à confirmer</Val></div>
      <span className="pack-row__go"><b>Voir la fiche</b> <Glyph name="arrow" size={18} /></span>
    </article>
  );
}
