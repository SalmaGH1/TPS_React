import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiEdit2, FiEye } from 'react-icons/fi';
import PageHeader from '../../components/PageHeader';
import ListToolbar from '../../components/ListToolbar';
import StatusBadge from '../../components/StatusBadge';
import Field from '../../components/Field';
import { selectLeagues, selectLeaguesLoading } from '../../store/selectors';
import { includesText, sortList } from '../../lib/utils';

const SORTS = [
  { value: 'name-asc', label: 'Nom (A à Z)' },
  { value: 'name-desc', label: 'Nom (Z à A)' },
  { value: 'country-asc', label: 'Pays (A à Z)' },
  { value: 'year-desc', label: 'Année (récente d’abord)' },
];

export default function LeagueList() {
  const leagues = useSelector(selectLeagues);
  const loading = useSelector(selectLeaguesLoading);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('name-asc');

  const shown = useMemo(() => {
    const filtered = leagues.filter(
      (l) => (includesText(l.name, search) || includesText(l.country, search)) && (!status || l.status === status)
    );
    return sortList(filtered, sort, { name: (l) => l.name, country: (l) => l.country, year: (l) => l.year });
  }, [leagues, search, status, sort]);

  return (
    <>
      <PageHeader
        title="Championnats"
        subtitle={`${leagues.length} championnat${leagues.length > 1 ? 's' : ''} au total`}
        actionTo="/addLeague"
        actionLabel="Ajouter un championnat"
      />
      <ListToolbar search={search} onSearch={setSearch} placeholder="Nom ou pays" sort={sort} onSort={setSort} sortOptions={SORTS}>
        <Field label="Statut">
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Tous</option>
            <option value="active">Actif</option>
            <option value="suspendu">Suspendu</option>
          </select>
        </Field>
      </ListToolbar>

      {loading && <p className="empty">Chargement des championnats depuis l’API…</p>}
      {!loading && shown.length === 0 && <p className="empty">Aucun championnat ne correspond à votre recherche.</p>}
      <div className="cards">
        {shown.map((l) => (
          <article key={l.id} className="card">
            <div className="card-head">
              <h3>{l.name}</h3>
              <StatusBadge status={l.status} />
            </div>
            <dl className="facts">
              <div><dt>Pays</dt><dd>{l.country}</dd></div>
              <div><dt>Saison</dt><dd>{l.season}</dd></div>
            </dl>
            <div className="card-actions">
              <Link className="btn btn-quiet" to={`/leagues/${l.id}/edit`}><FiEdit2 aria-hidden /> Modifier</Link>
              <Link className="btn" to={`/leagues/${l.id}`}><FiEye aria-hidden /> Détails</Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
