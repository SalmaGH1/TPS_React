import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { register } from '../../store/actions/authActions';
import useForm from '../../lib/useForm';
import Field from '../../components/Field';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const { v, on } = useForm({ nom: '', prenom: '', username: '', email: '', password: '', confirm: '' });

  const submit = (e) => {
    e.preventDefault();
    if (v.password.length < 6) return setError('Le mot de passe doit contenir au moins 6 caractères.');
    if (v.password !== v.confirm) return setError('Les deux mots de passe ne sont pas identiques.');
    const { confirm, ...user } = v;
    const result = dispatch(register(user));
    if (!result.ok) return setError(result.message);
    navigate('/login');
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <h1>Créer un compte</h1>
        {error && <p className="alert" role="alert">{error}</p>}
        <div className="grid-2">
          <Field label="Nom"><input value={v.nom} onChange={on('nom')} required /></Field>
          <Field label="Prénom"><input value={v.prenom} onChange={on('prenom')} required /></Field>
        </div>
        <Field label="Nom d’utilisateur"><input value={v.username} onChange={on('username')} autoComplete="username" required /></Field>
        <Field label="Email"><input type="email" value={v.email} onChange={on('email')} required /></Field>
        <Field label="Mot de passe"><input type="password" value={v.password} onChange={on('password')} autoComplete="new-password" required /></Field>
        <Field label="Confirmation du mot de passe"><input type="password" value={v.confirm} onChange={on('confirm')} autoComplete="new-password" required /></Field>
        <button type="submit" className="btn btn-primary btn-block">S’inscrire</button>
        <Link to="/login" className="auth-link">Vous avez déjà un compte ? Connectez-vous</Link>
      </form>
    </div>
  );
}
