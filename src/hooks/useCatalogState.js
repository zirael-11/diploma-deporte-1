import { useCallback } from 'react';
import { useDispatch, useSelector, useStore } from 'react-redux';
import { setPage, setFilter } from '../slices/paginationSlice';

export function useCatalogState() {
  const state = useSelector(state => state.pagination);
  const dispatch = useDispatch();
  const store = useStore();
  const setField = useCallback((field, value) => {
    const next = typeof value === 'function' ? value(store.getState().pagination[field]) : value;
    dispatch(field === 'currentPage' ? setPage(next) : setFilter({ field, value: next }));
  }, [dispatch, store]);
  return [state, setField];
}
