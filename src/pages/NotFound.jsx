import { Link } from 'react-router-dom';
import { useShopTranslation } from '../i18n/useShopTranslation';
import ball from '../assets/icons/ball.svg';

export default function NotFound() {
  const { t } = useShopTranslation();
  return <main className="not-found-page" aria-labelledby="not-found-title">
    <p className="not-found-eyebrow">{t('error404.eyebrow')}</p>
    <div className="not-found-score" role="img" aria-label={t('error404.code')}>
      <span aria-hidden="true">4</span>
      <span className="not-found-ball-stage" aria-hidden="true">
        <span className="not-found-ball-shadow" />
        <img className="not-found-ball" src={ball} alt="" width="200" height="200" />
      </span>
      <span aria-hidden="true">4</span>
    </div>
    <h1 id="not-found-title">{t('error404.title')}</h1>
    <p className="not-found-description">{t('error404.description')}</p>
    <Link className="not-found-home" to="/">{t('error404.home')} <span aria-hidden="true">→</span></Link>
    <div className="not-found-pitch" aria-hidden="true"><span /></div>
  </main>;
}
