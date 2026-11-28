import { Link } from 'react-router-dom';

export default function Missing({ what, backTo, backLabel, loading = false }) {
  if (loading) return <p className="empty">Chargement…</p>;
  return (
    <div className="empty">
      <p>Ce {what} n’existe pas ou n’est plus disponible.</p>
      <Link to={backTo} className="btn">{backLabel}</Link>
    </div>
  );
}
