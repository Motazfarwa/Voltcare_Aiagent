import { Link, useParams } from 'react-router';
import Seo from '../seo/Seo.jsx';
import { breadcrumbSchema, faqSchema } from '../seo/schema.js';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Icon from '../components/ui/Icon.jsx';
import { Pending } from '../components/ui/Pending.jsx';
import FaqList from '../components/ui/FaqList.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import ProductCard from '../components/catalog/ProductCard.jsx';
import VehicleSelector, { quoteQuery } from '../components/catalog/VehicleSelector.jsx';
import { BRANDS, getBrand } from '../data/brands.js';
import { productsByBrand, productBySlug } from '../data/products.js';
import { vehiclesByBrand, formatYears } from '../data/vehicles.js';
import { articlesForBrand } from '../data/articles.js';
import { faqById } from '../data/faq.js';
import NotFound from './NotFound.jsx';

export default function BrandPage() {
  const { brand: slug } = useParams();
  const brand = getBrand(slug);
  if (!brand) return <NotFound />;

  const products = productsByBrand(slug);
  const vehicles = vehiclesByBrand(slug);
  const articles = articlesForBrand(slug);
  const faqs = [
    {
      id: `${slug}-quelle`,
      q: `Comment choisir la batterie de ma ${brand.name} hybride ?`,
      a: `Repérez votre modèle et son année dans le tableau ci-dessus, puis ouvrez la fiche correspondante. Une même génération de ${brand.name} peut toutefois utiliser plusieurs références : indiquez l'immatriculation ou le VIN de votre véhicule dans la demande de devis pour une vérification avant commande.`,
    },
    ...faqById(['signes', 'neuve-reconditionnee', 'pose', 'livraison']),
  ];
  const crumbs = [
    { label: 'Accueil', to: '/' },
    { label: 'Batteries hybrides', to: '/batterie-hybride/' },
    { label: brand.name, to: `/batterie-hybride/${slug}/` },
  ];
  const modelsText = vehicles.slice(0, 3).map((v) => v.name).join(', ');

  return (
    <>
      <Seo
        title={`Batterie hybride ${brand.name} : modèles, fiches et devis`}
        description={`Batterie hybride ${brand.name} neuve ou reconditionnée : ${modelsText}… Trouvez la batterie de votre modèle et demandez un devis.`}
        path={`/batterie-hybride/${slug}/`}
        jsonLd={[breadcrumbSchema(crumbs), faqSchema(faqs)]}
      />

      <div className="page-hero page-hero--ink">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <div className="hero__inner" style={{ paddingBlock: '8px 0' }}>
            <div>
              <h1>Batterie hybride {brand.name}</h1>
              <p className="lead">{brand.intro}</p>
            </div>
            <VehicleSelector key={slug} defaultBrand={slug} headingLevel={2} />
          </div>
        </div>
      </div>

      <section className="section" aria-labelledby="models-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Gamme {brand.name}</span>
            <h2 id="models-title">Modèles et batteries {brand.name}</h2>
            <p className="lead">Retrouvez votre modèle et sa période de commercialisation. Les tarifs seront affichés dès leur publication.</p>
          </div>
          <div className="table-wrap">
            <table className="table brand-models">
              <caption className="visually-hidden">Modèles {brand.name} hybrides et batteries correspondantes</caption>
              <thead>
                <tr>
                  <th scope="col">Modèle</th>
                  <th scope="col" className="hide-sm">Génération</th>
                  <th scope="col">Années</th>
                  <th scope="col">Technologie</th>
                  <th scope="col">Prix</th>
                  <th scope="col"><span className="visually-hidden">Action</span></th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((v) => {
                  const p = v.product ? productBySlug(v.product) : null;
                  return (
                    <tr key={v.id}>
                      <th scope="row">{p ? <Link to={p.path}>{brand.name} {v.name}</Link> : `${brand.name} ${v.name}`}</th>
                      <td className="hide-sm">{v.generation}</td>
                      <td className="tnum">{formatYears(v.years)}</td>
                      <td>{p ? p.chemistry : <Pending>À identifier</Pending>}</td>
                      <td><Pending /></td>
                      <td style={{ textAlign: 'right' }}>
                        {p ? (
                          <Link className="link-arrow" to={p.path}>Voir la fiche <Icon name="arrowRight" size={14} /></Link>
                        ) : (
                          <Link className="link-arrow" to={`/devis/${quoteQuery({ brand: slug, vehicle: v.id })}`}>Sur devis <Icon name="arrowRight" size={14} /></Link>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {products.length > 0 && (
        <section className="section section--white" aria-labelledby="fiches-title">
          <div className="container">
            <div className="section-head">
              <h2 id="fiches-title">Fiches batteries {brand.name}</h2>
            </div>
            <div className="grid grid--3">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" aria-labelledby="brand-faq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <h2 id="brand-faq-title">Questions sur les batteries {brand.name}</h2>
          <FaqList items={faqs} />
        </div>
      </section>

      {articles.length > 0 && (
        <section className="section section--white" aria-labelledby="brand-guides-title">
          <div className="container">
            <h2 id="brand-guides-title">Nos conseils</h2>
            <div className="grid grid--3">
              {articles.map((a) => (
                <article className="card article-card" key={a.slug}>
                  <span className="badge" style={{ alignSelf: 'flex-start' }}>{a.category}</span>
                  <h3><Link to={`/conseils/${a.slug}/`}>{a.title}</Link></h3>
                  <p>{a.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section--tight" aria-label="Autres marques">
        <div className="container">
          <p style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', margin: 0, fontSize: 'var(--fs-sm)' }}>
            <strong>Autres marques :</strong>
            {BRANDS.filter((b) => b.slug !== slug).map((b) => (
              <Link key={b.slug} to={`/batterie-hybride/${b.slug}/`}>Batterie hybride {b.name}</Link>
            ))}
          </p>
        </div>
      </section>

      <CtaBand title={`Besoin d’une batterie pour votre ${brand.name} ?`} vehicleQuery={quoteQuery({ brand: slug })} />
    </>
  );
}
