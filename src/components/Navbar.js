import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { FiLogOut } from 'react-icons/fi';
import { logout } from '../store/actions/authActions';

const LINKS = [
  { to: '/about', label: 'À propos' },
  { to: '/leagues', label: 'Championnats' },
  { to: '/clubs', label: 'Clubs' },
  { to: '/matchs', label: 'Matchs' },
  { to: '/players', label: 'Joueurs' },
];

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="navbar" aria-label="Navigation principale">
      <div className="nav-left">
        <NavLink to="/" end className="brand">FIFA Manager</NavLink>
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} className="nav-link">{l.label}</NavLink>
        ))}
      </div>
      <button type="button" className="btn btn-quiet-dark" onClick={handleLogout}>
        <FiLogOut aria-hidden /> Déconnexion
      </button>
    </nav>
  );
}
