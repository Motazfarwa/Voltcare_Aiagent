import { Routes, Route } from 'react-router';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home.jsx';
import Catalog from './pages/Catalog.jsx';
import BrandPage from './pages/BrandPage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import Services from './pages/Services.jsx';
import About from './pages/About.jsx';
import FaqPage from './pages/FaqPage.jsx';
import Blog from './pages/Blog.jsx';
import ArticlePage from './pages/ArticlePage.jsx';
import Contact from './pages/Contact.jsx';
import Quote from './pages/Quote.jsx';
import LegalNotice from './pages/legal/LegalNotice.jsx';
import Privacy from './pages/legal/Privacy.jsx';
import Terms from './pages/legal/Terms.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="batterie-hybride" element={<Catalog />} />
        <Route path="batterie-hybride/:brand" element={<BrandPage />} />
        <Route path="batterie-hybride/:brand/:slug" element={<ProductPage />} />
        <Route path="services" element={<Services />} />
        <Route path="a-propos" element={<About />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="conseils" element={<Blog />} />
        <Route path="conseils/:slug" element={<ArticlePage />} />
        <Route path="contact" element={<Contact />} />
        <Route path="devis" element={<Quote />} />
        <Route path="mentions-legales" element={<LegalNotice />} />
        <Route path="politique-de-confidentialite" element={<Privacy />} />
        <Route path="cgv" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
