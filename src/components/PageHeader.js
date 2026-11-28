import { Link } from 'react-router-dom';
import { FiPlus, FiArrowLeft } from 'react-icons/fi';

export default function PageHeader({ title, subtitle, actionTo, actionLabel, backTo, backLabel }) {
  return (
    <header className="page-header">
      <div>
        {backTo && (
          <Link to={backTo} className="back-link">
            <FiArrowLeft aria-hidden /> {backLabel}
          </Link>
        )}
        <h1>{title}</h1>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      {actionTo && (
        <Link to={actionTo} className="btn btn-accent">
          <FiPlus aria-hidden /> {actionLabel}
        </Link>
      )}
    </header>
  );
}
