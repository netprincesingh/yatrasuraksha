import { combineReducers, configureStore } from '@reduxjs/toolkit';
import * as Keychain from 'react-native-keychain';
import { Storage,
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
 } from 'redux-persist';
import {api} from "../api/api";
import authReducer from "../redux/features/authSlice";






const SecureStorage: Storage = {

  setItem: async (key: string, value: string): Promise<void> => {
    await Keychain.setGenericPassword('state', value, { service: key });
  },


  getItem: async (key: string): Promise<string | null> => {
    try {
      const credentials = await Keychain.getGenericPassword({ service: key });
      if (credentials) {
        return credentials.password; 
      }
      return null;
    } catch (error) {
      console.error('Keychain getItem error:', error);
      return null;
    }
  },


  removeItem: async (key: string): Promise<void> => {
    try {
      await Keychain.resetGenericPassword({ service: key });
    } catch (error) {
      console.error('Keychain removeItem error:', error);
    }
  },
};





const authPersistConfig = {
  key: "auth",
  storage: SecureStorage,
  whitelist:['token', 'user'],
  keyPrefix:'',
};


const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  

  [api.reducerPath]: api.reducer,
});


  

export const store = configureStore({


  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore all actions from redux-persist
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(api.middleware), // Add the RTK Query middleware

});


export const persistor = persistStore(store);

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;