// src/features/auth/components/PublicRoute.tsx

import { Navigate } from 'react-router-dom';
import { useAppSelector } from '@/app/hooks';

interface PublicRouteProps {
  children: React.ReactNode;
}

export const PublicRoute = ({ children }: PublicRouteProps) => {
  const token = useAppSelector((state) => state.auth.token);

  if (token) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
