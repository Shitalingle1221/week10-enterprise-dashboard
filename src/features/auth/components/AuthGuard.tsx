// src/features/auth/components/AuthGuard.tsx

import { Navigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';
import type { User } from '@/types/api.types';

interface AuthGuardProps {
  children: React.ReactNode;
  allowedRoles?: User['role'][];
}

export const AuthGuard = ({ children, allowedRoles }: AuthGuardProps) => {
  const { token, user } = useAppSelector((state) => state.auth);

  const location = useLocation();

  if (!token) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && (!user || !allowedRoles.includes(user.role))) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
