import { useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Icon from '../ui/Icon.jsx';

/** Remonte en haut de page à chaque navigation, ou défile vers l'ancre (#selecteur…). */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  return (
    <>
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <ScrollManager />
      <Header />
      <main id="contenu">
        <Outlet />
      </main>
      <Footer />
      <div className="mobile-bar" aria-label="Actions rapides">
        <Link className="btn btn--secondary" to="/#selecteur">
          <Icon name="car" size={18} /> Ma batterie
        </Link>
        <Link className="btn btn--primary" to="/devis/">
          Devis <Icon name="arrowRight" size={18} />
        </Link>
      </div>
    </>
  );
}
