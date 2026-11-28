import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import Avatar from '../../components/Avatar';
import Missing from '../../components/Missing';
import { selectPlayers, selectClubs, selectMatchs } from '../../store/selectors';
import { playerStats } from '../../lib/stats';

export default function PlayerDetail() {
  const { id } = useParams();
  const players = useSelector(selectPlayers);
  const clubs = useSelector(selectClubs);
  const matchs = useSelector(selectMatchs);
  const player = players.find((p) => p.id === Number(id));

  if (!player) return <Missing what="joueur" backTo="/players" backLabel="Retour aux joueurs" />;

  const stats = playerStats(player, matchs);
  const club = clubs.find((c) => c.id === player.clubId);

  return (
    <>
      <PageHeader title={player.name} backTo="/players" backLabel="Joueurs" />
      <section className="stats">
        <StatCard label="Matchs joués" value={stats.played} />
        <StatCard label="Buts" value={stats.goals} />
      </section>
      <div className="identity">
        <Avatar src={player.photo} name={player.name} size={112} />
        <dl className="facts">
          <div><dt>Nom</dt><dd>{player.name}</dd></div>
          <div><dt>Pays d’origine</dt><dd>{player.country || '—'}</dd></div>
          <div><dt>Âge</dt><dd>{player.age} ans</dd></div>
          <div><dt>Club</dt><dd>{club ? <Link to={`/clubs/${club.id}`}>{club.name}</Link> : '—'}</dd></div>
          <div><dt>Poste</dt><dd>{player.position}</dd></div>
          <div><dt>Numéro</dt><dd>{player.number}</dd></div>
        </dl>
      </div>
      <div className="card-actions">
        <Link className="btn" to={`/players/${player.id}/edit`}>Modifier ce joueur</Link>
      </div>
    </>
  );
}
