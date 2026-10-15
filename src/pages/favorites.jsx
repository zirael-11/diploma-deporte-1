import { useShopTranslation } from '../i18n/useShopTranslation';
import ProductCard from '../components/ProductCard';

function Favorites({ favorites = [], toggleFavorite, addToCart }) {
  const { t } = useShopTranslation();

  if (favorites.length === 0) {
    return (
      <div className="catalog-page-container" style={{ textAlign: 'center', padding: '150px 20px' }}>
        <h2 className="catalog-main-title">{t("ВАШИ ЗАКЛАДКИ ПУСТЫ")}</h2>
        <p style={{ opacity: 0.5, marginTop: '10px' }}>{t("Вы пока не отложили ни одного комплекта экипировки.")}</p>
      </div>
    );
  }

  return (
    <div className="catalog-page-container" style={{ padding: '120px 40px' }}>
      <div className="catalog-header-section" style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h2 className="catalog-main-title">{t("ВАШИ ЗАКЛАДКИ (")}{favorites.length})</h2>
        <p className="catalog-subtitle">{t("Товары, которые вы отложили для дальнейших покупок")}</p>
      </div>

      <div className="products-grid-container grid-4-columns">
        {favorites.map(product => <ProductCard key={product.id} product={product} isFavorite={true}
          toggleFavorite={toggleFavorite} addToCart={addToCart} />)}
      </div>

    </div>
  );
}

export default Favorites;
