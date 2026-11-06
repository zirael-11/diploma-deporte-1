import { useSearchParams } from 'react-router-dom';
import { selectClub } from '../slices/paginationSlice';
import { clubDirectory } from '../components/clubDirectory';
import { useCatalogState } from '../hooks/useCatalogState';
import { useShopTranslation } from '../i18n/useShopTranslation';
import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import FilterOptions from '../components/FilterOptions';
import resetIcon from '../assets/design/reset.svg';
import { useDispatch } from 'react-redux'; //  Хуки Redux
import { useGetProductsQuery, useCreateProductMutation, useDeleteProductMutation } from '../store/productsApi';

function Catalog({ favorites = [], toggleFavorite, addToCart, currentUser }) {
  const { t, productText, formatMoney } = useShopTranslation();
    const [createProduct] = useCreateProductMutation();
    const [deleteProduct] = useDeleteProductMutation();
    // Состояния для формы добавления нового товара модератором
    const [newTitle, setNewTitle] = useState('');
    const [newCategory, setNewCategory] = useState('Форма сборных');
    const [newCountry, setNewCountry] = useState('');
    const [newClub, setNewClub] = useState('');
    const [newPrice, setNewPrice] = useState('');
    const [newImage, setNewImage] = useState('spainfuria2026.png');

    const handleCreateProduct = async (e) => {
        e.preventDefault();
        if (!newTitle || !newPrice) return alert(t("Заполните название и цену!"));

        const cleanPriceNum = parseInt(newPrice.replace(/[^\d]/g, '')) || 0;
        const formattedPriceStr = `${cleanPriceNum.toLocaleString(t('numberLocale'))} ₽`;

        const productPayload = {
            title: newTitle,
            main_category: newCategory,
            country: newCountry || null,
            club: newClub || null,
            year: "2026",
            type: "Домашняя",
            price_num: cleanPriceNum,
            price_str: formattedPriceStr,
            description: "Официальная футбольная экипировка модели премиум-качества.",
            image: newImage,
            image_hover: newImage
        };

        try {
            await createProduct(productPayload).unwrap();
            alert(t("Товар добавлен в PostgreSQL"));
        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    };

    const mainCategories = ['Все', 'Форма сборных', 'Форма по клубам', 'Бутсы', 'Мячи'];
    const countriesList = ['Испания', 'Германия', 'Англия', 'Франция', 'Италия', 'Россия', 'Бразилия', 'Португалия', 'Норвегия'];
    const clubLeagues = {
        'Испания': ['Реал Мадрид', 'Барселона', 'Севилья', 'Атлетико Мадрид', 'Жирона'],
        'Англия': ['Арсенал', 'Челси', 'Манчестер Юнайтед', 'Манчестер Сити'],
        'Франция': ['ПСЖ', 'Монако', 'Лион'],
        'Германия': ['Боруссия Дортмунд', 'Бавария', 'Унион Берлин'],
        'Италия': ['Милан', 'Ювентус', 'Интер', 'Парма']
    };

    const allClubs = Object.values(clubLeagues).flat();
    const typesList = ['Домашняя', 'Гостевая', 'Тренировочная', 'Специальная коллекция', 'Вратарская'];
    const yearsList = ['2026', '2025', '2024', '2023', '2022', '2021', '2018', '2016', '2007', '1999', '1998', '1983'];
    const sizesList = ['XS', 'S', 'M', 'L', 'XL', '2XL'];
    const priceRanges = [
        { label: 'Все цены', min: 0, max: 99999 },
        { label: 'До 5 000 ₽', min: 0, max: 5000 }
    ];

    // ПОДКЛЮЧАЕМ СТЭЙТ-МЕНЕДЖЕР REDUX И УДАЛЯЕМ СТАТИЧЕСКИЙ MOCKDB
    const [catalogState, setCatalogField] = useCatalogState();
    const selectedMainCat = catalogState.selectedMainCat;
    const setSelectedMainCat = value => setCatalogField('selectedMainCat', value);
    const selectedCountries = catalogState.selectedCountries;
    const setSelectedCountries = value => setCatalogField('selectedCountries', value);
    const selectedClubs = catalogState.selectedClubs;
    const setSelectedClubs = value => setCatalogField('selectedClubs', value);
    const selectedTypes = catalogState.selectedTypes;
    const setSelectedTypes = value => setCatalogField('selectedTypes', value);
    const selectedYears = catalogState.selectedYears;
    const setSelectedYears = value => setCatalogField('selectedYears', value);
    const selectedSizes = catalogState.selectedSizes;
    const setSelectedSizes = value => setCatalogField('selectedSizes', value);
    const selectedPriceRange = catalogState.selectedPriceRange;
    const setSelectedPriceRange = value => setCatalogField('selectedPriceRange', value);
    const currentPage = catalogState.currentPage;
    const setCurrentPage = value => setCatalogField('currentPage', value);
    const itemsPerPage = catalogState.itemsPerPage;

    const dispatch = useDispatch();
    const [searchParams, setSearchParams] = useSearchParams();
    const linkedClub = searchParams.get('club');
    useEffect(() => {
        const club = clubDirectory.find(item => item.id === linkedClub);
        if (club && !(selectedMainCat === 'Форма по клубам' && selectedClubs.includes(club.name) && selectedCountries.includes(club.country))) {
            dispatch(selectClub({ name: club.name, country: club.country }));
        }
    }, [linkedClub, dispatch]);
    const { data: reduxProducts = [], isLoading, isSuccess, error: productsError } = useGetProductsQuery();

    const productsList = reduxProducts;
    const handleDeleteProduct = async (e, id) => {
        e.stopPropagation();
        if (!window.confirm(t("Удалить товар из каталога?"))) return;
        try {
            await deleteProduct(id).unwrap();
        } catch (err) { alert(err.message); }
    };

    const toggleFilter = (item, list, setList) => {
        setList(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
    };

    const handleResetFilters = () => {
        setSearchParams({}, { replace: true });
        setSelectedMainCat('Все'); setSelectedCountries([]); setSelectedClubs([]); setSelectedTypes([]); setSelectedYears([]); setSelectedSizes([]); setSelectedPriceRange(0); setCurrentPage(1);
    };

    // Логика пагинации страниц каталога
    const filteredProducts = productsList.filter(p => {
        if (selectedMainCat !== 'Все' && p.main_category !== selectedMainCat) return false;
        const currentRange = priceRanges[selectedPriceRange];
        if (p.price_num < currentRange.min || p.price_num > currentRange.max) return false;
        if (selectedCountries.length > 0 && !selectedCountries.includes(p.country)) return false;
        if (selectedClubs.length > 0 && !selectedClubs.includes(p.club)) return false;
        if (selectedTypes.length > 0 && !selectedTypes.includes(p.type)) return false;
        if (selectedYears.length > 0 && !selectedYears.includes(p.year)) return false;
        return true;
    });

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    useEffect(() => {
        if (isSuccess) setCatalogField('currentPage', page => Math.min(page, Math.max(totalPages, 1)));
    }, [totalPages, isSuccess, setCatalogField]);

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

    return (
        <div className="catalog-page-container flex-layout-catalog">
            {productsError && <p className="auth-error" role="alert">{productsError.message}</p>}
            {isLoading && <p>{t("Загрузка каталога…")}</p>}
            <aside className="catalog-sidebar-filters">
                <div className="sidebar-filter-section">
                    <h4>{t("КАТЕГОРИЯ")}</h4>
                    <div className="filter-options-list">
                        {mainCategories.map(c => (
                            <label key={c} className="filter-radio-label">
                                <input type="radio" name="mainCat" checked={selectedMainCat === c} onChange={() => setSelectedMainCat(c)} />
                                <span className="custom-radio"></span> {t(c)}
                            </label>
                        ))}
                    </div>
                </div>

                <div className="sidebar-filter-section">
                    <h4>{t("ТИП ЭКИПИРОВКИ")}</h4>
                    <div className="filter-options-list">
                        {typesList.map(type => (
                            <label key={type} className="filter-checkbox-label">
                                <input type="checkbox" checked={selectedTypes.includes(type)} onChange={() => toggleFilter(type, selectedTypes, setSelectedTypes)} />
                                <span className="custom-checkbox"></span> {t(type)}
                            </label>
                        ))}
                    </div>
                </div>

                {(selectedMainCat === 'Все' || selectedMainCat === 'Форма сборных' || selectedMainCat === 'Форма по клубам') && (
                    <div className="sidebar-filter-section">
                        <h4>{t("СТРАНЫ")}</h4>
                        <FilterOptions items={countriesList} selected={selectedCountries} onChange={item => toggleFilter(item, selectedCountries, setSelectedCountries)} />
                    </div>
                )}

                {(selectedMainCat === 'Все' || selectedMainCat === 'Форма по клубам') && (
                    <div className="sidebar-filter-section">
                        <h4>{t("КЛУБЫ")}</h4>
                        <FilterOptions items={allClubs} selected={selectedClubs} onChange={item => toggleFilter(item, selectedClubs, setSelectedClubs)} />
                    </div>
                )}
                <div className="sidebar-filter-section">
                    <h4>{t("ЦЕНА")}</h4>
                    <div className="filter-options-list">
                        {priceRanges.map((range, index) => (
                            <label key={index} className="filter-radio-label">
                                <input type="radio" name="priceRange" checked={selectedPriceRange === index} onChange={() => setSelectedPriceRange(index)} />
                                <span className="custom-radio"></span> {t(range.label)}
                            </label>
                        ))}
                    </div>
                </div>

                <div className="sidebar-filter-section">
                    <h4>{t("ГОД ВЫПУСКА")}</h4>
                    <FilterOptions items={yearsList} selected={selectedYears} onChange={item => toggleFilter(item, selectedYears, setSelectedYears)} />
                </div>

                <div className="sidebar-filter-section">
                    <h4>{t("РАЗМЕР")}</h4>
                    <FilterOptions items={sizesList} selected={selectedSizes} onChange={item => toggleFilter(item, selectedSizes, setSelectedSizes)} />
                </div>

                <button className="reset-all-filters-btn-premium" onClick={handleResetFilters}><img src={resetIcon} alt="" width="16" height="16" />{t("Сбросить фильтры")}</button>
            </aside>

            <div className="catalog-main-content-right">
                <div className="catalog-results-counter">{t("Найдено позиций:")} <strong>{filteredProducts.length}</strong></div>

                {currentUser?.role === 'admin' && (
                    <form className="catalog-admin-form" onSubmit={handleCreateProduct} style={{ backgroundColor: '#1e1e1e', padding: '20px', marginBottom: '20px', borderRadius: '10px' }}>
                        <h3 style={{ color: '#e67e22', margin: '0 0 15px 0' }}>{t("ДОБАВЛЕНИЕ НОВОГО ТОВАРА")}</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '5px', fontSize: '12px', opacity: 0.7 }}>{t("Название")}</label>
                                <input type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder={t("Например: Джерси Реал Мадрид")} style={{ width: '100%', padding: '8px', background: '#333', color: 'var(--text-main)', border: '1px solid #444', borderRadius: '5px' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '5px', fontSize: '12px', opacity: 0.7 }}>{t("Цена")}</label>
                                <input type="text" value={newPrice} onChange={e => setNewPrice(e.target.value)} placeholder="5400" style={{ width: '100%', padding: '8px', background: '#333', color: 'var(--text-main)', border: '1px solid #444', borderRadius: '5px' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '5px', fontSize: '12px', opacity: 0.7 }}>{t("Категория")}</label>
                                <select value={newCategory} onChange={e => setNewCategory(e.target.value)} style={{ width: '100%', padding: '8px', background: '#333', color: 'var(--text-main)', border: '1px solid #444', borderRadius: '5px' }}>
                                    <option value="Форма сборных">{t("Форма сборных")}</option>
                                    <option value="Форма по клубам">{t("Форма по клубам")}</option>
                                </select>
                            </div>
                        </div>
                        <button type="submit" style={{ marginTop: '15px', padding: '10px 20px', background: '#e67e22', color: 'var(--text-main)', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>{t("Сохранить в базу")}</button>
                    </form>
                )}

                <div className="products-grid-container grid-4-columns">
                    {currentItems.map(product => <ProductCard key={product.id} product={product}
                        isFavorite={favorites.some(item => item.id === product.id)} toggleFavorite={toggleFavorite}
                        addToCart={addToCart} isAdmin={currentUser?.role === 'admin'} onDelete={handleDeleteProduct} />)}
                </div>
                {isSuccess && filteredProducts.length === 0 && <p className="catalog-empty">{t('По выбранным фильтрам товаров нет')}</p>}

                {totalPages > 1 && (
                    <nav className="pagination-wrapper" aria-label={t('Пагинация каталога')}>
                        <button type="button" onClick={() => { setCurrentPage(1); window.scrollTo(0, 0); }} disabled={currentPage === 1}>{t('В начало')}</button>
                        <button type="button" onClick={() => { setCurrentPage(prev => Math.max(prev - 1, 1)); window.scrollTo(0, 0); }} disabled={currentPage === 1}>{t('Назад')}</button>
                        <span className="pagination-position" aria-live="polite" aria-atomic="true">{t('Страница')} {currentPage} {t('из')} {totalPages}</span>
                        <button type="button" onClick={() => { setCurrentPage(prev => Math.min(prev + 1, totalPages)); window.scrollTo(0, 0); }} disabled={currentPage === totalPages}>{t('Вперед')}</button>
                        <button type="button" onClick={() => { setCurrentPage(totalPages); window.scrollTo(0, 0); }} disabled={currentPage === totalPages}>{t('В конец')}</button>
                    </nav>
                )}
            </div>


        </div>
    );
}
export default Catalog;

/*САМАЯ ужасная СТРАНИЦА БЛЯЯЯ*/