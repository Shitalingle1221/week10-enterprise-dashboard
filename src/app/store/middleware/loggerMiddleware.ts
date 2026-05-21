import { Middleware } from '@reduxjs/toolkit';

export const loggerMiddleware: Middleware = (store) => (next) => (action) => {
  const mode = (import.meta.env as { MODE?: string }).MODE;

  if (mode !== 'development') {
    return next(action);
  }

  console.log('Dispatching:', action);
  const result = next(action);
  console.log('Next State:', store.getState());
  return result;
};
