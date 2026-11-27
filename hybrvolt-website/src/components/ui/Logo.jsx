/**
 * Logo HYBRVOLT.
 * Monogramme : un « H » dont la barre centrale devient un éclair, dans un carré à coin coupé
 * (rappel des étiquettes « haute tension »). Mot-symbole en capitales condensées,
 * « VOLT » en orange signal.
 */
export function Mark({ size = 36, dark = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M0 0h30l10 10v30H0z" fill={dark ? '#ff5a1f' : '#15171a'} />
      <path d="M9 9h5v8.5l5.5-3.2-2.6 5.3H26V9h5v22h-5v-8.6l-5.4 3.1 2.5-5.1H14V31H9z" fill={dark ? '#15171a' : '#ff5a1f'} />
    </svg>
  );
}

export default function Logo({ dark = false, height = 34 }) {
  const ink = dark ? '#ffffff' : '#15171a';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }} aria-label="HYBRVOLT" role="img">
      <Mark size={height} dark={dark} />
      <svg height={height * 0.62} viewBox="0 0 132 26" aria-hidden="true" style={{ width: 'auto', overflow: 'visible' }}>
        <text
          x="0"
          y="22"
          style={{ fontFamily: "'Archivo Variable', 'Arial Narrow', Arial, sans-serif", fontStretch: '72%', fontWeight: 900, fontSize: 28, letterSpacing: '0.01em' }}
          fill={ink}
        >
          HYBR<tspan fill="#ff5a1f">VOLT</tspan>
        </text>
      </svg>
    </span>
  );
}
