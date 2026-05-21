import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '../store';
import { logout } from '@/features/auth/authSlice';
import { Box, CircularProgress } from '@mui/material';

const LoadingScreen = () => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f3f4f6',
    }}
  >
    <CircularProgress />
  </Box>
);

export const ReduxProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <Provider store={store}>
      <PersistGate
        loading={<LoadingScreen />}
        persistor={persistor}
        onBeforeLift={() => {
          // Validate auth state after rehydration
          const state = store.getState();
          const { token } = state.auth;

          // If token is missing, clear auth state
          if (!token) {
            store.dispatch(logout());
          }
        }}
      >
        {children}
      </PersistGate>
    </Provider>
  );
};
