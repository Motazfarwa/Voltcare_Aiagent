import { Routes, Route } from 'react-router';
import Shell from './components/layout/Shell.jsx';
import Home from './pages/Home.jsx';
import Catalog from './pages/Catalog.jsx';
import MakerPage from './pages/MakerPage.jsx';
import BatteryPage from './pages/BatteryPage.jsx';
import Finder from './pages/Finder.jsx';
import Repair from './pages/Repair.jsx';
import Replacement from './pages/Replacement.jsx';
import Diagnostic from './pages/Diagnostic.jsx';
import Quote from './pages/Quote.jsx';
import Guides from './pages/Guides.jsx';
import GuidePage from './pages/GuidePage.jsx';
import Faq from './pages/Faq.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Imprint from './pages/legal/Imprint.jsx';
import PrivacyPolicy from './pages/legal/PrivacyPolicy.jsx';
import SalesTerms from './pages/legal/SalesTerms.jsx';
import Missing from './pages/Missing.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Home />} />
        <Route path="batteries-hybrides" element={<Catalog />} />
        <Route path="batteries-hybrides/:maker" element={<MakerPage />} />
        <Route path="batteries-hybrides/:maker/:model" element={<BatteryPage />} />
        <Route path="trouver-ma-batterie" element={<Finder />} />
        <Route path="reparation-batterie-hybride" element={<Repair />} />
        <Route path="remplacement-batterie-hybride" element={<Replacement />} />
        <Route path="diagnostic-batterie-hybride" element={<Diagnostic />} />
        <Route path="devis" element={<Quote />} />
        <Route path="guides" element={<Guides />} />
        <Route path="guides/:slug" element={<GuidePage />} />
        <Route path="faq" element={<Faq />} />
        <Route path="a-propos" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="mentions-legales" element={<Imprint />} />
        <Route path="confidentialite" element={<PrivacyPolicy />} />
        <Route path="cgv" element={<SalesTerms />} />
        <Route path="*" element={<Missing />} />
      </Route>
    </Routes>
  );
}
