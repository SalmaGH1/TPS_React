export const STATUS = { UPCOMING: 'À venir', LIVE: 'En cours', DONE: 'Terminé' };
export const STATUS_LIST = Object.values(STATUS);
export const POSITIONS = ['Gardien', 'Défenseur', 'Milieu', 'Attaquant'];

export const nextId = (list) => list.reduce((max, item) => Math.max(max, item.id), 0) + 1;

export const formatDate = (d) =>
  d ? new Date(d).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }) : '—';

export const includesText = (text, query) =>
  String(text ?? '').toLowerCase().includes(query.trim().toLowerCase());

// sortValue = "cle-asc" | "cle-desc" ; accessors = { cle: (item) => valeur }
export const sortList = (list, sortValue, accessors) => {
  const [key, dir] = sortValue.split('-');
  const get = accessors[key];
  if (!get) return list;
  const m = dir === 'desc' ? -1 : 1;
  return [...list].sort((a, b) => {
    const x = get(a);
    const y = get(b);
    if (typeof x === 'string') return x.localeCompare(y, 'fr') * m;
    return ((x > y) - (x < y)) * m;
  });
};
