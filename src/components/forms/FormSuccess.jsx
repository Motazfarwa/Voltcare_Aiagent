import Icon from '../ui/Icon.jsx';
import { Notice } from '../ui/Pending.jsx';

/**
 * Confirmation après envoi. Tant qu'aucun backend n'est branché (delivered = false),
 * elle indique clairement que la demande n'a PAS été transmise.
 */
export default function FormSuccess({ result, title, summary, onReset }) {
  const delivered = result?.delivered;
  return (
    <div className="form-success" role="status" aria-live="polite" tabIndex={-1}>
      <h3>
        <Icon name="checkCircle" size={24} /> {title}
      </h3>
      {summary && <p>{summary}</p>}
      {delivered && result.reference && (
        <p>
          Référence de votre demande : <strong>{result.reference}</strong>
        </p>
      )}
      {!delivered && result?.error && (
        <Notice>
          <p>
            <strong>La demande n’a pas pu être transmise :</strong> {result.error}
          </p>
        </Notice>
      )}
      {!delivered && !result?.error && (
        <Notice>
          <p>
            <strong>Mode démonstration :</strong> le formulaire est valide, mais aucune donnée n’a été transmise. L’envoi réel sera activé lors du
            branchement du service de traitement des demandes.
          </p>
        </Notice>
      )}
      <p style={{ marginTop: 16, marginBottom: 0 }}>
        <button type="button" className="btn btn--secondary btn--sm" onClick={onReset}>
          Faire une nouvelle demande
        </button>
      </p>
    </div>
  );
}
