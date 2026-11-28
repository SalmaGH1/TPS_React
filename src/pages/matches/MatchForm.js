import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import PageHeader from '../../components/PageHeader';
import Field from '../../components/Field';
import Missing from '../../components/Missing';
import useForm from '../../lib/useForm';
import { addMatch, updateMatch } from '../../store/actions/matchActions';
import { selectMatchs, selectClubs, selectLeagues, selectPlayers } from '../../store/selectors';
import { STATUS, STATUS_LIST } from '../../lib/utils';

const EMPTY = {
  leagueId: '', homeClubId: '', awayClubId: '', date: '', stadium: '',
  status: STATUS.UPCOMING, homeScore: 0, awayScore: 0, duration: 0, homeScorers: [], awayScorers: [],
};

// Un select par but marqué : le nombre de selects suit le score saisi
function ScorerSelects({ label, score, scorers, players, onChange }) {
  const n = Math.max(0, Number(score) || 0);
  if (n === 0) return null;
  return (
    <fieldset className="scorers">
      <legend>{label}</legend>
      {Array.from({ length: n }, (_, i) => (
        <Field key={i} label={`But ${i + 1}`}>
          <select value={scorers[i] ?? ''} onChange={(e) => onChange(i, e.target.value)}>
            <option value="">Choisir le buteur</option>
            {players.map((p) => <option key={p.id} value={p.id}>{p.name} (n° {p.number})</option>)}
          </select>
        </Field>
      ))}
    </fieldset>
  );
}

function MatchFormInner({ existing }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const clubs = useSelector(selectClubs);
  const leagues = useSelector(selectLeagues);
  const allPlayers = useSelector(selectPlayers);
  const [error, setError] = useState('');
  const { v, set, on, setV } = useForm(
    existing
      ? {
          ...existing,
          homeScore: existing.homeScore ?? 0,
          awayScore: existing.awayScore ?? 0,
          duration: existing.duration ?? 0,
          homeScorers: [...(existing.homeScorers || [])],
          awayScorers: [...(existing.awayScorers || [])],
        }
      : EMPTY
  );

  const leagueClubs = clubs.filter((c) => c.leagueId === Number(v.leagueId));
  const homePlayers = allPlayers.filter((p) => p.clubId === Number(v.homeClubId));
  const awayPlayers = allPlayers.filter((p) => p.clubId === Number(v.awayClubId));
  const showResult = Boolean(existing) && v.status !== STATUS.UPCOMING;

  const setScorer = (key, index, value) => {
    const copy = [...v[key]];
    copy[index] = value;
    set(key, copy);
  };

  const submit = (e) => {
    e.preventDefault();
    if (v.homeClubId === v.awayClubId) return setError('Le club à domicile et le club à l’extérieur doivent être différents.');
    setError('');

    const base = {
      ...v,
      leagueId: Number(v.leagueId),
      homeClubId: Number(v.homeClubId),
      awayClubId: Number(v.awayClubId),
    };
    let payload;
    if (v.status === STATUS.UPCOMING) {
      payload = { ...base, homeScore: null, awayScore: null, duration: 0, homeScorers: [], awayScorers: [] };
    } else {
      const hs = Math.max(0, Number(v.homeScore) || 0);
      const as = Math.max(0, Number(v.awayScore) || 0);
      payload = {
        ...base,
        homeScore: hs,
        awayScore: as,
        duration: Math.max(0, Number(v.duration) || 0),
        homeScorers: v.homeScorers.slice(0, hs).filter(Boolean).map(Number),
        awayScorers: v.awayScorers.slice(0, as).filter(Boolean).map(Number),
      };
    }
    dispatch(existing ? updateMatch(payload) : addMatch(payload));
    navigate('/matchs');
  };

  return (
    <>
      <PageHeader title={existing ? 'Modifier le match' : 'Ajouter un match'} backTo="/matchs" backLabel="Retour aux matchs" />
      <form className="form" onSubmit={submit}>
        {error && <p className="alert" role="alert">{error}</p>}

        <Field label="Championnat">
          <select
            value={v.leagueId}
            required
            onChange={(e) => setV((p) => ({ ...p, leagueId: e.target.value, homeClubId: '', awayClubId: '', homeScorers: [], awayScorers: [] }))}
          >
            <option value="">Choisir un championnat</option>
            {leagues.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select>
        </Field>

        <Field label="Club à domicile">
          <select
            value={v.homeClubId}
            required
            disabled={!v.leagueId}
            onChange={(e) => setV((p) => ({ ...p, homeClubId: e.target.value, homeScorers: [] }))}
          >
            <option value="">{v.leagueId ? 'Choisir le club à domicile' : 'Choisissez d’abord un championnat'}</option>
            {leagueClubs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>

        <Field label="Club à l’extérieur">
          <select
            value={v.awayClubId}
            required
            disabled={!v.leagueId}
            onChange={(e) => setV((p) => ({ ...p, awayClubId: e.target.value, awayScorers: [] }))}
          >
            <option value="">{v.leagueId ? 'Choisir le club à l’extérieur' : 'Choisissez d’abord un championnat'}</option>
            {leagueClubs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </Field>

        <Field label="Date et heure">
          <input type="datetime-local" value={v.date} onChange={on('date')} required />
        </Field>
        <Field label="Stade">
          <input value={v.stadium} onChange={on('stadium')} placeholder="Nom du stade" required />
        </Field>

        <Field label="Statut">
          {existing ? (
            <select value={v.status} onChange={on('status')}>
              {STATUS_LIST.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          ) : (
            <input value={STATUS.UPCOMING} disabled readOnly />
          )}
        </Field>

        {showResult && (
          <>
            <Field label="Score du club à domicile">
              <input type="number" min="0" max="30" value={v.homeScore} onChange={(e) => setV((p) => ({ ...p, homeScore: e.target.value, homeScorers: p.homeScorers.slice(0, Number(e.target.value) || 0) }))} />
            </Field>
            <Field label="Score du club à l’extérieur">
              <input type="number" min="0" max="30" value={v.awayScore} onChange={(e) => setV((p) => ({ ...p, awayScore: e.target.value, awayScorers: p.awayScorers.slice(0, Number(e.target.value) || 0) }))} />
            </Field>
            <Field label="Durée jouée (minutes)">
              <input type="number" min="0" max="150" value={v.duration} onChange={on('duration')} />
            </Field>
            <ScorerSelects label="Buteurs du club à domicile" score={v.homeScore} scorers={v.homeScorers} players={homePlayers} onChange={(i, val) => setScorer('homeScorers', i, val)} />
            <ScorerSelects label="Buteurs du club à l’extérieur" score={v.awayScore} scorers={v.awayScorers} players={awayPlayers} onChange={(i, val) => setScorer('awayScorers', i, val)} />
          </>
        )}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">{existing ? 'Enregistrer les modifications' : 'Programmer le match'}</button>
        </div>
      </form>
    </>
  );
}

export default function MatchForm() {
  const { id } = useParams();
  const matchs = useSelector(selectMatchs);
  const existing = id !== undefined ? matchs.find((m) => m.id === Number(id)) : null;
  if (id !== undefined && !existing) return <Missing what="match" backTo="/matchs" backLabel="Retour aux matchs" />;
  return <MatchFormInner key={existing?.id ?? 'new'} existing={existing} />;
}
