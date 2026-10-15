import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useShopTranslation } from '../i18n/useShopTranslation';
import { api, imageUrl } from '../api';
import { fetchProducts } from '../store/productsSlice';

export default function ProductPage({ addToCart, currentUser }) {
  const { t, productText, formatMoney } = useShopTranslation();
  const { id } = useParams();
  const [params, setParams] = useSearchParams();
  const dispatch = useDispatch();
  const { items, status } = useSelector(state => state.products);
  const product = items.find(item => String(item.id) === id);
  const [selectedView, setSelectedView] = useState('front');
  const [selectedSize, setSelectedSize] = useState('M');
  const [draft, setDraft] = useState({ title: '', price: '', description: '' });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const isEditing = currentUser?.role === 'admin' && params.get('edit') === '1';
  useEffect(() => { setSelectedSize('M'); setSelectedView('front'); setMessage(''); setError(''); }, [id]);
  useEffect(() => {
    if (product) setDraft({ title: product.title, price: String(product.price_num ?? product.priceNum), description: product.description || '' });
  }, [product, isEditing]);
  useEffect(() => { if (status === 'idle') dispatch(fetchProducts()); }, [status, dispatch]);
  const save = async event => {
    event.preventDefault();
    const price = Number(draft.price);
    if (!draft.title.trim() || !Number.isFinite(price) || price < 0) { setError(t('Укажите корректную цену')); return; }
    setSaving(true); setError(''); setMessage('');
    try {
      await api(`/products/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ title: draft.title.trim(), price_num: price, description: draft.description }) });
      await dispatch(fetchProducts()).unwrap();
      setParams({}); setMessage(t('Товар сохранён'));
    } catch (failure) { setError(failure.message); }
    finally { setSaving(false); }
  };
  if (!product) return <div className="product-page-container">
    <h2>{status === 'loading' || status === 'idle' ? t('Загрузка каталога…') : t('Товар не найден')}</h2>
    <Link to="/catalog">{t('Вернуться в каталог')}</Link>
  </div>;
  return <div className="product-page-container">
    <nav className="breadcrumbs" aria-label={t('Каталог')}><Link to="/catalog">{t('Каталог')}</Link><span>/</span><span>{productText(product, 'title')}</span></nav>
    <div className="product-main-layout">
      <div className="product-image-side">
        <img className="product-detail-main-image" src={imageUrl(selectedView === 'back' ? product.image_hover : product.image)}
          alt={`${productText(product, 'title')} — ${t(selectedView === 'back' ? 'Вид сзади' : 'Вид спереди')}`} />
        {product.image_hover && product.image_hover !== product.image && <div className="product-photo-views" role="group" aria-label={t('Фотографии товара')}>
          {[['front', product.image, 'Вид спереди'], ['back', product.image_hover, 'Вид сзади']].map(([view, photo, label]) =>
            <button key={view} type="button" aria-pressed={selectedView === view} onClick={() => setSelectedView(view)}>
              <img src={imageUrl(photo)} alt="" /><span>{t(label)}</span>
            </button>)}
        </div>}
      </div>
      <div className="product-info-side">
        <span className="product-category">{t(product.main_category || '')}{product.club ? ` · ${t(product.club)}` : ''}</span>
        <h1>{productText(product, 'title')}</h1>
        <p className="product-description">{productText(product, 'description')}</p>
        <div className="product-specifications">
          {product.country && <div><strong>{t('Страна:')}</strong> {t(product.country)}</div>}
          {product.club && <div><strong>{t('Клуб:')}</strong> {t(product.club)}</div>}
          <div><strong>{t('Сезон:')}</strong> {product.year}</div>
          <div><strong>{t('Тип экипировки:')}</strong> {t(product.type || '')}</div>
        </div>
        <div className="product-detail-price">{formatMoney(product.price_num ?? product.priceNum)}</div>
        <fieldset className="product-size-selector">
          <legend>{t('ВЫБЕРИТЕ РАЗМЕР:')}</legend>
          <div>{['XS', 'S', 'M', 'L', 'XL', '2XL'].map(size => <button key={size} type="button" aria-pressed={selectedSize === size} onClick={() => setSelectedSize(size)}>{size}</button>)}</div>
        </fieldset>
        <button className="product-detail-buy" type="button" onClick={() => addToCart(product, selectedSize)}>{t('ДОБАВИТЬ В КОРЗИНУ')}</button>
        {currentUser?.role === 'admin' && <button className="edit-product-button" type="button" onClick={() => { setMessage(''); setError(''); setParams(isEditing ? {} : { edit: '1' }); }}>
          {isEditing ? t('Закрыть редактирование') : t('Редактировать товар')}
        </button>}
        {isEditing && <form className="product-edit-form" onSubmit={save}>
          <label>{t('Название')}<input value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} required maxLength={255} /></label>
          <label>{t('Цена, ₽')}<input type="number" min="0" step="0.01" value={draft.price} onChange={event => setDraft({ ...draft, price: event.target.value })} required /></label>
          <label>{t('Описание')}<textarea value={draft.description} onChange={event => setDraft({ ...draft, description: event.target.value })} maxLength={500} /></label>
          <button type="submit" disabled={saving}>{saving ? t('Сохранение…') : t('Сохранить в базе')}</button>
        </form>}
        {error && <p className="auth-error" role="alert">{error}</p>}
        {message && <p className="product-save-message" role="status">{message}</p>}
      </div>
    </div>
  </div>;
}
