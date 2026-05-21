// src/features/auth/authSlice.ts

import { User } from '@/types/api.types';
import {
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';

interface AuthState {
  token: string | null;
  user: User | null;
}

const initialState: AuthState = {

  token: null,

  user: null,
};

const authSlice = createSlice({
  name: 'auth',

  initialState,

  reducers: {

    setCredentials: (
      state,

      action: PayloadAction<{
        token: string;
        user: User;
      }>
    ) => {

      state.token =
        action.payload.token;

      state.user =
        action.payload.user;

      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(
          'token',
          action.payload.token
        );
      }
    },

    logout: (state) => {

      state.token = null;

      state.user = null;

      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.removeItem(
          'token'
        );
      }
    },
  },
});

export const {
  setCredentials,
  logout,
} = authSlice.actions;

export default authSlice.reducer;