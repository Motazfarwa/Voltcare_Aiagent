import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import Logo from '../ui/Logo.jsx';
import Icon from '../ui/Icon.jsx';

export const NAV = [
  { to: '/batterie-hybride/', label: 'Batteries hybrides' },
  { to: '/services/', label: 'Services' },
  { to: '/conseils/', label: 'Conseils' },
  { to: '/faq/', label: 'FAQ' },
  { to: '/a-propos/', label: 'À propos' },
  { to: '/contact/', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-header__logo" aria-label="Voltéo – accueil">
          <Logo />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>

        <nav id="main-nav" className={`main-nav${open ? ' is-open' : ''}`} aria-label="Navigation principale">
          <ul className="main-nav__list">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="main-nav__link">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="main-nav__mobile-cta">
            <Link className="btn btn--primary btn--block" to="/devis/">
              Demander un devis
            </Link>
            <Link className="btn btn--secondary btn--block" to="/#selecteur">
              Trouver ma batterie
            </Link>
          </div>
        </nav>

        <Link className="btn btn--primary btn--sm site-header__cta" to="/devis/">
          Demander un devis
        </Link>
      </div>
    </header>
  );
}
