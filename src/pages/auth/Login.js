import { useEffect } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearAuthError } from '../../store/actions/authActions';
import { selectAuth } from '../../store/selectors';
import useForm from '../../lib/useForm';
import Field from '../../components/Field';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, error } = useSelector(selectAuth);
  const { v, on } = useForm({ username: '', password: '' });

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const submit = (e) => {
    e.preventDefault();
    if (dispatch(login(v))) navigate('/');
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h1>FIFA Manager</h1>
        <p className="muted">Connectez-vous pour gérer les championnats, clubs, joueurs et matchs.</p>
        {error && <p className="alert" role="alert">{error}</p>}
        <Field label="Nom d’utilisateur">
          <input value={v.username} onChange={on('username')} autoComplete="username" required autoFocus />
        </Field>
        <Field label="Mot de passe">
          <input type="password" value={v.password} onChange={on('password')} autoComplete="current-password" required />
        </Field>
        <button type="submit" className="btn btn-primary btn-block">Se connecter</button>
        <Link to="/register" className="auth-link">Si vous n’êtes pas inscrit, inscrivez-vous maintenant !!!</Link>
      </form>
    </div>
  );
}
