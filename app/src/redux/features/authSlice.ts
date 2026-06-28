import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../store';



export interface User {
  id: string;
  name: string;
  email: string;
  // Add any other user fields you need
}

export interface AuthState {
  user: User | null;
  token: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
}

const initialState: AuthState = {
  user: null,
  token: null,
  status: 'idle',
};



const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {

    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.status = 'succeeded';
    },

  
    logOut: state => {
      state.user = null;
      state.token = null;
      state.status = 'idle';
    },

    setStatus: (
      state,
      action: PayloadAction<'idle' | 'loading' | 'failed'>
    ) => {
      state.status = action.payload;
    },
  },
});

export const { setCredentials, logOut, setStatus } = authSlice.actions;

export default authSlice.reducer;


export const selectUser = (state: RootState) => state.auth.user;
export const selectToken = (state: RootState) => state.auth.token;
export const selectAuthStatus = (state: RootState) => state.auth.status;