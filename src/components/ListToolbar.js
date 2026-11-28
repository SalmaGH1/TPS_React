import Field from './Field';

// Barre commune des pages de liste : recherche + filtres supplémentaires (children) + tri
export default function ListToolbar({ search, onSearch, placeholder = 'Rechercher', sort, onSort, sortOptions, children }) {
  return (
    <div className="toolbar">
      <Field label="Recherche" className="grow">
        <input type="search" value={search} onChange={(e) => onSearch(e.target.value)} placeholder={placeholder} />
      </Field>
      {children}
      <Field label="Trier par">
        <select value={sort} onChange={(e) => onSort(e.target.value)}>
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </Field>
    </div>
  );
}
