import { Link } from 'react-router';
import Glyph from '../ui/Glyph.jsx';

const NEEDS = [
  {
    verb: 'Acheter',
    title: 'Une batterie neuve ou reconditionnée',
    text: 'Packs pour Toyota, Lexus, Honda, Peugeot, Citroën / DS et Porsche, identifiés à la référence près.',
    to: '/batteries-hybrides/',
    icon: 'cart',
    cta: 'Voir le catalogue',
  },
  {
    verb: 'Réparer',
    title: 'Ma batterie d’origine',
    text: 'Test module par module, remplacement des éléments faibles, rééquilibrage complet du pack.',
    to: '/reparation-batterie-hybride/',
    icon: 'wrench',
    cta: 'La réparation',
  },
  {
    verb: 'Remplacer',
    title: 'Et faire installer',
    text: 'Dépose et pose par un technicien habilité haute tension, contrôle du système et essai.',
    to: '/remplacement-batterie-hybride/',
    icon: 'swap',
    cta: 'Le remplacement',
  },
];

/** Trois entrées par besoin : le parcours HYBRVOLT commence par ce que le client veut faire. */
export default function NeedTiles() {
  return (
    <div className="needs">
      {NEEDS.map((n) => (
        <Link key={n.verb} to={n.to} className="need">
          <span className="need__icon"><Glyph name={n.icon} size={22} /></span>
          <span className="need__verb">{n.verb}</span>
          <h3>{n.title}</h3>
          <p>{n.text}</p>
          <span className="need__go">{n.cta} <Glyph name="arrow" size={18} /></span>
        </Link>
      ))}
    </div>
  );
}
