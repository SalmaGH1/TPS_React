import { Link } from 'react-router-dom';

export default function StatCard({ label, value, to }) {
  const content = (
    <>
      <strong>{value}</strong>
      <span>{label}</span>
    </>
  );
  return to ? <Link to={to} className="stat">{content}</Link> : <div className="stat">{content}</div>;
}
