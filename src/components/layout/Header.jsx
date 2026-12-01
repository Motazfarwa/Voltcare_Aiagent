import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import Logo from '../ui/Logo.jsx';
import Glyph from '../ui/Glyph.jsx';
import { MAKERS } from '../../data/fleet.js';
import { COMPANY } from '../../data/company.js';

const LINKS = [
  ['/reparation-batterie-hybride/', 'Réparation'],
  ['/remplacement-batterie-hybride/', 'Remplacement'],
  ['/guides/', 'Guides'],
  ['/faq/', 'FAQ'],
  ['/contact/', 'Contact'],
];

/** Méga-menu : tous les constructeurs et leurs modèles, en un coup d'œil. */
function Mega({ onPick }) {
  return (
    <div className="mega" id="mega-batteries" role="region" aria-label="Batteries par constructeur">
      {MAKERS.map((m) => (
        <div className="mega__col" key={m.slug}>
          <h4><Link to={`/batteries-hybrides/${m.slug}/`} onClick={onPick}>{m.name}</Link></h4>
          <ul>
            {m.models.filter((md) => md.pack).slice(0, 5).map((md) => (
              <li key={md.slug}><Link to={`/batteries-hybrides/${m.slug}/${md.slug}/`} onClick={onPick}>{md.name}</Link></li>
            ))}
          </ul>
        </div>
      ))}
      <div className="mega__foot">
        <Link to="/batteries-hybrides/" onClick={onPick}>Tout le catalogue →</Link>
        <Link to="/trouver-ma-batterie/" onClick={onPick}>Trouver ma batterie par véhicule →</Link>
      </div>
    </div>
  );
}

function Drawer({ onClose }) {
  return (
    <>
      <div className="drawer-veil" onClick={onClose} aria-hidden="true" />
      <div className="drawer" role="dialog" aria-modal="true" aria-label="Menu">
        <div className="drawer__top">
          <Logo height={28} />
          <button type="button" className="burger" style={{ display: 'inline-flex' }} onClick={onClose} aria-label="Fermer le menu">
            <Glyph name="close" size={22} />
          </button>
        </div>
        <nav className="drawer__body" aria-label="Navigation mobile">
          <details>
            <summary>Batteries <Glyph name="down" size={20} /></summary>
            <ul>
              <li><Link to="/batteries-hybrides/" onClick={onClose}><strong>Tout le catalogue</strong></Link></li>
              {MAKERS.map((m) => (
                <li key={m.slug}><Link to={`/batteries-hybrides/${m.slug}/`} onClick={onClose}>{m.name}</Link></li>
              ))}
            </ul>
          </details>
          <Link className="drawer__link" to="/trouver-ma-batterie/" onClick={onClose}>Trouver ma batterie <Glyph name="arrow" size={18} /></Link>
          {LINKS.map(([to, label]) => (
            <Link key={to} className="drawer__link" to={to} onClick={onClose}>{label} <Glyph name="arrow" size={18} /></Link>
          ))}
          <Link className="drawer__link" to="/diagnostic-batterie-hybride/" onClick={onClose}>Diagnostic <Glyph name="arrow" size={18} /></Link>
          <Link className="drawer__link" to="/a-propos/" onClick={onClose}>À propos <Glyph name="arrow" size={18} /></Link>
        </nav>
        <div className="drawer__foot">
          <Link className="btn btn--signal btn--full" to="/devis/" onClick={onClose}>Demander un devis</Link>
        </div>
      </div>
    </>
  );
}

export default function Header() {
  const [mega, setMega] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const { pathname } = useLocation();
  const megaRef = useRef(null);

  useEffect(() => {
    setMega(false);
    setDrawer(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawer]);

  useEffect(() => {
    if (!mega && !drawer) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setMega(false); setDrawer(false); } };
    const onClick = (e) => { if (mega && megaRef.current && !megaRef.current.contains(e.target)) setMega(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick); };
  }, [mega, drawer]);

  const { phone, phoneLabel } = COMPANY.contact;

  return (
    <>
      <div className="util">
        <div className="wrap">
          <div className="util__left">
            <span><Glyph name="bolt" size={14} /> Vente · Réparation · Remplacement</span>
            <span>Batteries hybrides · France entière</span>
          </div>
          {phone ? <a href={`tel:${phone}`} data-track="call_click">{phoneLabel || phone}</a> : <Link to="/devis/">Devis en ligne →</Link>}
        </div>
      </div>
      <header className="bar">
        <div className="wrap">
          <Link to="/" className="bar__logo" aria-label="HYBRVOLT – accueil"><Logo /></Link>
          <nav aria-label="Navigation principale" style={{ height: '100%', marginLeft: 'auto', display: 'flex' }}>
            <ul className="menu">
              <li ref={megaRef}>
                <button type="button" className="menu__link" aria-expanded={mega} aria-controls="mega-batteries" onClick={() => setMega((v) => !v)}>
                  Batteries <Glyph name="down" size={16} />
                </button>
                {mega && <Mega onPick={() => setMega(false)} />}
              </li>
              {LINKS.map(([to, label]) => (
                <li key={to}><NavLink className="menu__link" to={to}>{label}</NavLink></li>
              ))}
            </ul>
          </nav>
          <Link className="btn btn--signal btn--sm bar__cta" to="/devis/">Devis</Link>
          <button type="button" className="burger" aria-label="Ouvrir le menu" aria-expanded={drawer} onClick={() => setDrawer(true)}>
            <Glyph name="menu" size={22} />
          </button>
        </div>
      </header>
      {drawer && <Drawer onClose={() => setDrawer(false)} />}
    </>
  );
}
