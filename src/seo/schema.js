import { SITE } from '../data/site.js';

/** Générateurs de données structurées Schema.org (JSON-LD). */

const abs = (path) => `${SITE.url}${path}`;

export function organizationSchema() {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: abs('/logo-volteo.svg'),
    areaServed: { '@type': 'Country', name: 'France' },
  };
  // Coordonnées ajoutées uniquement lorsqu'elles sont réellement renseignées.
  if (SITE.contact.phone) org.telephone = SITE.contact.phone;
  if (SITE.contact.email) org.email = SITE.contact.email;
  if (SITE.contact.address) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: SITE.contact.address.street,
      postalCode: SITE.contact.address.postalCode,
      addressLocality: SITE.contact.address.city,
      addressCountry: 'FR',
    };
  }
  if (SITE.legal.companyName) org.legalName = SITE.legal.companyName;
  return org;
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: SITE.url,
    inLanguage: 'fr-FR',
    publisher: { '@id': `${SITE.url}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE.url}/batterie-hybride/?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      item: abs(it.to),
    })),
  };
}

export function faqSchema(faqs) {
  // Seules les réponses définitives sont publiées en données structurées.
  const items = faqs.filter((f) => !f.pending);
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function productSchema(product) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: `Batterie de traction pour ${product.brandName} ${product.model} (${product.years[0]}–${product.years[1]}). Technologie ${product.chemistry}.`,
    image: abs(`/og-volteo.png`),
    category: 'Batteries de véhicules hybrides',
    brand: { '@type': 'Brand', name: SITE.name },
    isRelatedTo: product.compatibility.vehicles.map((v) => ({ '@type': 'Car', name: v.label, vehicleModelDate: `${v.years[0]}` })),
  };
  // Offre publiée uniquement si un prix réel est défini (exigence Google + règle « pas de prix inventé »).
  const priced = product.offers.filter((o) => typeof o.price === 'number');
  if (priced.length) {
    data.offers = priced.map((o) => ({
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: o.price,
      itemCondition: o.condition === 'neuve' ? 'https://schema.org/NewCondition' : 'https://schema.org/RefurbishedCondition',
      availability: o.availability === 'en-stock' ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder',
      url: abs(product.path),
    }));
  }
  return data;
}

export function articleSchema(article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: 'fr-FR',
    mainEntityOfPage: abs(`/conseils/${article.slug}/`),
    author: { '@id': `${SITE.url}/#organization` },
    publisher: { '@id': `${SITE.url}/#organization` },
    image: abs('/og-volteo.png'),
  };
}
