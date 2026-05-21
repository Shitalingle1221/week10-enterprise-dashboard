import { isAction, Middleware } from '@reduxjs/toolkit';

export const apiMiddleware: Middleware = () => (next) => (action) => {
  if (isAction(action) && action.type.startsWith('api/')) {
    return next(action);
  }

  return next(action);
};
