import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import PageHeader from '../../components/PageHeader';
import ListToolbar from '../../components/ListToolbar';
import Field from '../../components/Field';
import MatchCard from '../../components/MatchCard';
import { selectMatchs, selectClubs, selectLeagues } from '../../store/selectors';
import { includesText, sortList, STATUS_LIST } from '../../lib/utils';

const SORTS = [
  { value: 'date-asc', label: 'Date (plus proche d’abord)' },
  { value: 'date-desc', label: 'Date (plus récente d’abord)' },
  { value: 'league-asc', label: 'Championnat (A à Z)' },
];

export default function MatchList() {
  const matchs = useSelector(selectMatchs);
  const clubs = useSelector(selectClubs);
  const leagues = useSelector(selectLeagues);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [leagueId, setLeagueId] = useState('');
  const [sort, setSort] = useState('date-asc');

  const shown = useMemo(() => {
    const clubName = (id) => clubs.find((c) => c.id === id)?.name ?? '';
    const leagueName = (id) => leagues.find((l) => l.id === id)?.name ?? '';
    const filtered = matchs.filter(
      (m) =>
        (includesText(clubName(m.homeClubId), search) || includesText(clubName(m.awayClubId), search)) &&
        (!status || m.status === status) &&
        (!leagueId || m.leagueId === Number(leagueId))
    );
    return sortList(filtered, sort, { date: (m) => new Date(m.date).getTime(), league: (m) => leagueName(m.leagueId) });
  }, [matchs, clubs, leagues, search, status, leagueId, sort]);

  return (
    <>
      <PageHeader
        title="Matchs"
        subtitle={`${matchs.length} match${matchs.length > 1 ? 's' : ''} au total`}
        actionTo="/addMatch"
        actionLabel="Ajouter un match"
      />
      <ListToolbar search={search} onSearch={setSearch} placeholder="Nom d’un club" sort={sort} onSort={setSort} sortOptions={SORTS}>
        <Field label="Statut">
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Tous</option>
            {STATUS_LIST.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </Field>
        <Field label="Championnat">
          <select value={leagueId} onChange={(e) => setLeagueId(e.target.value)}>
            <option value="">Tous</option>
            {leagues.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select>
        </Field>
      </ListToolbar>

      {shown.length === 0 && <p className="empty">Aucun match ne correspond à ces filtres.</p>}
      <div className="cards">{shown.map((m) => <MatchCard key={m.id} match={m} />)}</div>
    </>
  );
}
