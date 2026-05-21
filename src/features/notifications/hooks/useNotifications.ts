import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { addNotification, setConnectionStatus } from '@/features/notifications/slices/notificationsSlice';
import { getWebSocketService } from '@/services/websocket/WebSocketService';
import { useAppSelector as useAuthSelector } from '@/app/hooks';

export const useNotifications = () => {
  const dispatch = useAppDispatch();
  const { token } = useAuthSelector((state) => state.auth);
  const { isConnected } = useAppSelector((state) => state.notifications);

  useEffect(() => {
    if (!token) return;

    const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:3001';
    const wsService = getWebSocketService(wsUrl);

    // Subscribe to WebSocket messages
    const unsubscribeMessage = wsService.onMessage((data) => {
      if (data.type === 'notification') {
        dispatch(addNotification(data.payload));
      }
    });

    // Subscribe to connection state changes
    const unsubscribeState = wsService.onStateChange((state) => {
      dispatch(setConnectionStatus(state === 'connected'));
    });

    // Connect to WebSocket
    wsService.connect(token);

    return () => {
      unsubscribeMessage();
      unsubscribeState();
      wsService.disconnect();
    };
  }, [token, dispatch]);

  return { isConnected };
};
