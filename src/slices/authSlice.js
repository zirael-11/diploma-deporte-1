import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { api, GUEST } from '../api';

export const checkSession = createAsyncThunk('auth/checkSession', async (_, { rejectWithValue }) => {
  try { return await api('/auth/me'); }
  catch (error) {
    if (error.status === 401) return GUEST;
    return rejectWithValue(error.message);
  }
}, { condition: (_, { getState }) => getState().auth.sessionStatus === 'idle' });

export const loginUser = createAsyncThunk('auth/loginUser', async (credentials, { rejectWithValue }) => {
  try { return await api('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }); }
  catch (error) { return rejectWithValue(error.message); }
}, { condition: (_, { getState }) => getState().auth.loginStatus !== 'loading' });

export const logoutUser = createAsyncThunk('auth/logoutUser', async (_, { rejectWithValue }) => {
  try { await api('/auth/logout', { method: 'POST' }); }
  catch (error) { return rejectWithValue(error.message); }
}, { condition: (_, { getState }) => getState().auth.logoutStatus !== 'loading' });

function authenticate(state, user) {
  state.currentUser = user;
  state.ready = true;
  state.sessionStatus = 'succeeded';
  state.sessionRequestId = null;
  state.error = null;
}

/*господи продублируй это в конспект блин*/
const authSlice = createSlice({
  name: 'auth',
  initialState: { currentUser: GUEST, ready: false, sessionStatus: 'idle', sessionRequestId: null,
    loginStatus: 'idle', logoutStatus: 'idle', error: null },
  reducers: {
    setAuthenticatedUser: (state, action) => { authenticate(state, action.payload); },
    clearAuthError: state => { state.error = null; },
  },
  extraReducers: builder => builder
    .addCase(checkSession.pending, (state, action) => {
      state.sessionStatus = 'loading'; state.sessionRequestId = action.meta.requestId;
    })
    .addCase(checkSession.fulfilled, (state, action) => {
      if (state.sessionRequestId === action.meta.requestId) authenticate(state, action.payload);
    })
    .addCase(checkSession.rejected, (state, action) => {
      if (state.sessionRequestId !== action.meta.requestId) return;
      state.ready = true; state.sessionStatus = 'failed'; state.sessionRequestId = null;
      state.error = action.payload || action.error.message;
    })
    .addCase(loginUser.pending, state => { state.loginStatus = 'loading'; state.error = null; })
    .addCase(loginUser.fulfilled, (state, action) => {
      authenticate(state, action.payload); state.loginStatus = 'succeeded';
    })
    .addCase(loginUser.rejected, (state, action) => {
      state.loginStatus = 'failed'; state.error = action.payload || action.error.message;
    })
    .addCase(logoutUser.pending, state => { state.logoutStatus = 'loading'; state.error = null; })
    .addCase(logoutUser.fulfilled, state => {
      authenticate(state, GUEST); state.loginStatus = 'idle'; state.logoutStatus = 'succeeded';
    })
    .addCase(logoutUser.rejected, (state, action) => {
      state.logoutStatus = 'failed'; state.error = action.payload || action.error.message;
    }),
});

export const { setAuthenticatedUser, clearAuthError } = authSlice.actions;
export default authSlice.reducer;

/*господи посмотри потом опять конспект ради бога*/