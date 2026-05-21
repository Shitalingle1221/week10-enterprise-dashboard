import { useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { logout } from '@/features/auth/authSlice';
import type { User } from '@/types/api.types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { token, user } = useAppSelector((state) => state.auth);

  const isAuthenticated = Boolean(token);

  const hasRole = useCallback(
    (roles: User['role'] | User['role'][]) => {
      if (!user) {
        return false;
      }

      const allowedRoles = Array.isArray(roles) ? roles : [roles];
      return allowedRoles.includes(user.role);
    },
    [user]
  );

  const signOut = useCallback(() => {
    dispatch(logout());
    navigate('/auth/login', { replace: true });
  }, [dispatch, navigate]);

  return useMemo(
    () => ({
      user,
      token,
      isAuthenticated,
      isAdmin: user?.role === 'admin',
      hasRole,
      signOut,
    }),
    [hasRole, isAuthenticated, signOut, token, user]
  );
};
