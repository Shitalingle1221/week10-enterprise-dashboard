import { useEffect, useState } from 'react';
import { Snackbar, Alert, AlertColor } from '@mui/material';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { markAsRead } from '@/features/notifications/slices/notificationsSlice';

export const NotificationToast = () => {
  const dispatch = useAppDispatch();
  const { notifications } = useAppSelector((state) => state.notifications);
  const [open, setOpen] = useState(false);
  const [currentNotification, setCurrentNotification] = useState<any>(null);

  useEffect(() => {
    const unreadNotification = notifications.find((n) => !n.read);
    if (unreadNotification && !open) {
      setCurrentNotification(unreadNotification);
      setOpen(true);
    }
  }, [notifications, open]);

  const handleClose = () => {
    setOpen(false);
    if (currentNotification) {
      dispatch(markAsRead(currentNotification.id));
    }
  };

  const getSeverity = (type: string): AlertColor => {
    switch (type) {
      case 'error':
        return 'error';
      case 'warning':
        return 'warning';
      case 'success':
        return 'success';
      default:
        return 'info';
    }
  };

  return (
    <Snackbar
      open={open}
      autoHideDuration={5000}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
    >
      <Alert onClose={handleClose} severity={getSeverity(currentNotification?.type || 'info')}>
        {currentNotification?.message}
      </Alert>
    </Snackbar>
  );
};
