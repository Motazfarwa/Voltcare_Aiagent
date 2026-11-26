/**
 * Logo Voltéo : un monogramme « V » dont la barre droite devient un éclair,
 * suivi du nom. Le « é » est rendu dans la couleur d'accent.
 */
export default function Logo({ inverted = false, height = 30 }) {
  const ink = inverted ? '#ffffff' : '#0e1a2b';
  return (
    <svg height={height} viewBox="0 0 150 34" role="img" aria-label="Voltéo" style={{ width: 'auto' }}>
      <rect x="0" y="1" width="32" height="32" rx="9" fill={inverted ? '#d7f25c' : '#0e1a2b'} />
      <path d="M8 9l6.5 16h2.2L19 19.6h-3.6L20 9h-3.4l-3 8.3L10.8 9z" fill={inverted ? '#0e1a2b' : '#d7f25c'} />
      <text
        x="42"
        y="25"
        fill={ink}
        fontFamily="'Manrope Variable', 'Segoe UI', system-ui, sans-serif"
        fontSize="22"
        fontWeight="800"
        letterSpacing="-0.6"
      >
        Volt<tspan fill={inverted ? '#d7f25c' : '#0b7a6e'}>é</tspan>o
      </text>
    </svg>
  );
}
