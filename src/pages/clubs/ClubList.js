import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiEdit2, FiEye } from 'react-icons/fi';
import PageHeader from '../../components/PageHeader';
import ListToolbar from '../../components/ListToolbar';
import Field from '../../components/Field';
import Avatar from '../../components/Avatar';
import { selectClubs, selectLeagues, selectPlayers } from '../../store/selectors';
import { includesText, sortList } from '../../lib/utils';

const SORTS = [
  { value: 'name-asc', label: 'Nom (A à Z)' },
  { value: 'name-desc', label: 'Nom (Z à A)' },
  { value: 'players-desc', label: 'Effectif (plus grand d’abord)' },
  { value: 'players-asc', label: 'Effectif (plus petit d’abord)' },
];

export default function ClubList() {
  const clubs = useSelector(selectClubs);
  const leagues = useSelector(selectLeagues);
  const players = useSelector(selectPlayers);
  const [search, setSearch] = useState('');
  const [leagueId, setLeagueId] = useState('');
  const [minPlayers, setMinPlayers] = useState('');
  const [sort, setSort] = useState('name-asc');

  const shown = useMemo(() => {
    const count = (c) => players.filter((p) => p.clubId === c.id).length;
    const filtered = clubs.filter(
      (c) =>
        includesText(c.name, search) &&
        (!leagueId || c.leagueId === Number(leagueId)) &&
        (minPlayers === '' || count(c) >= Number(minPlayers))
    );
    return sortList(filtered, sort, { name: (c) => c.name, players: count });
  }, [clubs, players, search, leagueId, minPlayers, sort]);

  return (
    <>
      <PageHeader
        title="Clubs"
        subtitle={`${clubs.length} club${clubs.length > 1 ? 's' : ''} au total`}
        actionTo="/addclub"
        actionLabel="Ajouter un club"
      />
      <ListToolbar search={search} onSearch={setSearch} placeholder="Nom du club" sort={sort} onSort={setSort} sortOptions={SORTS}>
        <Field label="Championnat">
          <select value={leagueId} onChange={(e) => setLeagueId(e.target.value)}>
            <option value="">Tous</option>
            {leagues.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select>
        </Field>
        <Field label="Joueurs (minimum)">
          <input type="number" min="0" value={minPlayers} onChange={(e) => setMinPlayers(e.target.value)} placeholder="0" />
        </Field>
      </ListToolbar>

      {shown.length === 0 && <p className="empty">Aucun club ne correspond à ces filtres.</p>}
      <div className="cards">
        {shown.map((c) => (
          <article key={c.id} className="card club-card">
            <Avatar src={c.logo} name={c.name} size={72} round={false} />
            <h3>{c.name}</h3>
            <div className="card-actions">
              <Link className="btn btn-quiet" to={`/clubs/${c.id}/edit`}><FiEdit2 aria-hidden /> Modifier</Link>
              <Link className="btn" to={`/clubs/${c.id}`}><FiEye aria-hidden /> Détails</Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
