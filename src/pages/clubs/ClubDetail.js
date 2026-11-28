import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import Avatar from '../../components/Avatar';
import PlayerCard from '../../components/PlayerCard';
import Missing from '../../components/Missing';
import { selectClubs, selectLeagues, selectPlayers, selectMatchs } from '../../store/selectors';
import { clubStats } from '../../lib/stats';

export default function ClubDetail() {
  const { id } = useParams();
  const clubs = useSelector(selectClubs);
  const leagues = useSelector(selectLeagues);
  const players = useSelector(selectPlayers);
  const matchs = useSelector(selectMatchs);
  const club = clubs.find((c) => c.id === Number(id));

  if (!club) return <Missing what="club" backTo="/clubs" backLabel="Retour aux clubs" />;

  const stats = clubStats(club.id, players, matchs);
  const league = leagues.find((l) => l.id === club.leagueId);
  const squad = players.filter((p) => p.clubId === club.id);

  return (
    <>
      <PageHeader title={club.name} backTo="/clubs" backLabel="Clubs" />
      <section className="stats">
        <StatCard label="Joueurs" value={stats.players} />
        <StatCard label="Matchs joués" value={stats.played} />
        <StatCard label="Matchs gagnés" value={stats.won} />
      </section>

      <div className="identity">
        <Avatar src={club.logo} name={club.name} size={96} round={false} />
        <dl className="facts">
          <div><dt>Nom</dt><dd>{club.name} ({club.abbreviation || '—'})</dd></div>
          <div><dt>Pays</dt><dd>{club.country}</dd></div>
          <div><dt>Ville</dt><dd>{club.city || '—'}</dd></div>
          <div>
            <dt>Championnat</dt>
            <dd>{league ? <Link to={`/leagues/${league.id}`}>{league.name}</Link> : '—'}</dd>
          </div>
        </dl>
      </div>

      <h2>Effectif</h2>
      {squad.length === 0 ? (
        <p className="empty">Ce club n’a pas encore de joueurs.</p>
      ) : (
        <div className="cards">{squad.map((p) => <PlayerCard key={p.id} player={p} />)}</div>
      )}
      <div className="card-actions">
        <Link className="btn" to={`/clubs/${club.id}/edit`}>Modifier ce club</Link>
      </div>
    </>
  );
}
