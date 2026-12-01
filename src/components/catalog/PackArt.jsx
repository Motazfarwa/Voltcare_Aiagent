/**
 * Schéma technique d'un pack batterie (vue de dessus, style plan coté).
 * Visuel original, léger, en attendant des photos réelles.
 */
export default function PackArt({ battery, small = false, label }) {
  const n = Math.min(battery.pack.modules || 24, small ? 16 : 34);
  const W = 300;
  const cell = (W - 40) / n;
  const desc = label || `Schéma du pack batterie ${battery.makerName} ${battery.model}`;
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={desc} preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
      <rect x="0" y="0" width="320" height="200" fill="#ffffff" />
      {!small && (
        <g stroke="#d6dae0" strokeWidth="1">
          {Array.from({ length: 9 }).map((_, i) => <path key={`v${i}`} d={`M${i * 40} 0V200`} />)}
          {Array.from({ length: 6 }).map((_, i) => <path key={`h${i}`} d={`M0 ${i * 40}H320`} />)}
        </g>
      )}
      {/* boîtier */}
      <rect x="10" y="48" width={W} height="104" fill="#eef0f2" stroke="#15171a" strokeWidth="2.5" />
      {/* modules */}
      {Array.from({ length: n }).map((_, i) => (
        <rect key={i} x={30 + i * cell + 1} y="62" width={cell - 2} height="76" fill={i % 2 ? '#ffffff' : '#e2e5e9'} stroke="#15171a" strokeWidth="1" />
      ))}
      {/* barre de liaison */}
      <path d={`M30 58H${30 + n * cell}`} stroke="#ff5a1f" strokeWidth="3" />
      {/* bornes */}
      <rect x="18" y="34" width="20" height="14" fill="#15171a" />
      <rect x={W - 18} y="34" width="20" height="14" fill="#15171a" />
      <text x="28" y="30" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="11" fill="#b93c0c">+</text>
      <text x={W - 8} y="30" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="11" fill="#15171a">−</text>
      {!small && (
        <>
          {/* cotes */}
          <path d={`M10 170H${W + 10}M10 165V175M${W + 10} 165V175`} stroke="#5d646e" strokeWidth="1" />
          <text x="160" y="190" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="10.5" fill="#5d646e">
            {battery.pack.modules ? `${battery.pack.modules} MODULES` : 'MODULES : À CONFIRMER'} · {battery.pack.volts || 'TENSION À CONFIRMER'}
          </text>
          <text x="12" y="20" fontFamily="'IBM Plex Mono', monospace" fontSize="10.5" fill="#15171a">
            {`${battery.makerName.toUpperCase()} ${battery.model.toUpperCase()} · ${battery.gen}`.slice(0, 44)}
          </text>
        </>
      )}
    </svg>
  );
}
