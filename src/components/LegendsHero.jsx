import { Link } from 'react-router-dom';
import { useShopTranslation } from '../i18n/useShopTranslation';
import './LegendsHero.scss';

export default function LegendsHero() {
  const { t } = useShopTranslation();
  return (
    <section className="legends-hero" aria-label="DEPORTE">
      <img className="legends-hero__image" src="/images/deporte-legends.png" alt="Зидан, Рамос, Рональдиньо, Руни и Бэкхем на футбольном поле. Изображение создано ИИ." loading="lazy" />
      <div className="legends-hero__shade" />
      <div className="legends-hero__copy">
        <p className="legends-hero__eyebrow">THE BEAUTIFUL GAME</p>
        <h2>DEPORTE</h2>
        <Link to="/catalog">{t('В каталог')} <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
