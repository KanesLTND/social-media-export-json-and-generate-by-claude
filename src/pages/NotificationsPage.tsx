import { useAppStore } from '@/store';
import { NotificationList } from '@/components/notifications/NotificationList';

export function NotificationsPage() {
  const { notifications, markAllAsRead } = useAppStore();
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-text-light">Notifications</h1>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="text-sm text-primary hover:text-primary-hover transition-colors"
          >
            Mark all as read
          </button>
        )}
      </div>
      <NotificationList />
    </div>
  );
}
