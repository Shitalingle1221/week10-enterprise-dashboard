// src/app/router/index.tsx

import { lazy, Suspense } from 'react';

import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';

import { AuthGuard } from '@/features/auth/components/AuthGuard';

import { PublicRoute } from '@/features/auth/components/PublicRoute';

import { DashboardLayout } from '@/components/templates/DashboardLayout';

import { AuthLayout } from '@/components/templates/AuthLayout';

const Dashboard = lazy(() =>
  import('@/pages/Dashboard').then((m) => ({
    default: m.Dashboard,
  }))
);

const Login = lazy(() => import('@/pages/Login'));

const Register = lazy(() =>
  import('@/pages/Register').then((m) => ({
    default: m.Register,
  }))
);

const Analytics = lazy(() =>
  import('@/pages/Analytics').then((m) => ({
    default: m.Analytics,
  }))
);

const Reports = lazy(() =>
  import('@/pages/Reports/index').then((m) => ({
    default: m.Reports,
  }))
);

const Users = lazy(() =>
  import('@/pages/Users/index').then((m) => ({
    default: m.Users,
  }))
);

const Settings = lazy(() =>
  import('@/pages/Settings').then((m) => ({
    default: m.Settings,
  }))
);

const Loader = () => (
  <div
    style={{
      padding: '2rem',
    }}
  >
    Loading...
  </div>
);

export const router = createBrowserRouter([
  // PUBLIC AUTH ROUTES

  {
    path: '/auth',

    element: (
      <PublicRoute>
        <AuthLayout>
          <Outlet />
        </AuthLayout>
      </PublicRoute>
    ),

    children: [
      {
        index: true,

        element: <Navigate to="/auth/login" replace />,
      },

      {
        path: 'login',

        element: (
          <Suspense fallback={<Loader />}>
            <Login />
          </Suspense>
        ),
      },

      {
        path: 'register',

        element: (
          <Suspense fallback={<Loader />}>
            <Register />
          </Suspense>
        ),
      },
    ],
  },

  // BACKWARD-COMPATIBLE AUTH REDIRECTS

  {
    path: '/login',

    element: <Navigate to="/auth/login" replace />,
  },

  {
    path: '/register',

    element: <Navigate to="/auth/register" replace />,
  },

  // AUTHENTICATED APP ROUTES

  {
    path: '/',

    element: (
      <AuthGuard>
        <DashboardLayout />
      </AuthGuard>
    ),

    children: [
      {
        index: true,

        element: (
          <Suspense fallback={<Loader />}>
            <Dashboard />
          </Suspense>
        ),
      },

      {
        path: 'dashboard',

        element: <Navigate to="/" replace />,
      },

      {
        path: 'dashboard/analytics',

        element: (
          <Suspense fallback={<Loader />}>
            <Analytics />
          </Suspense>
        ),
      },

      {
        path: 'dashboard/reports',

        element: (
          <Suspense fallback={<Loader />}>
            <Reports />
          </Suspense>
        ),
      },

      {
        path: 'users/*',

        element: (
          <AuthGuard allowedRoles={['admin']}>
            <Suspense fallback={<Loader />}>
              <Users />
            </Suspense>
          </AuthGuard>
        ),
      },

      {
        path: 'settings/*',

        element: (
          <Suspense fallback={<Loader />}>
            <Settings />
          </Suspense>
        ),
      },
    ],
  },

  // FALLBACK

  {
    path: '*',

    element: <Navigate to="/auth/login" replace />,
  },
]);
