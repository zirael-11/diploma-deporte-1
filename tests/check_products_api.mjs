import assert from 'node:assert/strict';
import { createServer } from 'vite';

const storage = () => ({ getItem: () => null, setItem() {}, removeItem() {} });
globalThis.localStorage = storage();
globalThis.sessionStorage = storage();
globalThis.window = new EventTarget();
const server = await createServer({ configFile: './vite.preview.config.js', server: { middlewareMode: true } });
let store, productsApi;
try {
  ({ store } = await server.ssrLoadModule('/src/store/store.js'));
  ({ productsApi } = await server.ssrLoadModule('/src/store/productsApi.js'));
  const calls = [];
  let rows = [{ id: 'one', title: 'First' }];
  let failure = null;
  let forbidden = 0;
  window.addEventListener('deporte:forbidden', () => forbidden++);
  globalThis.fetch = async (url, options) => {
    calls.push({ url, ...options });
    assert.equal(options.credentials, 'include');
    assert.ok(options.signal instanceof AbortSignal);
    if (failure) return new Response(JSON.stringify({ detail: failure.message }), { status: failure.status });
    const body = options.body ? JSON.parse(options.body) : null;
    if (options.method === 'POST') rows = [...rows, body];
    if (options.method === 'PATCH') rows = rows.map(row => row.id === 'one' ? { ...row, ...body } : row);
    if (options.method === 'DELETE') {
      rows = rows.filter(row => row.id !== 'two');
      return new Response(null, { status: 204 });
    }
    return new Response(JSON.stringify(options.method === 'GET' ? rows : body), { status: 200 });
  };
  const read = () => productsApi.endpoints.getProducts.select()(store.getState());
  const refreshFinished = async () => {
    await Promise.all(store.dispatch(productsApi.util.getRunningQueriesThunk()));
  };
  const first = store.dispatch(productsApi.endpoints.getProducts.initiate());
  const second = store.dispatch(productsApi.endpoints.getProducts.initiate());
  await Promise.all([first.unwrap(), second.unwrap()]);
  assert.equal(calls.length, 1, 'Two subscribers share one request');
  const cached = store.dispatch(productsApi.endpoints.getProducts.initiate());
  await cached.unwrap();
  assert.equal(calls.length, 1, 'Loaded products come from cache');
  assert.equal(read().data[0].title, 'First');

  await store.dispatch(productsApi.endpoints.createProduct.initiate({ id: 'two', title: 'Second' })).unwrap();
  await refreshFinished();
  assert.equal(read().data.length, 2, 'Create refreshes subscribed catalog');
  await store.dispatch(productsApi.endpoints.updateProduct.initiate({ id: 'one', changes: { title: 'Updated' } })).unwrap();
  await refreshFinished();
  assert.equal(read().data[0].title, 'Updated', 'Edit refreshes subscribed catalog');
  await store.dispatch(productsApi.endpoints.deleteProduct.initiate('two')).unwrap();
  await refreshFinished();
  assert.deepEqual(read().data.map(row => row.id), ['one'], 'Delete refreshes subscribed catalog');
  assert.deepEqual(calls.map(call => call.method), ['GET', 'POST', 'GET', 'PATCH', 'GET', 'DELETE', 'GET']);

  failure = { status: 403, message: 'Нет доступа' };
  const before = calls.length;
  await assert.rejects(store.dispatch(productsApi.endpoints.deleteProduct.initiate('one')).unwrap(), error => error.status === 403 && error.message === 'Нет доступа');
  await refreshFinished();
  assert.equal(forbidden, 1, '403 still opens forbidden page');
  assert.equal(calls.length, before + 1, 'Failed mutation does not refresh catalog');
  assert.equal(read().data[0].title, 'Updated', 'Failed mutation keeps cached products');

  failure = { status: 500, message: 'Попробуйте позже' };
  await assert.rejects(first.refetch().unwrap(), error => error.status === 500);
  assert.equal(read().isError, true);
  assert.equal(read().data[0].title, 'Updated', 'Refetch failure keeps previous data');
  failure = null;
  await first.refetch().unwrap();
  assert.equal(read().isSuccess, true, 'Query recovers after failure');
  first.unsubscribe(); second.unsubscribe(); cached.unsubscribe();
  console.log('PASS: shared cache, cookies, signals, create/edit/delete refresh, 204, 403, failed mutation, query recovery.');
} finally {
  if (store && productsApi) store.dispatch(productsApi.util.resetApiState());
  await server.close();
}
