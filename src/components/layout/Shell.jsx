import { useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Glyph from '../ui/Glyph.jsx';

function ScrollTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function Shell() {
  const { pathname } = useLocation();
  return (
    <>
      <a className="skip" href="#main">Aller au contenu</a>
      <ScrollTop />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      {pathname !== '/devis/' && (
        <Link className="fab" to="/devis/">
          <Glyph name="bolt" size={18} /> Devis
        </Link>
      )}
    </>
  );
}
