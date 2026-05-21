// src/services/api/dashboardAPI.ts

import baseApi from './baseApi';

// ==========================================
// TYPES
// ==========================================

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  revenue: number;
  growth: number;
}

// ==========================================
// API
// ==========================================

export const dashboardApi =
  baseApi.injectEndpoints({
    endpoints: (builder) => ({

      getStats: builder.query<
        DashboardStats,
        void
      >({
        query: () => ({
          url: '/dashboard/stats',
          method: 'GET',
        }),

        providesTags: ['Dashboard'],
      }),
    }),
  });

export const {
  useGetStatsQuery,
} = dashboardApi;