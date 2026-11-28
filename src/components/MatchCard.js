import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiEdit2, FiEye } from 'react-icons/fi';
import Avatar from './Avatar';
import StatusBadge from './StatusBadge';
import { selectClubs, selectLeagues } from '../store/selectors';
import { formatDate, STATUS } from '../lib/utils';

// Carte "tableau d'affichage" utilisée dans l'accueil et la liste des matchs
export default function MatchCard({ match }) {
  const clubs = useSelector(selectClubs);
  const leagues = useSelector(selectLeagues);
  const home = clubs.find((c) => c.id === match.homeClubId);
  const away = clubs.find((c) => c.id === match.awayClubId);
  const league = leagues.find((l) => l.id === match.leagueId);
  const done = match.status === STATUS.DONE;

  return (
    <article className="card match-card">
      <div className="match-meta">
        <span>{league?.name ?? 'Championnat inconnu'}</span>
        <StatusBadge status={match.status} />
      </div>
      <div className="scoreboard">
        <div className="team">
          <Avatar src={home?.logo} name={home?.name} size={44} round={false} />
          <span>{home?.name ?? '—'}</span>
        </div>
        <div className="score" aria-label={done ? `Score ${match.homeScore} à ${match.awayScore}` : 'Match à jouer'}>
          {done ? (
            <>
              <b>{match.homeScore ?? 0}</b>
              <i>–</i>
              <b>{match.awayScore ?? 0}</b>
            </>
          ) : (
            <span className="vs">vs</span>
          )}
        </div>
        <div className="team">
          <Avatar src={away?.logo} name={away?.name} size={44} round={false} />
          <span>{away?.name ?? '—'}</span>
        </div>
      </div>
      <p className="muted match-date">{formatDate(match.date)}</p>
      <div className="card-actions">
        <Link className="btn btn-quiet" to={`/matchs/${match.id}/edit`}><FiEdit2 aria-hidden /> Modifier</Link>
        <Link className="btn" to={`/matchs/${match.id}`}><FiEye aria-hidden /> Détails</Link>
      </div>
    </article>
  );
}
