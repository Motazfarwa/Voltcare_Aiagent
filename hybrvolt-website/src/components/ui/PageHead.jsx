import Trail from './Trail.jsx';

/** En-tête de page intérieure : fil d'Ariane, kicker, H1, introduction. */
export default function PageHead({ trail, kicker, title, intro, dark = false, children }) {
  return (
    <header className={`page-head${dark ? ' dark-head' : ''}`}>
      <div className="wrap">
        <Trail items={trail} />
        {kicker && <span className="kicker" style={{ marginTop: 26 }}>{kicker}</span>}
        <h1 style={kicker ? { marginTop: 0 } : undefined}>{title}</h1>
        {intro && <p className="intro">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
