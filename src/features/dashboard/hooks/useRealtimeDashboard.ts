import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { updateLiveMetrics } from '@/features/dashboard/slices/dashboardSlice';
import {
  addNotification,
  setConnectionStatus,
} from '@/features/notifications/slices/notificationsSlice';
import { getWebSocketService } from '@/services/websocket/WebSocketService';
import type { Notification } from '@/types/api.types';

interface DashboardStreamMessage {
  type: 'dashboard:update' | 'notification';
  payload: Record<string, unknown>;
}

const isDashboardStreamMessage = (data: unknown): data is DashboardStreamMessage => {
  return Boolean(data && typeof data === 'object' && 'type' in data && 'payload' in data);
};

const isNotification = (payload: unknown): payload is Notification => {
  return Boolean(
    payload &&
    typeof payload === 'object' &&
    'id' in payload &&
    'message' in payload &&
    'type' in payload &&
    'read' in payload &&
    'createdAt' in payload
  );
};

export const useRealtimeDashboard = () => {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);
  const liveMetrics = useAppSelector((state) => state.dashboard.liveMetrics);
  const isConnected = useAppSelector((state) => state.notifications.isConnected);

  useEffect(() => {
    if (!token) {
      return undefined;
    }

    const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:3001';
    const wsService = getWebSocketService(wsUrl);

    const unsubscribeMessage = wsService.onMessage((data) => {
      if (!isDashboardStreamMessage(data)) {
        return;
      }

      if (data.type === 'dashboard:update') {
        dispatch(updateLiveMetrics(data.payload));
      }

      if (data.type === 'notification' && isNotification(data.payload)) {
        dispatch(addNotification(data.payload));
      }
    });

    const unsubscribeState = wsService.onStateChange((state) => {
      dispatch(setConnectionStatus(state === 'connected'));
    });

    wsService.connect(token);

    return () => {
      unsubscribeMessage();
      unsubscribeState();
    };
  }, [dispatch, token]);

  return {
    liveMetrics,
    isConnected,
  };
};
