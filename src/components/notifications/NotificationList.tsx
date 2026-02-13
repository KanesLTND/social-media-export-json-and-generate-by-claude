import { useAppStore } from '@/store';
import { NotificationItem } from './NotificationItem';

export function NotificationList() {
  const notifications = useAppStore((s) => s.notifications);

  if (notifications.length === 0) {
    return (
      <div className="text-center py-12 text-text-muted">
        <p>No notifications yet</p>
      </div>
    );
  }

  return (
    <div className="bg-card-dark-1 rounded-card overflow-hidden divide-y divide-border-subtle">
      {notifications.map((notification) => (
        <NotificationItem key={notification.id} notification={notification} />
      ))}
    </div>
  );
}
