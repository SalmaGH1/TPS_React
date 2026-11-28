import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navbar from './Navbar';
import { selectAuth } from '../store/selectors';

// Pages protégées : barre de navigation + contenu. Redirige vers /login si non connecté.
export default function ProtectedLayout() {
  const { isAuthenticated } = useSelector(selectAuth);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return (
    <>
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}
