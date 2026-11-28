import { Link } from 'react-router-dom';
import { FiEdit2, FiEye } from 'react-icons/fi';
import Avatar from './Avatar';

export default function PlayerCard({ player }) {
  return (
    <article className="card player-card">
      <div className="player-top">
        <Avatar src={player.photo} name={player.name} size={64} />
        <span className="jersey" title="Numéro de maillot">{player.number}</span>
      </div>
      <h3>{player.name}</h3>
      <p className="muted">{player.position}</p>
      <div className="card-actions">
        <Link className="btn btn-quiet" to={`/players/${player.id}/edit`}><FiEdit2 aria-hidden /> Modifier</Link>
        <Link className="btn" to={`/players/${player.id}`}><FiEye aria-hidden /> Détails</Link>
      </div>
    </article>
  );
}
