import { Link, useParams } from 'react-router';
import Seo from '../seo/Seo.jsx';
import { breadcrumbSchema, productSchema, faqSchema } from '../seo/schema.js';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Icon from '../components/ui/Icon.jsx';
import { Pending, Value, Notice } from '../components/ui/Pending.jsx';
import FaqList from '../components/ui/FaqList.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import BatteryVisual from '../components/catalog/BatteryVisual.jsx';
import ProductCard from '../components/catalog/ProductCard.jsx';
import { quoteQuery } from '../components/catalog/VehicleSelector.jsx';
import { getProduct, productsByBrand } from '../data/products.js';
import { getBrand } from '../data/brands.js';
import { formatYears } from '../data/vehicles.js';
import { articlesForBrand } from '../data/articles.js';
import { faqById } from '../data/faq.js';
import { formatPrice } from '../lib/catalog.js';
import { SITE } from '../data/site.js';
import NotFound from './NotFound.jsx';

export default function ProductPage() {
  const { brand: brandSlug, slug } = useParams();
  const product = getProduct(brandSlug, slug);
  if (!product) return <NotFound />;

  const brand = getBrand(brandSlug);
  const related = productsByBrand(brandSlug).filter((p) => p.slug !== slug).slice(0, 3);
  const articles = articlesForBrand(brandSlug, 2);
  const yearsLabel = formatYears(product.years);
  const baseTitle = `Batterie hybride ${product.brandName} ${product.model}`;
  const seoTitle = baseTitle.length > 48 ? baseTitle : `${baseTitle} (${yearsLabel})`;
  const faqs = [
    {
      id: 'p-compat',
      q: `Cette batterie est-elle compatible avec ma ${product.brandName} ${product.model} ?`,
      a: `Cette fiche concerne les ${product.brandName} ${product.model} commercialisées entre ${product.years[0]} et ${product.years[1]}. La compatibilité définitive est confirmée à partir de l’immatriculation ou du numéro VIN de votre véhicule, avant toute commande.`,
    },
    ...faqById(['neuve-reconditionnee', 'pose', 'garantie', 'echange', 'livraison']),
  ];
  const crumbs = [
    { label: 'Accueil', to: '/' },
    { label: 'Batteries hybrides', to: '/batterie-hybride/' },
    { label: brand.name, to: `/batterie-hybride/${brandSlug}/` },
    { label: product.model, to: product.path },
  ];
  const quoteLink = `/devis/${quoteQuery({ brand: brandSlug, vehicle: product.compatibility.vehicles[0]?.id, product: slug })}`;

  return (
    <>
      <Seo
        title={seoTitle}
        description={`Batterie hybride ${product.brandName} ${product.model} ${yearsLabel}, neuve ou reconditionnée : caractéristiques, véhicules concernés et devis Voltéo.`}
        path={product.path}
        type="product"
        jsonLd={[breadcrumbSchema(crumbs), productSchema(product), faqSchema(faqs)]}
      />

      <div className="container">
        <Breadcrumbs items={crumbs} />

        <div className="product">
          <div className="product__media">
            <BatteryVisual product={product} />
            <p className="product__media-note">Illustration non contractuelle. Photos réelles du produit à venir.</p>
          </div>

          <div>
            <div className="product__head">
              <span className="eyebrow">{product.brandName} · {yearsLabel}</span>
              <h1>{product.name}</h1>
            </div>
            <div className="product__tags">
              <span className="badge badge--chem">{product.chemistry}</span>
              {product.specs[1].value && <span className="badge tnum">{product.specs[1].value}</span>}
              <span className="badge tnum">{product.compatibility.vehicles.length} véhicule{product.compatibility.vehicles.length > 1 ? 's' : ''} concerné{product.compatibility.vehicles.length > 1 ? 's' : ''}</span>
            </div>
            <p>
              Batterie haute tension destinée aux {product.brandName} {product.model} produites de {product.years[0]} à {product.years[1]}. Choisissez
              l’option qui vous convient : la référence exacte est vérifiée avec vous avant toute commande.
            </p>

            <h2 className="visually-hidden">Options et tarifs</h2>
            <div className="product__offers">
              {product.offers.map((o) => (
                <div className="offer-row" key={o.condition}>
                  <span className="offer-row__name">Batterie {o.label.toLowerCase()}</span>
                  <span className="tnum" style={{ fontWeight: 800, fontSize: '1.15rem' }}>
                    {typeof o.price === 'number' ? `${formatPrice(o.price)} TTC` : <Pending>Prix à compléter</Pending>}
                  </span>
                  <div className="offer-row__meta">
                    <span><Icon name="shield" size={14} /> Garantie : <Value value={o.warranty} /></span>
                    <span><Icon name="clock" size={14} /> Disponibilité : <Value value={o.availability} /></span>
                  </div>
                </div>
              ))}
            </div>

            <div className="product__actions">
              <Link className="btn btn--primary" to={quoteLink} data-track="quote_cta">
                Demander un devis
              </Link>
              {SITE.contact.phone ? (
                <a className="btn btn--secondary" href={`tel:${SITE.contact.phone}`} data-track="phone_click">
                  <Icon name="phone" size={18} /> Appeler
                </a>
              ) : (
                <Link className="btn btn--secondary" to="/contact/">
                  <Icon name="mail" size={18} /> Poser une question
                </Link>
              )}
            </div>
            <p style={{ marginTop: 10, fontSize: 'var(--fs-xs)', color: 'var(--muted)' }}>
              Achat en ligne : <Pending>Bientôt disponible</Pending>
            </p>

            <ul className="product__assurance">
              <li><Icon name="checkCircle" size={18} /> Compatibilité vérifiée avant commande (immatriculation ou VIN)</li>
              <li><Icon name="truck" size={18} /> Livraison ou retrait : <Value value={SITE.commerce.delivery}>modalités à compléter</Value></li>
              <li><Icon name="swap" size={18} /> Reprise de l’ancienne batterie : <Value value={SITE.commerce.exchange}>conditions à compléter</Value></li>
              <li><Icon name="wrench" size={18} /> Pose par un professionnel habilité haute tension</li>
            </ul>
          </div>
        </div>

        <div className="product-section">
          <div className="product-section__grid">
            <section className="card" aria-labelledby="specs-title">
              <h2 id="specs-title" style={{ fontSize: 'var(--fs-xl)' }}>Caractéristiques techniques</h2>
              <dl className="spec-list">
                {product.specs.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd className="tnum"><Value value={s.value} /></dd>
                  </div>
                ))}
              </dl>
              {!product.specsVerified && (
                <div style={{ marginTop: 16 }}>
                  <Notice>
                    <p>Valeurs indicatives d’origine constructeur, à confirmer sur la référence de la pièce.</p>
                  </Notice>
                </div>
              )}
            </section>

            <section className="card" aria-labelledby="compat-title">
              <h2 id="compat-title" style={{ fontSize: 'var(--fs-xl)' }}>Véhicules concernés</h2>
              <div className="table-wrap" style={{ border: 0 }}>
                <table className="table">
                  <thead>
                    <tr><th scope="col">Véhicule</th><th scope="col">Génération</th><th scope="col">Années</th></tr>
                  </thead>
                  <tbody>
                    {product.compatibility.vehicles.map((v) => (
                      <tr key={v.id}>
                        <th scope="row">{v.label}</th>
                        <td>{v.generation}</td>
                        <td className="tnum">{formatYears(v.years)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ marginTop: 16 }}>
                <Notice variant="info">
                  <p>
                    <strong>Vérification obligatoire :</strong> une même génération peut utiliser plusieurs références de batterie. Indiquez
                    l’immatriculation ou le VIN de votre véhicule (cases A et E de la carte grise) dans votre demande.
                  </p>
                </Notice>
              </div>
            </section>
          </div>
        </div>

        <section className="product-section" aria-labelledby="prepare-title">
          <h2 id="prepare-title">Préparer votre demande</h2>
          <ol className="steps">
            <li className="card step"><h3>Notez l’immatriculation</h3><p>Case A de la carte grise, par exemple AB-123-CD.</p></li>
            <li className="card step"><h3>Ajoutez le VIN si possible</h3><p>Case E de la carte grise, 17 caractères : il facilite la vérification.</p></li>
            <li className="card step"><h3>Décrivez les symptômes</h3><p>Voyant, message d’alerte, code défaut, kilométrage.</p></li>
            <li className="card step"><h3>Envoyez la demande</h3><p><Link to={quoteLink}>Formulaire de devis</Link> pré-rempli avec ce modèle.</p></li>
          </ol>
        </section>

        <section className="product-section" aria-labelledby="pfaq-title" style={{ maxWidth: 880 }}>
          <h2 id="pfaq-title">Questions fréquentes – {product.brandName} {product.model}</h2>
          <FaqList items={faqs} />
        </section>

        {related.length > 0 && (
          <section className="product-section" aria-labelledby="related-title">
            <div className="section-head section-head--row">
              <h2 id="related-title" style={{ margin: 0 }}>Autres batteries {brand.name}</h2>
              <Link className="link-arrow" to={`/batterie-hybride/${brandSlug}/`}>Toutes les batteries {brand.name} <Icon name="arrowRight" size={16} /></Link>
            </div>
            <div className="grid grid--3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {articles.length > 0 && (
          <section className="product-section" aria-labelledby="padv-title">
            <h2 id="padv-title">À lire avant d’acheter</h2>
            <div className="grid grid--2">
              {articles.map((a) => (
                <article className="card article-card" key={a.slug}>
                  <h3><Link to={`/conseils/${a.slug}/`}>{a.title}</Link></h3>
                  <p>{a.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      <div style={{ height: 'clamp(32px, 5vw, 56px)' }} />
      <CtaBand
        title={`Une question sur la batterie ${product.model} ?`}
        vehicleQuery={quoteQuery({ brand: brandSlug, vehicle: product.compatibility.vehicles[0]?.id, product: slug })}
      />
    </>
  );
}
