import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useGetProductsQuery } from '../store/productsApi';
import { useShopTranslation } from '../i18n/useShopTranslation';
import { imageUrl } from '../api';

export default function SiteSearch() {
  const { t, productText, formatMoney } = useShopTranslation();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const { data: products = [], isLoading, error } = useGetProductsQuery();
  const normalize = value => String(value || '').toLocaleLowerCase().replaceAll('ё', 'е');
  const matches = text => normalize(text).includes(normalize(query.trim()));
  const pages = [['/catalog','searchCatalog'],['/login','searchLogin'],['/register','searchRegister'],['/cart','searchCart'],['/favorites','searchFavorites'],['/profile','searchProfile']];
  const found = query.trim() ? products.filter(p => matches([p.title, productText(p), p.description, productText(p,'description'), p.club, t(p.club || ''), p.country, t(p.country || ''), p.year, t(p.type)].join(' '))) : [];
  const links = query.trim() ? pages.filter(([,key]) => matches(t(key))) : pages;
  return <main className="site-search"><div className="site-search__content">
    <h1>{t('siteSearch')}</h1>
    <form onSubmit={e => { e.preventDefault(); const q = new FormData(e.currentTarget).get('q').trim(); setParams(q ? {q} : {}); }}>
      <input key={query} name="q" defaultValue={query} aria-label={t('siteSearch')} placeholder={t('siteSearch')} autoFocus maxLength={150} type="search" />
      <button type="submit">{t('searchSubmit')}</button>
    </form>
    <h2>{t('searchResults')}</h2>
    <nav>{links.map(([url,key]) => <Link key={url} to={url}>{t(key)}</Link>)}</nav>
    {isLoading && <p role="status">{t('Загрузка каталога…')}</p>}
    {error && <p role="alert">{error.message}</p>}
    <div className="site-search__results">{found.map(p => <Link key={p.id} to={'/product/'+p.id}><img src={imageUrl(p.image)} alt="" /><span>{productText(p)}</span><strong>{formatMoney(p.price_num)}</strong></Link>)}</div>
    {query.trim() && !isLoading && !error && !found.length && !links.length && <p role="status">{t('searchEmpty')}</p>}
  </div></main>;
}
