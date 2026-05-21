// In-memory notification storage (replace with database in production)
const notifications = new Map();
let notificationIdCounter = 1;

export const getNotifications = async (req, res) => {
  try {
    const userNotifications = Array.from(notifications.values())
      .filter(n => n.userId === req.user.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    res.json(userNotifications);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = notifications.get(parseInt(id));

    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' });
    }

    if (notification.userId !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    notification.read = true;
    notifications.set(notification.id, notification);

    res.json(notification);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const markAllAsRead = async (req, res) => {
  try {
    Array.from(notifications.values())
      .filter(n => n.userId === req.user.id)
      .forEach(n => {
        n.read = true;
        notifications.set(n.id, n);
      });

    res.json({ message: 'All notifications marked as read' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = notifications.get(parseInt(id));

    if (!notification) {
      return res.status(404).json({ error: 'Notification not found' });
    }

    if (notification.userId !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    notifications.delete(notification.id);

    res.json({ message: 'Notification deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createNotification = (userId, message, type = 'info') => {
  const notification = {
    id: notificationIdCounter++,
    userId,
    message,
    type,
    read: false,
    createdAt: new Date().toISOString(),
  };
  notifications.set(notification.id, notification);
  return notification;
};
