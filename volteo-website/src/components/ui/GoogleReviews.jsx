import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { SITE } from '../../data/site.js';

/**
 * Avis clients Google – intégration officielle.
 *
 * Source : Google Maps JavaScript API, bibliothèque « places » (classe Place, champ `reviews`).
 * - Les avis sont lus EN DIRECT chez Google, jamais recopiés ni stockés dans le site
 *   (conformément aux conditions de Google Maps Platform).
 * - Google renvoie au maximum 5 avis, choisis par Google.
 * - Chaque avis affiche le nom de l'auteur (lien vers son profil Google), sa note et son texte,
 *   avec la mention « Google Maps » exigée.
 * - Chargement uniquement quand la section devient visible, pour limiter les requêtes facturées.
 *
 * Sans clé API ni identifiant de lieu : simple lien vers la fiche Google (aucun avis affiché).
 */

const { listingName, listingUrl, apiKey, placeId } = SITE.google;
const CONFIGURED = Boolean(apiKey && placeId);

let mapsPromise = null;
function loadPlacesLibrary() {
  if (mapsPromise) return mapsPromise;
  mapsPromise = new Promise((resolve, reject) => {
    if (window.google?.maps?.importLibrary) {
      resolve(window.google.maps.importLibrary('places'));
      return;
    }
    const cb = '__volteoMapsReady';
    window[cb] = () => resolve(window.google.maps.importLibrary('places'));
    const s = document.createElement('script');
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&v=weekly&loading=async&language=fr&region=FR&callback=${cb}`;
    s.async = true;
    s.onerror = () => reject(new Error('Chargement de Google Maps impossible'));
    document.head.appendChild(s);
  });
  return mapsPromise;
}

async function fetchReviews() {
  const { Place } = await loadPlacesLibrary();
  const place = new Place({ id: placeId, requestedLanguage: 'fr' });
  await place.fetchFields({ fields: ['displayName', 'rating', 'userRatingCount', 'reviews', 'googleMapsURI'] });
  return {
    name: place.displayName || listingName,
    rating: place.rating ?? null,
    count: place.userRatingCount ?? null,
    url: place.googleMapsURI || listingUrl,
    reviews: (place.reviews || []).map((r, i) => ({
      key: `${r.publishTime?.valueOf?.() || i}-${i}`,
      rating: r.rating,
      text: r.text || '',
      when: r.relativePublishTimeDescription || '',
      author: r.authorAttribution?.displayName || 'Utilisateur Google',
      authorUrl: r.authorAttribution?.uri || null,
      photo: r.authorAttribution?.photoURI || null,
    })),
  };
}

const fmt = (n) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 }).format(n);

function Stars({ value, size = 16 }) {
  return (
    <span className="stars" role="img" aria-label={`Note : ${fmt(value)} sur 5`}>
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, value - i));
        return (
          <span key={i} className="stars__item" style={{ width: size, height: size }}>
            <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
              <path className="stars__empty" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
            </svg>
            <span className="stars__fill" style={{ width: `${fill * 100}%` }}>
              <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
                <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
              </svg>
            </span>
          </span>
        );
      })}
    </span>
  );
}

function ReviewCard({ r }) {
  const [open, setOpen] = useState(false);
  const long = r.text.length > 260;
  const Author = r.authorUrl ? 'a' : 'span';
  return (
    <article className="card review">
      <header className="review__head">
        {r.photo ? (
          <img className="review__avatar" src={r.photo} alt="" width="40" height="40" loading="lazy" referrerPolicy="no-referrer" />
        ) : (
          <span className="review__avatar review__avatar--initial" aria-hidden="true">{r.author.charAt(0)}</span>
        )}
        <div>
          <Author className="review__author" {...(r.authorUrl ? { href: r.authorUrl, target: '_blank', rel: 'noopener noreferrer' } : {})}>
            {r.author}
          </Author>
          <span className="review__when">{r.when}</span>
        </div>
      </header>
      <Stars value={r.rating} />
      {r.text && (
        <p className={`review__text${long && !open ? ' is-clamped' : ''}`}>{r.text}</p>
      )}
      {long && (
        <button type="button" className="review__more" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? 'Réduire' : 'Lire la suite'}
        </button>
      )}
    </article>
  );
}

export default function GoogleReviews({ headingLevel = 2, title = 'Ils nous ont fait confiance' }) {
  const H = `h${headingLevel}`;
  const ref = useRef(null);
  const [state, setState] = useState(CONFIGURED ? 'waiting' : 'off'); // off | waiting | loading | ready | error
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!CONFIGURED || state !== 'waiting' || !ref.current) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setState('loading');
        fetchReviews()
          .then((d) => { setData(d); setState(d.reviews.length || d.rating ? 'ready' : 'error'); })
          .catch(() => setState('error'));
      },
      { rootMargin: '300px' },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [state]);

  const allReviewsUrl = data?.url || listingUrl;
  const writeUrl = placeId ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}` : null;

  return (
    <section className="section section--white reviews" ref={ref} aria-labelledby="reviews-title">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <span className="eyebrow">Avis Google</span>
            <H id="reviews-title">{title}</H>
            <p className="lead" style={{ margin: 0 }}>Les avis laissés par nos clients sur notre fiche Google, affichés tels quels.</p>
          </div>
          {state === 'ready' && data.rating != null && (
            <div className="reviews__score" aria-label={`Note moyenne ${fmt(data.rating)} sur 5${data.count ? `, ${data.count} avis` : ''}`}>
              <strong className="tnum">{fmt(data.rating)}</strong>
              <div>
                <Stars value={data.rating} size={20} />
                {data.count != null && <span className="tnum">{data.count} avis sur Google</span>}
              </div>
            </div>
          )}
        </div>

        {(state === 'waiting' || state === 'loading') && (
          <div className="grid grid--3" aria-busy="true" aria-label="Chargement des avis Google">
            {[0, 1, 2].map((i) => <div key={i} className="card review review--skeleton" aria-hidden="true" />)}
          </div>
        )}

        {state === 'ready' && data.reviews.length > 0 && (
          <div className="grid grid--3">
            {data.reviews.map((r) => <ReviewCard key={r.key} r={r} />)}
          </div>
        )}

        {(state === 'off' || state === 'error') && (
          <div className="card reviews__cta">
            <span className="icon-chip"><Icon name="checkCircle" size={22} /></span>
            <div>
              <p className="reviews__cta-title">Consultez les avis de nos clients sur Google</p>
              <p className="reviews__cta-text">Notes et commentaires publiés directement par les clients sur la fiche Google « {listingName} ».</p>
            </div>
            <a className="btn btn--primary" href={listingUrl} target="_blank" rel="noopener noreferrer">
              Voir les avis sur Google <Icon name="arrowRight" size={18} />
            </a>
          </div>
        )}

        {state === 'ready' && (
          <div className="reviews__foot">
            <span className="reviews__attribution">Avis publiés sur Google Maps · fiche « {data.name} »</span>
            <span className="reviews__links">
              <a className="link-arrow" href={allReviewsUrl} target="_blank" rel="noopener noreferrer">Voir tous les avis sur Google <Icon name="arrowRight" size={16} /></a>
              {writeUrl && <a className="link-arrow" href={writeUrl} target="_blank" rel="noopener noreferrer">Laisser un avis</a>}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
