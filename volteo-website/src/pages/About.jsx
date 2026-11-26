import { Link } from 'react-router';
import Seo from '../seo/Seo.jsx';
import { breadcrumbSchema, organizationSchema } from '../seo/schema.js';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Icon from '../components/ui/Icon.jsx';
import { Notice } from '../components/ui/Pending.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';

const CRUMBS = [
  { label: 'Accueil', to: '/' },
  { label: 'À propos', to: '/a-propos/' },
];

const VALUES = [
  { icon: 'search', title: 'La précision avant tout', text: 'Une batterie hybride se choisit à la référence près. Nous vérifions avant de proposer.' },
  { icon: 'layers', title: 'La transparence', text: 'Des fiches claires, des options expliquées, des conditions lisibles.' },
  { icon: 'shield', title: 'La sécurité', text: 'La haute tension ne s’improvise pas : la pose relève d’un professionnel habilité.' },
  { icon: 'recycle', title: 'La responsabilité', text: 'Les batteries usagées doivent être collectées et recyclées dans une filière agréée.' },
];

export default function About() {
  return (
    <>
      <Seo
        title="À propos de Voltéo, spécialiste de la batterie hybride"
        description="Voltéo accompagne les conducteurs de véhicules hybrides dans le choix et le remplacement de leur batterie de traction, partout en France."
        path="/a-propos/"
        jsonLd={[breadcrumbSchema(CRUMBS), organizationSchema()]}
      />

      <div className="container page-hero">
        <Breadcrumbs items={CRUMBS} />
        <h1>Voltéo, la batterie hybride sans détour</h1>
        <p className="lead">
          Des millions de véhicules hybrides circulent en France. Tôt ou tard, leur batterie de traction faiblit. Voltéo est né d’un constat simple :
          trouver la bonne batterie, au bon prix, avec une information claire, est encore bien trop compliqué.
        </p>
      </div>

      <section className="section--tight">
        <div className="container">
          <div className="grid grid--2">
            {VALUES.map((v) => (
              <div className="card benefit" key={v.title}>
                <span className="icon-chip"><Icon name={v.icon} size={22} /></span>
                <div>
                  <h2 style={{ fontSize: 'var(--fs-lg)', marginBottom: 4 }}>{v.title}</h2>
                  <p>{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <h2>Notre histoire</h2>
          <Notice>
            <p>Section à compléter : histoire de l’entreprise, équipe, implantation, expérience et certifications. Aucune information n’a été inventée.</p>
          </Notice>
          <p style={{ marginTop: 24 }}>
            <Link className="link-arrow" to="/services/">Découvrir nos services <Icon name="arrowRight" size={16} /></Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
