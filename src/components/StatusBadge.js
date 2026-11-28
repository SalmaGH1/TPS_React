const CLASSES = { 'À venir': 'badge-upcoming', 'En cours': 'badge-live', 'Terminé': 'badge-done', active: 'badge-done', suspendu: 'badge-red' };

export default function StatusBadge({ status }) {
  return <span className={`badge ${CLASSES[status] || ''}`}>{status}</span>;
}
