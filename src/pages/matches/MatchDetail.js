import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PageHeader from '../../components/PageHeader';
import StatusBadge from '../../components/StatusBadge';
import Avatar from '../../components/Avatar';
import Missing from '../../components/Missing';
import { selectMatchs, selectClubs, selectLeagues, selectPlayers } from '../../store/selectors';
import { formatDate, STATUS } from '../../lib/utils';
import { winnerId } from '../../lib/stats';

function Side({ title, club, score, scorers, players }) {
  const names = scorers.map((id) => players.find((p) => p.id === id)?.name).filter(Boolean);
  return (
    <section className="side">
      <h2>{title}</h2>
      <div className="side-head">
        <Avatar src={club?.logo} name={club?.name} size={56} round={false} />
        <div>
          <p className="side-name">{club ? <Link to={`/clubs/${club.id}`}>{club.name}</Link> : '—'}</p>
          <p className="side-score">{score}</p>
        </div>
      </div>
      <p className="muted">Buteurs</p>
      {names.length === 0 ? <p>Aucun but</p> : <ul>{names.map((n, i) => <li key={i}>{n}</li>)}</ul>}
    </section>
  );
}

export default function MatchDetail() {
  const { id } = useParams();
  const match = useSelector(selectMatchs).find((m) => m.id === Number(id));
  const clubs = useSelector(selectClubs);
  const leagues = useSelector(selectLeagues);
  const players = useSelector(selectPlayers);

  if (!match) return <Missing what="match" backTo="/matchs" backLabel="Retour aux matchs" />;

  const home = clubs.find((c) => c.id === match.homeClubId);
  const away = clubs.find((c) => c.id === match.awayClubId);
  const league = leagues.find((l) => l.id === match.leagueId);
  const upcoming = match.status === STATUS.UPCOMING;
  const w = winnerId(match);
  const winnerLabel = w === null ? 'Pas encore connu' : w === 'draw' ? 'Match nul' : clubs.find((c) => c.id === w)?.name;

  return (
    <>
      <PageHeader title={`${home?.name ?? '—'} contre ${away?.name ?? '—'}`} backTo="/matchs" backLabel="Matchs" />
      <dl className="facts facts-wide">
        <div><dt>Club gagnant</dt><dd>{winnerLabel}</dd></div>
        <div><dt>Championnat</dt><dd>{league?.name ?? '—'}</dd></div>
        <div><dt>Pays</dt><dd>{league?.country ?? '—'}</dd></div>
        <div><dt>Date</dt><dd>{formatDate(match.date)}</dd></div>
        <div><dt>Stade</dt><dd>{match.stadium || '—'}</dd></div>
        <div><dt>Durée jouée</dt><dd>{upcoming ? 0 : match.duration ?? 0} min</dd></div>
        <div><dt>Statut</dt><dd><StatusBadge status={match.status} /></dd></div>
      </dl>
      <div className="grid-2">
        <Side title="Club à domicile" club={home} score={upcoming ? 0 : match.homeScore ?? 0} scorers={upcoming ? [] : match.homeScorers || []} players={players} />
        <Side title="Club à l’extérieur" club={away} score={upcoming ? 0 : match.awayScore ?? 0} scorers={upcoming ? [] : match.awayScorers || []} players={players} />
      </div>
      <div className="card-actions">
        <Link className="btn" to={`/matchs/${match.id}/edit`}>Modifier ce match</Link>
      </div>
    </>
  );
}
