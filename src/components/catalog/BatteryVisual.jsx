import { useId } from 'react';

/**
 * Illustration vectorielle originale d'un pack batterie (vue en perspective douce).
 * Sert de visuel en attendant les photos réelles des produits.
 * Légère (quelques Ko), nette à toutes les tailles, sans requête réseau.
 */
export default function BatteryVisual({ product, compact = false }) {
  const uid = useId().replace(/:/g, '');
  const isLi = product.chemistryKeys.includes('li-ion') && !product.chemistryKeys.includes('nimh');
  const modules = Math.min(parseInt(product.specs.find((s) => s.label === 'Composition')?.value, 10) || 24, 40);
  const cols = Math.min(modules, compact ? 14 : 20);
  const cellW = 300 / cols;
  const voltage = product.specs.find((s) => s.label === 'Tension nominale')?.value;

  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={`Illustration de la ${product.name}`} preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`case-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24364f" />
          <stop offset="1" stopColor="#0e1a2b" />
        </linearGradient>
        <linearGradient id={`cell-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={isLi ? '#5fb7ad' : '#8a98aa'} />
          <stop offset="1" stopColor={isLi ? '#0b7a6e' : '#4d5b6d'} />
        </linearGradient>
      </defs>

      {/* ombre portée */}
      <ellipse cx="200" cy="252" rx="170" ry="14" fill="#0e1a2b" opacity="0.12" />

      {/* boîtier */}
      <rect x="34" y="70" width="332" height="170" rx="16" fill={`url(#case-${uid})`} />
      <rect x="34" y="70" width="332" height="22" rx="11" fill="#2d4260" opacity="0.6" />

      {/* modules */}
      {Array.from({ length: cols }).map((_, i) => (
        <rect key={i} x={50 + i * cellW + 1.5} y="100" width={cellW - 3} height="96" rx="3" fill={`url(#cell-${uid})`} />
      ))}
      <rect x="50" y="100" width="300" height="10" fill="#0e1a2b" opacity="0.25" />

      {/* bornes */}
      <rect x="64" y="56" width="26" height="18" rx="4" fill="#b8c2cf" />
      <rect x="310" y="56" width="26" height="18" rx="4" fill="#b8c2cf" />
      <circle cx="77" cy="63" r="4" fill="#e04f3c" />
      <circle cx="323" cy="63" r="4" fill="#0e1a2b" />

      {/* plaque d'identification */}
      <rect x="50" y="204" width="300" height="26" rx="6" fill="#f6f4ef" />
      <text x="62" y="222" fontFamily="'Manrope Variable', system-ui, sans-serif" fontSize="12.5" fontWeight="800" fill="#0e1a2b">
        {product.brandName.toUpperCase()} · {product.model.length > 26 ? `${product.model.slice(0, 25)}…` : product.model}
      </text>
      <text x="338" y="222" textAnchor="end" fontFamily="'Manrope Variable', system-ui, sans-serif" fontSize="11" fontWeight="700" fill="#0b7a6e">
        {voltage || (isLi ? 'Li-ion' : 'NiMH')}
      </text>

      {/* éclair Voltéo */}
      <path d="M200 28l-14 20h10l-4 14 16-22h-10l6-12z" fill="#d7f25c" />
    </svg>
  );
}
