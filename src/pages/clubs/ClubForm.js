import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import PageHeader from '../../components/PageHeader';
import Field from '../../components/Field';
import Missing from '../../components/Missing';
import useForm from '../../lib/useForm';
import { addClub, updateClub } from '../../store/actions/clubActions';
import { selectClubs, selectLeagues } from '../../store/selectors';

const EMPTY = { name: '', abbreviation: '', country: '', city: '', logo: '', leagueId: '' };

function ClubFormInner({ existing }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const leagues = useSelector(selectLeagues);
  const { v, on } = useForm(existing ? { ...existing } : EMPTY);

  const submit = (e) => {
    e.preventDefault();
    const payload = { ...v, leagueId: Number(v.leagueId) };
    dispatch(existing ? updateClub(payload) : addClub(payload));
    navigate('/clubs');
  };

  return (
    <>
      <PageHeader title={existing ? `Modifier ${existing.name}` : 'Ajouter un club'} backTo="/clubs" backLabel="Retour aux clubs" />
      <form className="form" onSubmit={submit}>
        <Field label="Nom du club"><input value={v.name} onChange={on('name')} required /></Field>
        <Field label="Abréviation"><input value={v.abbreviation} onChange={on('abbreviation')} maxLength={4} placeholder="MCI" required /></Field>
        <Field label="Pays"><input value={v.country} onChange={on('country')} required /></Field>
        <Field label="Ville"><input value={v.city} onChange={on('city')} required /></Field>
        <Field label="Logo (URL de l’image, facultatif)"><input type="url" value={v.logo} onChange={on('logo')} placeholder="https://…" /></Field>
        <Field label="Championnat">
          <select value={v.leagueId} onChange={on('leagueId')} required>
            <option value="">Choisir un championnat</option>
            {leagues.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select>
        </Field>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">{existing ? 'Enregistrer les modifications' : 'Créer le club'}</button>
        </div>
      </form>
    </>
  );
}

export default function ClubForm() {
  const { id } = useParams();
  const clubs = useSelector(selectClubs);
  const existing = id !== undefined ? clubs.find((c) => c.id === Number(id)) : null;
  if (id !== undefined && !existing) return <Missing what="club" backTo="/clubs" backLabel="Retour aux clubs" />;
  return <ClubFormInner key={existing?.id ?? 'new'} existing={existing} />;
}
