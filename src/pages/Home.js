import { useSelector } from 'react-redux';
import StatCard from '../components/StatCard';
import MatchCard from '../components/MatchCard';
import { selectAuth, selectLeagues, selectClubs, selectPlayers, selectMatchs } from '../store/selectors';
import { STATUS } from '../lib/utils';

export default function Home() {
  const { user } = useSelector(selectAuth);
  const leagues = useSelector(selectLeagues);
  const clubs = useSelector(selectClubs);
  const players = useSelector(selectPlayers);
  const matchs = useSelector(selectMatchs);

  const upcoming = matchs
    .filter((m) => m.status === STATUS.UPCOMING)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <>
      <header className="page-header">
        <div>
          <h1>Bonjour {user?.prenom}</h1>
          <p className="muted">Voici l’état actuel de la saison.</p>
        </div>
      </header>

      <section className="stats" aria-label="Tableau de bord">
        <StatCard label="Championnats" value={leagues.length} to="/leagues" />
        <StatCard label="Clubs" value={clubs.length} to="/clubs" />
        <StatCard label="Matchs à venir" value={upcoming.length} to="/matchs" />
        <StatCard label="Joueurs" value={players.length} to="/players" />
      </section>

      <h2>Les 5 prochains matchs</h2>
      {upcoming.length === 0 ? (
        <p className="empty">Aucun match n’est programmé. Ajoutez-en un depuis la page Matchs.</p>
      ) : (
        <div className="cards">
          {upcoming.slice(0, 5).map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </div>
      )}
    </>
  );
}
