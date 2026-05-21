import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { DashboardStats } from '@/types/api.types';

interface ChartPoint {
  label: string;
  value: number;
}

interface DashboardFilters {
  search: string;
  status: 'all' | 'open' | 'won' | 'lost';
  startDate: string | null;
  endDate: string | null;
}

interface LiveMetrics {
  sales: number;
  activeUsers: number;
  conversionRate: number;
  updatedAt: string | null;
}

interface DashboardState {
  selectedPeriod: string;
  stats: DashboardStats | null;
  charts: ChartPoint[];
  error: string | null;
  filters: DashboardFilters;
  visibleWidgets: string[];
  liveMetrics: LiveMetrics;
}

const initialState: DashboardState = {
  selectedPeriod: '7d',
  stats: null,
  charts: [],
  error: null,
  filters: {
    search: '',
    status: 'all',
    startDate: null,
    endDate: null,
  },
  visibleWidgets: ['metrics', 'sales-performance', 'lead-sources', 'pipeline', 'opportunities'],
  liveMetrics: {
    sales: 1234,
    activeUsers: 1234,
    conversionRate: 3.2,
    updatedAt: null,
  },
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setSelectedPeriod: (state, action: PayloadAction<string>) => {
      state.selectedPeriod = action.payload;
    },
    setStats: (state, action: PayloadAction<DashboardStats>) => {
      state.stats = action.payload;
      state.error = null;
    },
    setCharts: (state, action: PayloadAction<ChartPoint[]>) => {
      state.charts = action.payload;
    },
    setDashboardError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setFilters: (state, action: PayloadAction<Partial<DashboardFilters>>) => {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };
    },
    toggleWidgetVisibility: (state, action: PayloadAction<string>) => {
      const widget = action.payload;
      if (state.visibleWidgets.includes(widget)) {
        state.visibleWidgets = state.visibleWidgets.filter((item) => item !== widget);
        return;
      }

      state.visibleWidgets.push(widget);
    },
    updateLiveMetrics: (state, action: PayloadAction<Partial<LiveMetrics>>) => {
      state.liveMetrics = {
        ...state.liveMetrics,
        ...action.payload,
        updatedAt: new Date().toISOString(),
      };
    },
  },
});

export const {
  setSelectedPeriod,
  setStats,
  setCharts,
  setDashboardError,
  setFilters,
  toggleWidgetVisibility,
  updateLiveMetrics,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
