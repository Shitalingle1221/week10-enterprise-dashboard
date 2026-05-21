import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { setFilters, setSelectedPeriod, toggleWidgetVisibility } from '@/features/dashboard/slices/dashboardSlice';

export const useDashboardCustomization = () => {
  const dispatch = useAppDispatch();
  const { filters, selectedPeriod, visibleWidgets } = useAppSelector((state) => state.dashboard);

  const changePeriod = useCallback(
    (period: string) => {
      dispatch(setSelectedPeriod(period));
    },
    [dispatch]
  );

  const updateSearch = useCallback(
    (search: string) => {
      dispatch(setFilters({ search }));
    },
    [dispatch]
  );

  const toggleWidget = useCallback(
    (widgetId: string) => {
      dispatch(toggleWidgetVisibility(widgetId));
    },
    [dispatch]
  );

  return {
    filters,
    selectedPeriod,
    visibleWidgets,
    changePeriod,
    updateSearch,
    toggleWidget,
  };
};
