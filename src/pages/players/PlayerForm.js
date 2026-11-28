import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import PageHeader from '../../components/PageHeader';
import Field from '../../components/Field';
import Missing from '../../components/Missing';
import useForm from '../../lib/useForm';
import { addPlayer, updatePlayer } from '../../store/actions/playerActions';
import { selectPlayers, selectClubs } from '../../store/selectors';
import { POSITIONS } from '../../lib/utils';

const EMPTY = { name: '', age: '', position: POSITIONS[3], number: '', country: '', photo: '', clubId: '' };

function PlayerFormInner({ existing }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const clubs = useSelector(selectClubs);
  const { v, on } = useForm(existing ? { ...existing } : EMPTY);

  const submit = (e) => {
    e.preventDefault();
    const payload = { ...v, age: Number(v.age), number: Number(v.number), clubId: Number(v.clubId) };
    dispatch(existing ? updatePlayer(payload) : addPlayer(payload));
    navigate('/players');
  };

  return (
    <>
      <PageHeader title={existing ? `Modifier ${existing.name}` : 'Ajouter un joueur'} backTo="/players" backLabel="Retour aux joueurs" />
      <form className="form" onSubmit={submit}>
        <Field label="Nom du joueur"><input value={v.name} onChange={on('name')} required /></Field>
        <Field label="Âge"><input type="number" min="14" max="60" value={v.age} onChange={on('age')} required /></Field>
        <Field label="Poste">
          <select value={v.position} onChange={on('position')}>
            {POSITIONS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </Field>
        <Field label="Numéro de maillot"><input type="number" min="1" max="99" value={v.number} onChange={on('number')} required /></Field>
        <Field label="Pays d’origine"><input value={v.country} onChange={on('country')} required /></Field>
        <Field label="Photo (URL de l’image, facultatif)"><input type="url" value={v.photo} onChange={on('photo')} placeholder="https://…" /></Field>
        <Field label="Club">
          <select value={v.clubId} onChange={on('clubId')} required>
            <option value="">Choisir un club</option>
            {clubs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">{existing ? 'Enregistrer les modifications' : 'Créer le joueur'}</button>
        </div>
      </form>
    </>
  );
}

export default function PlayerForm() {
  const { id } = useParams();
  const players = useSelector(selectPlayers);
  const existing = id !== undefined ? players.find((p) => p.id === Number(id)) : null;
  if (id !== undefined && !existing) return <Missing what="joueur" backTo="/players" backLabel="Retour aux joueurs" />;
  return <PlayerFormInner key={existing?.id ?? 'new'} existing={existing} />;
}
