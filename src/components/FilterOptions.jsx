import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function FilterOptions({ items, selected, onChange, limit = 5 }) {
  const [expanded, setExpanded] = useState(false);
  const { t } = useTranslation();
 
  const visible = expanded ? items : items.filter((item, index) => index < limit || selected.includes(item));
  return <>
    <div className="filter-options-list">{visible.map(item => <label key={item} className="filter-checkbox-label">
      <input type="checkbox" checked={selected.includes(item)} onChange={() => onChange(item)} />
      <span className="custom-checkbox" aria-hidden="true" />{t(item)}
    </label>)}</div>
    {items.length > limit && <button type="button" className="filter-show-all" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>
      {expanded ? t('Свернуть') : t('Показать все ({{count}})', { count: items.length })}
    </button>}
  </>;
}
