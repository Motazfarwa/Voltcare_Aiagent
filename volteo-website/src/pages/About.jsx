import { Link } from 'react-router';
import Seo from '../seo/Seo.jsx';
import { breadcrumbSchema, organizationSchema } from '../seo/schema.js';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Icon from '../components/ui/Icon.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import GoogleReviews from '../components/ui/GoogleReviews.jsx';

const CRUMBS = [
  { label: 'Accueil', to: '/' },
  { label: 'À propos', to: '/a-propos/' },
];

const STRENGTHS = [
  { icon: 'clock', title: 'Plus de 10 ans d’expérience', text: 'Une pratique quotidienne des batteries hybrides et de leurs particularités selon les marques et les générations.' },
  { icon: 'pulse', title: 'Un diagnostic précis', text: 'Nous vérifions l’état de la batterie avant de recommander un remplacement, pour éviter toute dépense inutile.' },
  { icon: 'battery', title: 'Des solutions de remplacement', text: 'Une batterie neuve ou reconditionnée, choisie selon votre véhicule, son usage et votre budget.' },
  { icon: 'help', title: 'Un accompagnement professionnel', text: 'Des réponses claires et argumentées, de la demande de devis jusqu’à la remise de votre batterie.' },
];

const COMMITMENTS = [
  { icon: 'checkCircle', title: 'Compatibilité vérifiée', text: 'Aucune commande sans contrôle de la référence adaptée à votre véhicule.' },
  { icon: 'document', title: 'Des conditions claires', text: 'Prix, garantie et modalités vous sont présentés avant tout engagement.' },
  { icon: 'shield', title: 'Sécurité haute tension', text: 'La pose est confiée à un professionnel habilité aux véhicules hybrides.' },
];

export default function About() {
  return (
    <>
      <Seo
        title="À propos de Voltéo : experts en batteries hybrides"
        description="Experts en batteries hybrides depuis plus de 10 ans : diagnostic, choix de la batterie adaptée et remplacement, avec un accompagnement professionnel."
        path="/a-propos/"
        jsonLd={[breadcrumbSchema(CRUMBS), organizationSchema()]}
      />

      <div className="container page-hero">
        <Breadcrumbs items={CRUMBS} />
        <h1>Experts en batteries hybrides depuis plus de 10 ans</h1>
        <p className="lead">
          Voltéo accompagne les conducteurs de véhicules hybrides partout en France : diagnostic, choix de la batterie adaptée et remplacement, avec un
          interlocuteur qui maîtrise son sujet.
        </p>
      </div>

      <section className="section--tight" aria-labelledby="expertise-title">
        <div className="container about-expertise">
          <div className="about-expertise__text">
            <div className="about-years" aria-hidden="true">
              <strong>10+</strong>
              <span>ans d’expertise en batteries hybrides</span>
            </div>
            <h2 id="expertise-title">Notre expertise</h2>
            <p>
              Depuis plus de dix ans, nous nous consacrons aux batteries de véhicules hybrides. Cette spécialisation nous a appris qu’une batterie se choisit
              à la référence près, qu’un voyant allumé ne signifie pas toujours une batterie hors d’usage, et qu’un client a avant tout besoin d’une réponse
              claire et fiable.
            </p>
            <p>
              Concrètement, nous identifions la batterie d’origine de votre véhicule, nous établissons un diagnostic lorsque c’est nécessaire, puis nous vous
              proposons la solution de remplacement la plus adaptée. À chaque étape, vous échangez avec un interlocuteur qui connaît la technique et prend le
              temps de vous expliquer ses recommandations.
            </p>
            <Link className="link-arrow" to="/devis/">
              Décrire mon véhicule et obtenir un devis <Icon name="arrowRight" size={16} />
            </Link>
          </div>
          <ul className="about-strengths">
            {STRENGTHS.map((s) => (
              <li className="card benefit" key={s.title}>
                <span className="icon-chip"><Icon name={s.icon} size={22} /></span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="commitments-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Nos engagements</span>
            <h2 id="commitments-title">Ce sur quoi vous pouvez compter</h2>
          </div>
          <ul className="about-commitments">
            {COMMITMENTS.map((c) => (
              <li key={c.title}>
                <Icon name={c.icon} size={22} />
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GoogleReviews title="L’avis de nos clients" />

      <CtaBand />
    </>
  );
}
