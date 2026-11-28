import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import PageHeader from '../../components/PageHeader';
import ListToolbar from '../../components/ListToolbar';
import Field from '../../components/Field';
import PlayerCard from '../../components/PlayerCard';
import { selectPlayers, selectClubs } from '../../store/selectors';
import { includesText, sortList, POSITIONS } from '../../lib/utils';

const SORTS = [
  { value: 'name-asc', label: 'Nom (A à Z)' },
  { value: 'name-desc', label: 'Nom (Z à A)' },
  { value: 'number-asc', label: 'Numéro (croissant)' },
  { value: 'age-asc', label: 'Âge (du plus jeune)' },
  { value: 'age-desc', label: 'Âge (du plus âgé)' },
];

export default function PlayerList() {
  const players = useSelector(selectPlayers);
  const clubs = useSelector(selectClubs);
  const [search, setSearch] = useState('');
  const [clubId, setClubId] = useState('');
  const [position, setPosition] = useState('');
  const [sort, setSort] = useState('name-asc');

  const shown = useMemo(() => {
    const filtered = players.filter(
      (p) =>
        includesText(p.name, search) &&
        (!clubId || p.clubId === Number(clubId)) &&
        (!position || p.position === position)
    );
    return sortList(filtered, sort, { name: (p) => p.name, number: (p) => Number(p.number), age: (p) => Number(p.age) });
  }, [players, search, clubId, position, sort]);

  return (
    <>
      <PageHeader
        title="Joueurs"
        subtitle={`${players.length} joueur${players.length > 1 ? 's' : ''} au total`}
        actionTo="/addplayer"
        actionLabel="Ajouter un joueur"
      />
      <ListToolbar search={search} onSearch={setSearch} placeholder="Nom du joueur" sort={sort} onSort={setSort} sortOptions={SORTS}>
        <Field label="Club">
          <select value={clubId} onChange={(e) => setClubId(e.target.value)}>
            <option value="">Tous</option>
            {clubs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>
        <Field label="Poste">
          <select value={position} onChange={(e) => setPosition(e.target.value)}>
            <option value="">Tous</option>
            {POSITIONS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </Field>
      </ListToolbar>

      {shown.length === 0 && <p className="empty">Aucun joueur ne correspond à ces filtres.</p>}
      <div className="cards">{shown.map((p) => <PlayerCard key={p.id} player={p} />)}</div>
    </>
  );
}
