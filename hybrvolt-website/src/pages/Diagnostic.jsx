import { Link } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail, ldService } from '../seo/ld.js';
import PageHead from '../components/ui/PageHead.jsx';
import Glyph from '../components/ui/Glyph.jsx';
import QuoteStrip from '../components/ui/QuoteStrip.jsx';
import SymptomChecker from '../components/home/SymptomChecker.jsx';
import { quoteHref } from '../lib/finder.js';

const TRAIL = [['Accueil', '/'], ['Diagnostic de batterie hybride', '/diagnostic-batterie-hybride/']];

export default function Diagnostic() {
  return (
    <>
      <Meta
        title="Diagnostic de batterie hybride : testez vos symptômes"
        description="Voyant du système hybride, surconsommation, perte de puissance ? Évaluez vos symptômes en 30 secondes puis demandez un diagnostic de batterie hybride HYBRVOLT."
        path="/diagnostic-batterie-hybride/"
        schema={[ldTrail(TRAIL), ldService('Diagnostic de batterie hybride', 'Lecture des codes défaut et mesure des modules pour déterminer si la batterie de traction doit être réparée ou remplacée.', '/diagnostic-batterie-hybride/')]}
      />
      <PageHead trail={TRAIL} kicker="Auto-évaluation" title="Diagnostic de batterie hybride" intro="Commencez par cocher ce que vous constatez. L’orientation est indicative : un diagnostic sur le véhicule reste indispensable pour conclure." />

      <section className="band band--dark" aria-label="Évaluation des symptômes">
        <div className="wrap"><SymptomChecker headingLevel={2} /></div>
      </section>

      <section className="band" aria-labelledby="dg-h">
        <div className="wrap split">
          <div>
            <span className="kicker">Le diagnostic professionnel</span>
            <h2 id="dg-h">Ce que l’on mesure</h2>
            <p>Un symptôme peut avoir plusieurs causes. Le diagnostic distingue une batterie fatiguée d’un capteur, d’un ventilateur ou d’une batterie 12 V défaillante.</p>
            <Link className="btn btn--signal" to={quoteHref({ besoin: 'diagnostic' })}>Demander un diagnostic</Link>
          </div>
          <ul className="facts-list">
            <li><Glyph name="gauge" /><div><strong>Codes défaut</strong><span>Lecture des codes enregistrés par le calculateur hybride.</span></div></li>
            <li><Glyph name="bolt" /><div><strong>Tensions des blocs</strong><span>Comparaison des modules entre eux, au repos et sous charge.</span></div></li>
            <li><Glyph name="alert" /><div><strong>Températures et ventilation</strong><span>Contrôle des capteurs et du flux d’air de refroidissement.</span></div></li>
            <li><Glyph name="check" /><div><strong>Recommandation</strong><span>Réparation, remplacement ou simple entretien, argumenté.</span></div></li>
          </ul>
        </div>
      </section>

      <QuoteStrip title="Un doute sur votre batterie ?" href={quoteHref({ besoin: 'diagnostic' })} />
    </>
  );
}
