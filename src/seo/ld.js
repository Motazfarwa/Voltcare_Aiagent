import { COMPANY } from '../data/company.js';

/** Données structurées Schema.org (JSON-LD). */
const u = (p) => COMPANY.url + p;

export function ldBusiness() {
  const o = {
    '@context': 'https://schema.org',
    '@type': 'AutomotiveBusiness',
    '@id': u('/#entreprise'),
    name: COMPANY.name,
    url: COMPANY.url,
    logo: u('/hybrvolt-mark.svg'),
    image: u('/hybrvolt-share.png'),
    areaServed: { '@type': 'Country', name: 'France' },
    makesOffer: [
      'Vente de batteries hybrides',
      'Réparation et reconditionnement de batteries hybrides',
      'Remplacement et installation de batteries hybrides',
    ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  };
  // Coordonnées publiées uniquement si elles sont renseignées.
  const c = COMPANY.contact;
  if (c.phone) o.telephone = c.phone;
  if (c.email) o.email = c.email;
  if (c.workshop) o.address = { '@type': 'PostalAddress', streetAddress: c.workshop.street, postalCode: c.workshop.postalCode, addressLocality: c.workshop.city, addressCountry: 'FR' };
  if (COMPANY.legal.companyName) o.legalName = COMPANY.legal.companyName;
  return o;
}

export function ldWebsite() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: COMPANY.name,
    url: COMPANY.url,
    inLanguage: 'fr-FR',
    publisher: { '@id': u('/#entreprise') },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: u('/batteries-hybrides/?recherche={q}') },
      'query-input': 'required name=q',
    },
  };
}

export function ldTrail(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: u(path) })),
  };
}

export function ldFaq(list) {
  const items = list.filter((f) => !f.tbd);
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function ldBattery(b) {
  const o = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: b.title,
    description: `Batterie de traction ${b.pack.chem} pour ${b.makerName} ${b.model} (${b.gen}, ${b.years[0]}–${b.years[1]}) : vente, réparation ou remplacement.`,
    image: u('/hybrvolt-share.png'),
    brand: { '@type': 'Brand', name: COMPANY.name },
    category: 'Batterie de traction pour véhicule hybride',
  };
  // Une offre n'est publiée que si un prix réel existe.
  const priced = [['neuve', 'NewCondition'], ['reconditionnee', 'RefurbishedCondition']]
    .filter(([k]) => typeof b.offers[k].price === 'number')
    .map(([k, cond]) => ({ '@type': 'Offer', price: b.offers[k].price, priceCurrency: 'EUR', itemCondition: `https://schema.org/${cond}`, url: u(b.url) }));
  if (priced.length) o.offers = priced;
  return o;
}

export function ldService(name, description, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: { '@id': u('/#entreprise') },
    areaServed: { '@type': 'Country', name: 'France' },
    url: u(path),
  };
}

export function ldArticle(g) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.excerpt,
    datePublished: g.date,
    dateModified: g.date,
    inLanguage: 'fr-FR',
    image: u('/hybrvolt-share.png'),
    author: { '@id': u('/#entreprise') },
    publisher: { '@id': u('/#entreprise') },
    mainEntityOfPage: u(`/guides/${g.slug}/`),
  };
}
