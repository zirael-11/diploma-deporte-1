import { useEffect, useId, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { setLanguage } from '../slices/languageSlice';
import ruFlag from '../assets/design/flag-ru.svg';
import enFlag from '../assets/design/flag-en.svg';
import esFlag from '../assets/design/flag-es.svg';

const languages = [
  { code: 'ru', label: 'RUS', name: 'Русский', flag: ruFlag },
  { code: 'en', label: 'ENG', name: 'English', flag: enFlag },
  { code: 'es', label: 'ESP', name: 'Español', flag: esFlag },
];

export default function LangSwitcher() {
  const dispatch = useDispatch();
  const language = useSelector(state => state.language.currentLanguage);
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const trigger = useRef(null);
  const options = useRef([]);
  const menuId = useId();
  const current = languages.find(item => item.code === language) || languages[0];

  useEffect(() => {
    if (!open) return;
    options.current[languages.indexOf(current)]?.focus();
    const dismiss = event => { if (!root.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open, language]);

  const close = () => { setOpen(false); trigger.current?.focus(); };
  const handleKeys = event => {
    if (event.key === 'Escape') { event.preventDefault(); close(); }
    const index = options.current.indexOf(document.activeElement);
    const next = event.key === 'ArrowDown' ? (index + 1) % 3 : event.key === 'ArrowUp' ? (index + 2) % 3 : event.key === 'Home' ? 0 : event.key === 'End' ? 2 : null;
    if (next !== null) { event.preventDefault(); options.current[next]?.focus(); }
  };

  return <div className="lang-switcher" ref={root} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <button className="language-trigger" ref={trigger} type="button" aria-label={`${t('Язык')}: ${current.name}`}
      aria-haspopup="menu" aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(value => !value)}
      onKeyDown={event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setOpen(true); } }}>
      <img src={current.flag} alt="" width="22" height="16" /><span>{current.label}</span><span className={`language-chevron ${open ? 'is-open' : ''}`} aria-hidden="true">⌄</span>
    </button>
    {open && <div className="language-menu" id={menuId} role="menu" aria-label={t('Язык')} onKeyDown={handleKeys}>
      {languages.map((item, index) => <button key={item.code} ref={node => { options.current[index] = node; }} type="button"
        role="menuitemradio" aria-checked={language === item.code} lang={item.code} aria-label={item.name}
        onClick={() => { dispatch(setLanguage(item.code)); close(); }}>
        <img src={item.flag} alt="" width="22" height="16" /><span>{item.label}</span>
      </button>)}
    </div>}
  </div>;
}
