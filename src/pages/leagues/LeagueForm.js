import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import PageHeader from '../../components/PageHeader';
import Field from '../../components/Field';
import Missing from '../../components/Missing';
import useForm from '../../lib/useForm';
import { addLeague, updateLeague } from '../../store/actions/leagueActions';
import { selectLeagues, selectLeaguesLoading } from '../../store/selectors';

const EMPTY = { name: '', country: '', season: '', year: new Date().getFullYear(), status: 'active' };

function LeagueFormInner({ existing }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { v, on } = useForm(existing ? { ...existing } : EMPTY);

  const submit = (e) => {
    e.preventDefault();
    const payload = { ...v, year: Number(v.year) };
    dispatch(existing ? updateLeague(payload) : addLeague({ ...payload, statistics: { matchs: 0, clubs: 0 } }));
    navigate('/leagues');
  };

  return (
    <>
      <PageHeader
        title={existing ? `Modifier ${existing.name}` : 'Ajouter un championnat'}
        backTo="/leagues"
        backLabel="Retour aux championnats"
      />
      <form className="form" onSubmit={submit}>
        <Field label="Nom du championnat"><input value={v.name} onChange={on('name')} required /></Field>
        <Field label="Pays"><input value={v.country} onChange={on('country')} required /></Field>
        <Field label="Saison"><input value={v.season} onChange={on('season')} placeholder="2026-27 Premier League" required /></Field>
        <Field label="Année"><input type="number" min="1900" max="2100" value={v.year} onChange={on('year')} required /></Field>
        <Field label="Statut">
          <select value={v.status} onChange={on('status')}>
            <option value="active">Actif</option>
            <option value="suspendu">Suspendu</option>
          </select>
        </Field>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">{existing ? 'Enregistrer les modifications' : 'Créer le championnat'}</button>
        </div>
      </form>
    </>
  );
}

export default function LeagueForm() {
  const { id } = useParams();
  const leagues = useSelector(selectLeagues);
  const loading = useSelector(selectLeaguesLoading);
  const existing = id !== undefined ? leagues.find((l) => l.id === Number(id)) : null;

  if (id !== undefined && !existing) {
    return <Missing what="championnat" backTo="/leagues" backLabel="Retour aux championnats" loading={loading} />;
  }
  return <LeagueFormInner key={existing?.id ?? 'new'} existing={existing} />;
}
