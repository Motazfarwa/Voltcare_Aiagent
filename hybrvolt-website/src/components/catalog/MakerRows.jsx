import { Link } from 'react-router';
import Glyph from '../ui/Glyph.jsx';
import { MAKERS } from '../../data/fleet.js';

/** Liste typographique des constructeurs (grands noms condensés, modèles en clair). */
export default function MakerRows() {
  return (
    <div className="makers">
      {MAKERS.map((m) => {
        const packs = m.models.filter((md) => md.pack).length;
        return (
          <Link key={m.slug} className="maker-row" to={`/batteries-hybrides/${m.slug}/`}>
            <span className="maker-row__name">{m.name}</span>
            <span className="maker-row__models">{m.models.map((md) => md.name).join(' · ')}</span>
            <span className="maker-row__count">
              <span><b className="num">{packs}</b> fiche{packs > 1 ? 's' : ''}</span>
              <Glyph name="arrow" size={22} />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
