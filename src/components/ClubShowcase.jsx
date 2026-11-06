import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useGetProductsQuery } from '../store/productsApi';
import { useTranslation } from 'react-i18next';
import { selectClub } from '../slices/paginationSlice';
import { clubCountries, clubDirectory } from './clubDirectory';

export default function ClubShowcase() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { data: products = [], isSuccess, isError } = useGetProductsQuery();
  const [country, setCountry] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef(null);
  const matching = clubDirectory.filter(club => country === 'all' || club.country === country);
  const visible = expanded ? matching : matching.slice(0, 4);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });
    section.querySelectorAll('.club-reveal').forEach(card => observer.observe(card));
    section.classList.add('reveal-ready');
    return () => { observer.disconnect(); section.classList.remove('reveal-ready'); };
  }, [country, expanded]);

  return <section className="club-showcase" ref={sectionRef} aria-labelledby="club-showcase-title">
    <div className="club-showcase-heading">
      <div><p className="club-showcase-eyebrow">{t('clubs.eyebrow')}</p>
        <h2 id="club-showcase-title">{t('clubs.title')}</h2>
        <p className="club-showcase-subtitle">{t('clubs.subtitle')}</p>
      </div>
      <div className="club-country-options" role="group" aria-label={t('clubs.countries')}>
        {['all', ...clubCountries].map(value => <button key={value} type="button" aria-pressed={country === value}
          onClick={() => { setCountry(value); setExpanded(false); }}>{value === 'all' ? t('clubs.allCountries') : t(value)}</button>)}
      </div>
    </div>
    <div className="club-showcase-grid">
      {visible.map((club, index) => {
        const count = products.filter(product => product.main_category === 'Форма по клубам' && product.club === club.name).length;
        const available = isSuccess && count > 0;
        const content = <>
          <div className="club-card-top"><span>{t(club.country)}</span><span className="club-card-arrow" aria-hidden="true">↗</span></div>
          <div className="club-emblem-stage"><img src={club.emblem} alt="" loading="lazy" width="144" height="144" /></div>
          <div className="club-card-bottom"><h3>{t(club.name)}</h3>
            <p>{available ? t('clubs.products', { count }) : t(isSuccess ? 'clubs.soon' : isError ? 'clubs.unavailable' : 'clubs.loading')}</p>
            {available && <span className="club-card-action">{t('clubs.open')} <span aria-hidden="true">→</span></span>}
          </div>
        </>;
        return <div key={club.id} className="club-reveal" style={{ '--reveal-delay': `${index % 4 * 65}ms` }}>
          {available ? <Link className="club-card club-card-available" to={`/catalog?club=${club.id}`}
            onClick={() => dispatch(selectClub({ name: club.name, country: club.country }))}>{content}</Link>
            : <article className="club-card club-card-soon" aria-label={`${t(club.name)} — ${t('clubs.soon')}`}>{content}</article>}
        </div>;
      })}
    </div>
    {matching.length > 4 && <div className="club-showcase-footer"><button type="button" className="club-showcase-more"
      aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>
      {expanded ? t('clubs.collapse') : t('clubs.expand', { count: matching.length })}<span aria-hidden="true">{expanded ? '−' : '+'}</span>
    </button></div>}
  </section>;
}
