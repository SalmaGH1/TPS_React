import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PageHeader from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';
import Missing from '../../components/Missing';
import { selectLeagues, selectLeaguesLoading, selectClubs, selectMatchs } from '../../store/selectors';
import { leagueStats } from '../../lib/stats';

export default function LeagueDetail() {
  const { id } = useParams();
  const leagues = useSelector(selectLeagues);
  const loading = useSelector(selectLeaguesLoading);
  const clubs = useSelector(selectClubs);
  const matchs = useSelector(selectMatchs);
  const league = leagues.find((l) => l.id === Number(id));

  if (!league) return <Missing what="championnat" backTo="/leagues" backLabel="Retour aux championnats" loading={loading} />;

  const stats = leagueStats(league.id, clubs, matchs);
  const leagueClubs = clubs.filter((c) => c.leagueId === league.id);

  return (
    <>
      <PageHeader title={league.name} backTo="/leagues" backLabel="Championnats" />
      <section className="stats">
        <StatCard label="Matchs" value={stats.matchs} />
        <StatCard label="Clubs" value={stats.clubs} />
      </section>
      <dl className="facts facts-wide">
        <div><dt>Nom</dt><dd>{league.name}</dd></div>
        <div><dt>Pays</dt><dd>{league.country}</dd></div>
        <div><dt>Saison</dt><dd>{league.season}</dd></div>
        <div><dt>Année</dt><dd>{league.year}</dd></div>
        <div><dt>Statut</dt><dd><StatusBadge status={league.status} /></dd></div>
      </dl>
      <h2>Clubs du championnat</h2>
      {leagueClubs.length === 0 ? (
        <p className="empty">Aucun club n’est encore rattaché à ce championnat.</p>
      ) : (
        <ul className="link-list">
          {leagueClubs.map((c) => (
            <li key={c.id}><Link to={`/clubs/${c.id}`}>{c.name}</Link></li>
          ))}
        </ul>
      )}
      <div className="card-actions">
        <Link className="btn" to={`/leagues/${league.id}/edit`}>Modifier ce championnat</Link>
      </div>
    </>
  );
}
