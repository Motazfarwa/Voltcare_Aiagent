# HYBRVOLT – site web (frontend)

Vente, réparation/reconditionnement et remplacement de batteries hybrides, France entière.
React 18 + Vite 6 + React Router 7, **pré-rendu statique** (chaque page = HTML complet indexable par Google).
Projet **frontend uniquement**, indépendant du site Voltéo (aucun fichier partagé).

## Démarrer

```bash
npm install        # une seule fois
npm run dev        # développement → http://localhost:5174
npm run build      # production : pré-rendu + sitemap.xml + robots.txt → dist/
npm run preview    # version de production → http://localhost:4174
```

Ports dédiés (5174 / 4174) : HYBRVOLT peut tourner en même temps que Voltéo (5173 / 4173).

## Pages

| Page | URL |
|---|---|
| Accueil (besoins, recherche véhicule, auto-diagnostic) | `/` |
| Catalogue (recherche, puces constructeur, technologie, tri) | `/batteries-hybrides/` |
| Constructeur | `/batteries-hybrides/{constructeur}/` |
| Fiche batterie (onglets + configurateur de solution) | `/batteries-hybrides/{constructeur}/{modele}/` |
| Trouver ma batterie (tuiles pas à pas) | `/trouver-ma-batterie/` |
| Réparation / Remplacement / Diagnostic | `/reparation-batterie-hybride/`, `/remplacement-batterie-hybride/`, `/diagnostic-batterie-hybride/` |
| Devis (assistant 4 étapes, pré-remplissable) | `/devis/` |
| Guides, FAQ, À propos, Contact | `/guides/`, `/faq/`, `/a-propos/`, `/contact/` |
| Légal | `/mentions-legales/`, `/confidentialite/`, `/cgv/` |

## Structure

```
src/
├── data/        company.js (coordonnées, conditions, mentions), fleet.js (constructeurs, modèles, packs),
│                services.js, faq.js, guides.js, symptoms.js
├── lib/         finder.js (recherche), leads.js (envoi formulaires – démo), analytics.js (GTM)
├── seo/         Meta.jsx (balises head), ld.js (JSON-LD)
├── components/  layout/, ui/, catalog/, home/, forms/
├── pages/       une page par route (+ legal/)
└── styles/      tokens.css (identité), base, chrome, ui, pages
scripts/prerender.mjs   pré-rendu, 404.html, sitemap.xml, robots.txt
```

## À renseigner (rien n'a été inventé)

Toute donnée absente vaut `null` et s'affiche avec le repère **« À renseigner »**.

| Information | Fichier |
|---|---|
| Téléphone, e-mail, atelier, horaires | `src/data/company.js` → `contact` |
| Livraison, acheminement pour réparation, installation, paiement, reprise, délais | `company.js` → `terms` |
| Raison sociale, SIREN, RCS, TVA, hébergeur, médiateur | `company.js` → `legal` |
| Prix, garanties, stock, délais par batterie | `src/data/fleet.js` → `offers` |
| Histoire / équipe / habilitations | `src/pages/About.jsx` |
| Domaine, Google Tag Manager | `.env` (voir `.env.example`) |

Caractéristiques techniques : valeurs d'origine constructeur **indicatives**, signalées comme telles sur chaque fiche.
Compatibilité : toujours confirmée sur VIN ou référence avant commande.
Formulaires : validation complète, mais **aucun envoi** (mode démonstration affiché). Brancher une API dans `src/lib/leads.js`.

## SEO

HTML pré-rendu, titre/description/canonique/Open Graph uniques, JSON-LD (AutomotiveBusiness, WebSite, BreadcrumbList,
Product, Service, FAQPage, Article, ItemList), sitemap.xml et robots.txt générés, maillage interne constructeur ↔ fiche ↔ guides ↔ services.
Une offre `Product` n'est publiée en données structurées qu'avec un prix réel.

## Déploiement

`dist/` est un site statique. Servir `404.html` (statut 404) pour les URL inconnues.
