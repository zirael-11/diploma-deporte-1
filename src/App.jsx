import SiteSearch from './pages/SiteSearch';
import Forbidden from './pages/Forbidden';
import NotFound from './pages/NotFound';
import ClubShowcase from './components/ClubShowcase';
import { checkSession } from './slices/authSlice';
import LockerRoom from './components/LockerRoom';
import { Link } from 'react-router-dom';
import ProductCard from './components/ProductCard';
import LangSwitcher from './components/LangSwitcher';
import { useShopTranslation } from './i18n/useShopTranslation';
import React, { useState, useEffect } from 'react';
import './styles/main.scss';
import BannerSlider from './components/BannerSlider';
import { setShopping, resetShopping } from './store/shoppingSlice';
import { api } from './api';
import { useDispatch, useSelector } from 'react-redux';
import { useGetProductsQuery } from './store/productsApi';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Checkout from './pages/Checkout';
import { getBannersForLanguage } from './components/bannerImages';

import ball from './assets/icons/ball.svg';
import cart from './assets/icons/cart.svg';
import heart from './assets/icons/heart.svg';
import phone from './assets/icons/phone.svg';
import search from './assets/icons/search.svg';
import sunIcon from './assets/icons/sun.svg';
import moonIcon from './assets/icons/moon.svg';
import userIcon from './assets/icons/user.svg';

import Catalog from './pages/catalog';
import Profile from './pages/profile';
import Favorites from './pages/favorites';
import Cart from './pages/cart';
import ProductPage from './pages/ProductPage';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  const { t, productText, formatMoney } = useShopTranslation();
  const language = useSelector(state => state.language.currentLanguage);
  const banners = getBannersForLanguage(language);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('deporteTheme') !== 'light');
  useEffect(() => { localStorage.setItem('deporteTheme', isDarkMode ? 'dark' : 'light'); }, [isDarkMode]);
  const { favorites, cart: cartItems, ready: shoppingReady } = useSelector(state => state.shopping);
  const [toast, setToast] = useState({ isVisible: false, message: '' });
  const { currentUser, ready: authReady, error: sessionError } = useSelector(state => state.auth);
  const [authError, setAuthError] = useState('');
  const navigate = useNavigate();
  useEffect(() => {
    const showForbidden = () => navigate('/403', { replace: true });
    window.addEventListener('deporte:forbidden', showForbidden);
    return () => window.removeEventListener('deporte:forbidden', showForbidden);
  }, [navigate]);
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const { data: products = [] } = useGetProductsQuery();
  useEffect(() => {
    localStorage.removeItem('currentUser');
    dispatch(checkSession());
  }, [dispatch]);

  const [shoppingBusy, setShoppingBusy] = useState(false);
  const readGuest = () => {
    try { const data = JSON.parse(localStorage.getItem('deporteGuestShopping') || '{}');
      return { cart: Array.isArray(data.cart) ? data.cart : [], favorites: Array.isArray(data.favorites) ? data.favorites : [] };
    } catch { return { cart: [], favorites: [] }; }
  };
  const saveShopping = data => {
    dispatch(setShopping(data));
    if (!currentUser.id) localStorage.setItem('deporteGuestShopping', JSON.stringify(data));
  };
  useEffect(() => {
    if (!authReady) return;
    let active = true;
    dispatch(resetShopping());
    const guest = readGuest();
    if (!currentUser.id) { dispatch(setShopping(guest)); return; }
    const restore = async () => {
      try {
        const data = guest.cart.length || guest.favorites.length
          ? await api('/shopping/import', { method: 'POST', body: JSON.stringify({
              cart: guest.cart.map(item => ({ product_id: String(item.id), quantity: item.quantity, size: item.size || 'M' })),
              favorites: guest.favorites.map(item => String(item.id)),
            }) }) : await api('/shopping');
        if (active) {
          dispatch(setShopping(data));
          localStorage.removeItem('deporteGuestShopping');
        }
      } catch (err) { if (active) setAuthError(err.message); }
    };
    restore();
    return () => { active = false; };
  }, [currentUser.id, authReady, dispatch]);

  const toggleFavorite = async product => {
    if (!shoppingReady || shoppingBusy) return;
    const enabled = !favorites.some(item => item.id === product.id);
    setShoppingBusy(true);
    try {
      if (currentUser.id) saveShopping(await api('/favorites', { method: 'PUT', body: JSON.stringify({ product_id: String(product.id), enabled }) }));
      else saveShopping({ cart: cartItems, favorites: enabled ? [...favorites, product] : favorites.filter(item => item.id !== product.id) });
    } catch (err) { setAuthError(err.message); }
    finally { setShoppingBusy(false); }
  };

  const changeCart = async (product, size, quantity) => {
    if (!shoppingReady || shoppingBusy) return;
    setShoppingBusy(true);
    try {
      if (currentUser.id) saveShopping(await api('/cart', { method: 'PUT', body: JSON.stringify({ product_id: String(product.id), size, quantity }) }));
      else {
        const remaining = cartItems.filter(item => !(item.id === product.id && item.size === size));
        saveShopping({ favorites, cart: quantity > 0 ? [...remaining, { ...product, size, quantity }] : remaining });
      }
      return true;
    } catch (err) { setAuthError(err.message); return false; }
    finally { setShoppingBusy(false); }
  };
  const addToCart = async (product, selectedSize = 'M') => {
    const existing = cartItems.find(item => item.id === product.id && item.size === selectedSize);
    if (await changeCart(product, selectedSize, Math.min(100, (existing?.quantity || 0) + 1)))
      setToast({ isVisible: true, message: t('Товар добавлен в корзину! Размер: {{size}}', { size: selectedSize }) });
  };
  const updateCartItem = (item, quantity) => changeCart(item, item.size || 'M', quantity);
  const clearCart = () => {
    const guest = readGuest();
    localStorage.setItem('deporteGuestShopping', JSON.stringify({ ...guest, cart: [] }));
    dispatch(setShopping({ favorites, cart: [] }));
  };

  useEffect(() => {
    if (toast.isVisible) {
      const timer = setTimeout(() => setToast({ isVisible: false, message: '' }), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.isVisible]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const popularProducts = products.slice(0, 4).map(p => ({ ...p,
    price: p.price_str, priceNum: Number(p.price_num),
    image: `/images/${p.image}`, imageHover: `/images/${p.image_hover}`,
  }));

  // ИСПРАВЛЕНО: Полноценный компонент главной страницы с правильной областью видимости хуков
  const HomePage = () => {
    return (
      <div className="home-page-wrapper">
        <BannerSlider banners={banners} />
        <ClubShowcase />

        <section className="home-popular-section">
          <div className="section-title-container">
            <h3 className="home-section-title">{t("ХИТЫ ПРОДАЖ")}</h3>
            <p className="home-section-subtitle">{t("Популярные комплекты экипировки этого сезона")}</p>
          </div>

          <div className="home-products-grid">
            {popularProducts.map(product => <ProductCard key={product.id} product={product}
              isFavorite={favorites.some(item => item.id === product.id)} toggleFavorite={toggleFavorite} addToCart={addToCart} />)}
          </div>

          {/* БЕГУЩАЯ СТРОКА С КРИЧАЛКАМИ ДЛЯ ДИПЛОМА DEPORTE (БЕСКОНЕЧНАЯ) */}
          <div className="football-marquee-container" style={{ overflow: 'hidden', width: '100%', backgroundColor: 'var(--bg-accent, #2ecc71)', padding: '15px 0', margin: '40px 0', display: 'flex', alignItems: 'center', userSelect: 'none', borderTop: '2px solid var(--text-main)', borderBottom: '2px solid var(--text-main)' }}>
            <div className="football-marquee-track">
              <span>OLE!! GOOOOOL!! OLE!! ⚽ OLE!! GOOOOOL!! OLE!! ⚽ OLE!! GOOOOOL!! OLE!! ⚽ OLE!! GOOOOOL!! OLE!! ⚽&nbsp;</span>
              <span>OLE!! GOOOOOL!! OLE!! ⚽ OLE!! GOOOOOL!! OLE!! ⚽ OLE!! GOOOOOL!! OLE!! ⚽ OLE!! GOOOOOL!! OLE!! ⚽&nbsp;</span>
              <span>OLE!! GOOOOOL!! OLE!! ⚽ OLE!! GOOOOOL!! OLE!! ⚽ OLE!! GOOOOOL!! OLE!! ⚽ OLE!! GOOOOOL!! OLE!! ⚽&nbsp;</span>
            </div>
          </div>

          <div className="more-products-link-container">
            <button className="view-more-btn" onClick={() => navigate('/catalog')}>
              {t("СМОТРЕТЬ БОЛЬШЕ ТОВАРОВ")} <span className="arrow-icon">➔</span>
            </button>
          </div>
        </section>
        <LockerRoom />
      </div>
    );
  };

  return (
    <div className={`app-container ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      <div className={`custom-toast-notification ${toast.isVisible ? 'show' : ''}`}>
        <span className="toast-success-icon">✓</span>
        <div className="toast-message-text">{toast.message}</div>
      </div>

      <header className={`main-header ${pathname === '/' ? 'main-header-home' : ''}`}>
        <div className="header-left">
          <Link to="/" className="brand-logo" aria-label="DEPORTE">
            <img src={ball} alt="" width="28" height="28" /><span>DEPORTE</span>
          </Link>
          <button className="catalog-btn" onClick={() => navigate('/catalog')}>{t("☰ КАТАЛОГ")}</button>
        </div>
        <div className="header-right">
          <LangSwitcher />
          <div className="phone-container">
            <img src={phone} alt={t("Телефон")} className="phone-icon" />
            <a href="tel:89181141728" className="phone-number">8 (918) 114-17-28</a>
          </div>
          <button className="nav-icon-btn" onClick={() => navigate('/search')} aria-label={t('siteSearch')}>
            <img src={search} alt={t("Поиск")} className="custom-icon" />
          </button>

          {/* ИСПРАВЛЕНО: иконка профиля, под которой пишется имя вошедшего аккаунта */}
          <button className="nav-icon-btn premium-header-user-btn" onClick={() => navigate('/profile')} title={t("Личный кабинет")}>
            <div className="header-user-icon-container">
              <img src={userIcon} alt={t("Профиль")} className="custom-icon" />
              {currentUser?.id && (
                <span className={`header-user-name-label ${currentUser.role}`}>
                  {currentUser.role === 'admin' ? t('Администратор') : currentUser.name.split(' ')[0]} {/* Берем только первое имя без фамилии, чтобы не растягивать шапку */}
                </span>
              )}
            </div>
          </button>

          <button className="nav-icon-btn cart-btn" onClick={() => navigate('/favorites')}>
            <img src={heart} alt={t("Избранное")} className="custom-icon" />
            {favorites.length > 0 && <span className="cart-badge" >{favorites.length}</span>}
          </button>
          <button className="nav-icon-btn cart-btn" onClick={() => navigate('/cart')}>
            <img src={cart} alt={t("Корзина")} className="custom-icon" />
            {totalCartCount > 0 && <span className="cart-badge">{totalCartCount}</span>}
          </button>
          <button aria-label={t("Тема")} aria-pressed={isDarkMode} className="theme-toggle-btn" onClick={() => setIsDarkMode(!isDarkMode)}><img src={isDarkMode ? sunIcon : moonIcon} alt={t("Тема")} className="custom-icon theme-icon-img" /></button>
        </div>
      </header>
      <div className="page-content-wrapper">
        {(authError || sessionError) && <p className="auth-error" role="alert">{authError || sessionError}</p>}
        <Routes>
          <Route path="/search" element={<SiteSearch />} />
          <Route path="/" element={HomePage()} />
          <Route path="/catalog" element={<Catalog favorites={favorites} toggleFavorite={toggleFavorite} addToCart={addToCart} currentUser={currentUser} />} />
          <Route path="/favorites" element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cartItems={cartItems} updateCartItem={updateCartItem} busy={shoppingBusy} />} />
          <Route path="/product/:id" element={<ProductPage addToCart={addToCart} currentUser={currentUser} />} />
                  <Route
          path="/checkout"
          element={<Checkout cartItems={cartItems} clearCart={clearCart} />} />
          <Route path="/profile" element={!authReady ? <p>{t("Проверка сессии…")}</p> : !currentUser.id ? <Navigate to="/login" replace /> : <Profile />} />
        {/* ПУТИ ДЛЯ СТРАНИЦ АВТОРИЗАЦИИ И РЕГИСТРАЦИИ */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/403" element={<Forbidden />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
