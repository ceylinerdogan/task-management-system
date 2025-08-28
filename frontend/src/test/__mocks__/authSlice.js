import { createSlice } from '@reduxjs/toolkit';

// Mock async thunks
export const login = jest.fn(() => ({ type: 'auth/login/pending' }));
login.pending = { type: 'auth/login/pending' };
login.fulfilled = { 
  type: 'auth/login/fulfilled',
  match: jest.fn(() => true)
};
login.rejected = { type: 'auth/login/rejected' };

export const register = jest.fn(() => ({ type: 'auth/register/pending' }));
register.pending = { type: 'auth/register/pending' };
register.fulfilled = { 
  type: 'auth/register/fulfilled',
  match: jest.fn(() => true)
};
register.rejected = { type: 'auth/register/rejected' };

export const logout = jest.fn(() => ({ type: 'auth/logout' }));

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
  },
  reducers: {},
});

export default authSlice.reducer;
