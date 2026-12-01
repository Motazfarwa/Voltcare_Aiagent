# Voltéo – site web (frontend)

Site vitrine et catalogue de batteries hybrides pour le marché français.
React 18 + Vite 6 + React Router 7, **pré-rendu statique** : chaque page est générée en HTML complet pour l'indexation Google.

> Projet **frontend uniquement** : aucun backend ni base de données. Les formulaires valident les saisies mais **ne transmettent rien** (mode démonstration clairement affiché).

## Démarrer

```bash
npm install
npm run dev        # développement → http://localhost:5173
npm run build      # build de production + pré-rendu + sitemap.xml + robots.txt → dossier dist/
npm run preview    # sert la version de production → http://localhost:4173
```

Node.js 20 minimum.

## Structure

```
volteo-website/
├── index.html                 Gabarit HTML (balises <!--head--> et <!--app--> remplies au pré-rendu)
├── public/                    Favicon, logo, image de partage (og-volteo.png)
├── scripts/prerender.mjs      Pré-rendu de toutes les URL + sitemap.xml + robots.txt + 404.html
└── src/
    ├── main.jsx               Point d'entrée navigateur (hydratation)
    ├── entry-server.jsx       Rendu serveur utilisé par le pré-rendu
    ├── App.jsx                Routes
    ├── routes.js              Liste des URL publiques (pré-rendu + sitemap)
    ├── data/                  ★ Données métier : site.js, brands.js, vehicles.js, products.js, faq.js, services.js, articles.js
    ├── lib/                   catalog.js (recherche/filtres), leads.js (envoi formulaires), analytics.js (GTM)
    ├── seo/                   Seo.jsx (balises head), schema.js (données structurées JSON-LD)
    ├── components/            layout/, ui/, catalog/, forms/
    ├── pages/                 Une page par route (+ legal/)
    ├── styles/                tokens.css (identité), base, layout, components, pages
    └── assets/                Photos réelles à venir
```

## URL

| Page | URL |
|---|---|
| Accueil | `/` |
| Catalogue (recherche, filtres, tri) | `/batterie-hybride/` |
| Page marque | `/batterie-hybride/{marque}/` |
| Fiche batterie | `/batterie-hybride/{marque}/{modele}/` |
| Services | `/services/` |
| Devis (pré-remplissable : `?vehicule=&annee=&produit=`) | `/devis/` |
| Conseils / article | `/conseils/`, `/conseils/{slug}/` |
| FAQ, À propos, Contact | `/faq/`, `/a-propos/`, `/contact/` |
| Légal | `/mentions-legales/`, `/politique-de-confidentialite/`, `/cgv/` |

## Informations à compléter (rien n'a été inventé)

Toute donnée commerciale absente vaut `null` et s'affiche avec un repère jaune **« À compléter »**.

| Quoi | Où |
|---|---|
| Téléphone, e-mail, adresse, horaires | `src/data/site.js` → `contact` |
| Livraison, retrait, paiement, échange standard, pose | `src/data/site.js` → `commerce` |
| Raison sociale, SIRET, RCS, TVA, hébergeur, médiateur | `src/data/site.js` → `legal` |
| Prix, garantie, disponibilité par batterie | `src/data/products.js` → `offers` (`price` en nombre, ex. `990`) |
| Références constructeur, poids, photos | `src/data/products.js` |
| Services confirmés | `src/data/services.js` → `confirmed: true` |
| Histoire de l'entreprise | `src/pages/About.jsx` |
| Domaine définitif | variable `VITE_SITE_URL` (voir `.env.example`) |

**Caractéristiques techniques** : valeurs d'origine constructeur indicatives (`specsVerified: false`), affichées avec un avertissement. À vérifier sur la référence de chaque pièce.
**Compatibilité** : l'association véhicule ↔ fiche n'est pas une compatibilité garantie ; le site exige toujours une vérification sur VIN/référence.

Dès qu'un prix réel est renseigné, la fiche affiche le prix et les données structurées `Product` reçoivent automatiquement une `Offer` (éligibilité aux résultats enrichis Google).

## SEO intégré

- HTML complet pré-rendu pour chaque page (contenu lisible sans JavaScript).
- `<title>`, meta description, canonique, robots, Open Graph et Twitter uniques par page.
- Données structurées : Organization, WebSite (+ SearchAction), BreadcrumbList, Product, ItemList, FAQPage, BlogPosting.
- `sitemap.xml` et `robots.txt` générés à chaque build à partir des données.
- Un seul H1 par page, hiérarchie H2/H3, fil d'Ariane, maillage interne marque ↔ fiche ↔ conseils.
- Police auto-hébergée et préchargée, illustrations SVG légères, aucune requête externe.

**Ajouter du contenu** : une nouvelle batterie dans `products.js` (et le véhicule dans `vehicles.js`) ou un article dans `articles.js` crée automatiquement la page, ses métadonnées, son JSON-LD et son entrée dans le sitemap.

## Avis Google

Composant `src/components/ui/GoogleReviews.jsx`, affiché sur l'accueil et la page À propos.

- **Sans configuration** : lien « Voir les avis sur Google » vers la fiche Auto Hylec Center (aucun avis recopié).
- **Avec `VITE_GOOGLE_MAPS_API_KEY` + `VITE_GOOGLE_PLACE_ID`** : jusqu'à 5 avis chargés en direct depuis l'API Google Places
  (nom de l'auteur, note, texte, date), note moyenne, nombre d'avis, mention Google Maps, liens « Voir tous les avis » et « Laisser un avis ».
  Les avis ne sont jamais stockés dans le site (conditions Google Maps Platform). Chargement uniquement quand la section devient visible.
- Coût : le champ `reviews` relève du niveau tarifaire Places « Enterprise + Atmosphere » (facturation Google Cloud requise).
  Vérifier la grille et le quota gratuit en vigueur avant activation. Restreindre la clé au domaine du site.

## Suivi Google (GA4 / Google Ads)

Renseigner `VITE_GTM_ID` dans `.env`. Tant qu'il est vide, **aucun script Google n'est chargé**.
Le Consent Mode v2 est initialisé à « refusé » : il faudra ajouter une solution de gestion du consentement (CMP) conforme CNIL.
Événements déjà envoyés dans `dataLayer` : `generate_lead` (devis/contact), `vehicle_selected`, `phone_click`, `quote_cta`.

## Brancher un backend plus tard

- Formulaires : remplacer le corps de `submitLead()` dans `src/lib/leads.js` par un `fetch()` vers l'API.
- Catalogue : remplacer les fonctions de `src/lib/catalog.js` / `src/data/*.js` par des appels API (mêmes signatures).

## Déploiement

Le dossier `dist/` est un site statique (Netlify, Vercel, OVH, Nginx…). Configurer l'hébergeur pour servir `404.html` sur les URL inconnues, avec un vrai statut HTTP 404.
