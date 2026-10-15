import { Link } from 'react-router-dom';
import { useShopTranslation } from '../i18n/useShopTranslation';
import { imageUrl } from '../api';
import favoriteIcon from '../assets/design/favorite.svg';
import favoriteActiveIcon from '../assets/design/favorite-active.svg';

export default function ProductCard({ product, isFavorite, toggleFavorite, addToCart, isAdmin, onDelete }) {
  const { t, productText, formatMoney } = useShopTranslation();
  const title = productText(product, 'title');
  const url = `/product/${encodeURIComponent(product.id)}`;
  return <article className="product-item-card">
    <Link to={url} className="product-card-link">
      <div className="product-card-image-wrapper">
        {product.badge && <span className="product-card-badge">{t(product.badge)}</span>}
        <img src={imageUrl(product.image)} className="product-item-img" alt={title} loading="lazy"
          onMouseEnter={event => { event.currentTarget.src = imageUrl(product.image_hover || product.imageHover || product.image); }}
          onMouseLeave={event => { event.currentTarget.src = imageUrl(product.image); }}
          onError={event => { const fallback = imageUrl(); if (!event.currentTarget.src.endsWith(fallback)) event.currentTarget.src = fallback; }} />
      </div>
      <div className="product-card-info-content">
        <div className="product-card-price-row">
          <span className="product-card-current-price">{formatMoney(product.price_num ?? product.priceNum)}</span>
          {(product.old_price || product.oldPrice) && <span className="product-card-old-price">{product.old_price || product.oldPrice}</span>}
        </div>
        <h3 className="product-card-item-title">{title}</h3>
        <p className="product-card-category-tag">{[product.club || product.country, product.type, product.year].filter(Boolean).map(value => t(String(value))).join(', ')}</p>
      </div>
    </Link>
    <button type="button" className={`product-card-fav-btn ${isFavorite ? 'active' : ''}`} aria-pressed={isFavorite}
      aria-label={`${t('Избранное')}: ${title}`} onClick={() => toggleFavorite(product)}><img src={isFavorite ? favoriteActiveIcon : favoriteIcon} alt="" /></button>
    <div className="product-card-actions">
      <button type="button" className="product-card-buy-btn" onClick={() => addToCart?.(product, 'M')}>{t('В КОРЗИНУ')}</button>
      {isAdmin && <div className="product-card-admin-actions">
        <Link className="edit-product-button" to={`${url}?edit=1`}>{t('РЕДАКТИРОВАТЬ')}</Link>
        <button type="button" className="delete-product-button" onClick={event => onDelete(event, product.id)}>{t('УДАЛИТЬ ИЗ БАЗЫ')}</button>
      </div>}
    </div>
  </article>;
}
