/**
 * Illustration d'accueil : silhouette de véhicule hybride en trait, pack de traction mis en évidence,
 * annotations techniques. Dessin original.
 */
export default function HeroArt() {
  const mono = "'IBM Plex Mono', ui-monospace, monospace";
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="Schéma d'un véhicule hybride montrant l'emplacement de la batterie de traction sous la banquette arrière">
      <defs>
        <pattern id="hv-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#d6dae0" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="560" height="380" fill="url(#hv-grid)" />
      {/* carrosserie */}
      <path
        d="M40 250 L64 206 Q78 186 104 182 L190 172 Q236 128 300 122 L382 122 Q430 124 466 170 L506 182 Q528 188 530 214 L532 250 Z"
        fill="#ffffff"
        stroke="#15171a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M206 172 Q244 140 298 136 L330 136 L330 174 Z M344 136 L384 136 Q418 140 446 172 L344 174 Z" fill="#eef0f2" stroke="#15171a" strokeWidth="2" />
      <path d="M40 250 H532" stroke="#15171a" strokeWidth="3" />
      {/* roues */}
      {[136, 432].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="252" r="40" fill="#15171a" />
          <circle cx={cx} cy="252" r="17" fill="#eef0f2" stroke="#15171a" strokeWidth="2" />
        </g>
      ))}
      {/* moteur thermique + électrique (avant) */}
      <rect x="70" y="200" width="70" height="34" fill="none" stroke="#5d646e" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="105" y="222" textAnchor="middle" fontFamily={mono} fontSize="10" fill="#5d646e">MOTEURS</text>
      {/* câbles haute tension */}
      <path d="M140 228 H300" stroke="#ff5a1f" strokeWidth="3" strokeDasharray="7 5" />
      {/* pack de traction */}
      <rect x="300" y="198" width="104" height="38" fill="#ff5a1f" stroke="#15171a" strokeWidth="2.5" />
      {Array.from({ length: 10 }).map((_, i) => (
        <path key={i} d={`M${309 + i * 9.6} 204 V230`} stroke="#15171a" strokeWidth="1.2" />
      ))}
      {/* annotations */}
      <path d="M352 198 V96 H452" fill="none" stroke="#15171a" strokeWidth="1.5" />
      <circle cx="352" cy="198" r="4" fill="#15171a" />
      <text x="458" y="92" fontFamily={mono} fontSize="12" fontWeight="500" fill="#15171a">PACK DE TRACTION</text>
      <text x="458" y="108" fontFamily={mono} fontSize="11" fill="#5d646e">NiMH / Li-ion</text>
      <text x="458" y="122" fontFamily={mono} fontSize="11" fill="#5d646e">100 → 300 V</text>
      <path d="M220 228 V316 H120" fill="none" stroke="#15171a" strokeWidth="1.5" />
      <circle cx="220" cy="228" r="4" fill="#ff5a1f" stroke="#15171a" strokeWidth="1.5" />
      <text x="40" y="336" fontFamily={mono} fontSize="12" fontWeight="500" fill="#15171a">CIRCUIT HAUTE TENSION</text>
      <text x="40" y="352" fontFamily={mono} fontSize="11" fill="#5d646e">intervention habilitée uniquement</text>
      {/* étiquette danger */}
      <g transform="translate(486 300)">
        <path d="M22 0 L44 38 H0 Z" fill="#ff5a1f" stroke="#15171a" strokeWidth="2" />
        <path d="M24 10 L16 26 H23 L20 34 L29 20 H22 Z" fill="#15171a" />
      </g>
    </svg>
  );
}
