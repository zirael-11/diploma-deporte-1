import { createApi } from '@reduxjs/toolkit/query/react';
import { api } from '../api';

// Используем общий api, чтобы сохранить куки и переход на страницу 403.
async function baseQuery({ url, method = 'GET', body }, { signal }) {
  try {
    const data = await api(url, {
      method,
      signal,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
    return { data };
  } catch (error) {
    return { error: { status: error.status ?? 'FETCH_ERROR', message: error.message } };
  }
}

const refreshProducts = (_result, error) => error ? [] : ['Products'];

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery,
  tagTypes: ['Products'],
  endpoints: builder => ({
    getProducts: builder.query({
      query: () => ({ url: '/products' }),
      providesTags: ['Products'],
    }),
    createProduct: builder.mutation({
      query: body => ({ url: '/products', method: 'POST', body }),
      invalidatesTags: refreshProducts,
    }),
    updateProduct: builder.mutation({
      query: ({ id, changes }) => ({ url: `/products/${encodeURIComponent(id)}`, method: 'PATCH', body: changes }),
      invalidatesTags: refreshProducts,
    }),
    deleteProduct: builder.mutation({
      query: id => ({ url: `/products/${encodeURIComponent(id)}`, method: 'DELETE' }),
      invalidatesTags: refreshProducts,
    }),
  }),
});

export const {
  useGetProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
