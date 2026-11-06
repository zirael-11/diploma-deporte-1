import auth from '../slices/authSlice';
import pagination, { catalogStorageKey } from '../slices/paginationSlice';
import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import { productsApi } from './productsApi';
import shopping from './shoppingSlice';
import language, { setLanguage } from '../slices/languageSlice';
import i18n from '../i18n/index.js';

const appListener = createListenerMiddleware();
appListener.startListening({
  actionCreator: setLanguage,
  effect: async (_action, listenerApi) => {
    const selected = listenerApi.getState().language.currentLanguage;
    await i18n.changeLanguage(selected);
    try { localStorage.setItem('deporteLanguage', selected); } catch {  }
  },
});

appListener.startListening({
  predicate: (_action, currentState, previousState) => currentState.pagination !== previousState.pagination,
  effect: (_action, listenerApi) => {
    try { sessionStorage.setItem(catalogStorageKey, JSON.stringify(listenerApi.getState().pagination)); } catch { }
  },
});

export const store = configureStore({
  reducer: { [productsApi.reducerPath]: productsApi.reducer, shopping, language, auth, pagination },
  middleware: getDefaultMiddleware => getDefaultMiddleware().prepend(appListener.middleware).concat(productsApi.middleware),
});

/*что тут происходит и написать конспект!!!*/