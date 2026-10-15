import { createSlice } from '@reduxjs/toolkit';

export const catalogStorageKey = 'deporteCatalogState';
const defaults = {
  selectedMainCat: 'Все', selectedCountries: [], selectedClubs: [], selectedTypes: [],
  selectedYears: [], selectedSizes: [], selectedPriceRange: 0, currentPage: 1, itemsPerPage: 12,
};

function readState() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(catalogStorageKey) || '{}');
    const state = { ...defaults };
    for (const field of Object.keys(defaults)) {
      const value = saved?.[field];
      if (Array.isArray(defaults[field])) {
        if (Array.isArray(value) && value.every(item => typeof item === 'string')) state[field] = value;
      } else if (field === 'selectedMainCat') {
        if (['Все', 'Форма сборных', 'Форма по клубам', 'Бутсы', 'Мячи'].includes(value)) state[field] = value;
      } else if (field === 'currentPage') {
        if (Number.isSafeInteger(value) && value > 0) state[field] = value;
      } else if (field === 'selectedPriceRange' && (value === 0 || value === 1)) state[field] = value;
    }
    return state;
  } catch { return { ...defaults }; }
}

const paginationSlice = createSlice({
  name: 'pagination', initialState: readState,
  reducers: {
    setPage(state, action) {
      if (Number.isSafeInteger(action.payload) && action.payload > 0) state.currentPage = action.payload;
    },
    setFilter(state, action) {
      const { field, value } = action.payload;
      if (!Object.hasOwn(defaults, field) || field === 'currentPage' || field === 'itemsPerPage') return;
      state[field] = value;
      state.currentPage = 1;
    },
    selectClub: (_state, action) => ({ ...defaults,
      selectedMainCat: 'Форма по клубам', selectedCountries: [action.payload.country],
      selectedClubs: [action.payload.name],
    }),
    resetCatalog: () => ({ ...defaults }),
  },
});
export const { setPage, setFilter, selectClub, resetCatalog } = paginationSlice.actions;
export default paginationSlice.reducer;

/*пагинация ебучая ДОБАВЬ ПОТОМ В КОНЕЦ или В НАЧАЛО*/