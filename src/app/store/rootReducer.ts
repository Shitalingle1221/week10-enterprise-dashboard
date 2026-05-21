import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import authReducer from '@/features/auth/authSlice';
import dashboardReducer from '@/features/dashboard/slices/dashboardSlice';
import notificationsReducer from '@/features/notifications/slices/notificationsSlice';
import uiReducer from '@/features/ui/slices/uiSlice';
import baseApi from '@/services/api/baseApi';

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['user', 'token'],
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  dashboard: dashboardReducer,
  notifications: notificationsReducer,
  ui: uiReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
