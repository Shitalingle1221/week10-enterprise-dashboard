import type { ComponentType } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/hooks/useAuth';
import type { User } from '@/types/api.types';

export const withAuth = <P extends object>(
  WrappedComponent: ComponentType<P>,
  allowedRoles?: User['role'][]
) => {
  const GuardedComponent = (props: P) => {
    const location = useLocation();
    const { isAuthenticated, user } = useAuth();

    if (!isAuthenticated) {
      return <Navigate to="/auth/login" state={{ from: location }} replace />;
    }

    if (allowedRoles && (!user || !allowedRoles.includes(user.role))) {
      return <Navigate to="/" replace />;
    }

    return <WrappedComponent {...props} />;
  };

  GuardedComponent.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return GuardedComponent;
};
