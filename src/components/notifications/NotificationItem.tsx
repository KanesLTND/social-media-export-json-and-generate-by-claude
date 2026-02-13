import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store';
import { Avatar } from '@/components/common/Avatar';
import { timeAgo } from '@/utils/formatDate';
import type { Notification, NotificationType } from '@/types';

const typeIcons: Record<NotificationType, { icon: string; color: string }> = {
  like: { icon: '❤️', color: 'text-red-500' },
  comment: { icon: '💬', color: 'text-blue-400' },
  follow: { icon: '👤', color: 'text-primary' },
  mention: { icon: '@', color: 'text-purple-400' },
  repost: { icon: '🔄', color: 'text-green-400' },
};

interface NotificationItemProps {
  notification: Notification;
}

export function NotificationItem({ notification }: NotificationItemProps) {
  const markAsRead = useAppStore((s) => s.markAsRead);
  const navigate = useNavigate();
  const { icon } = typeIcons[notification.type];

  const handleClick = () => {
    markAsRead(notification.id);
    if (notification.type === 'follow') {
      navigate(`/profile/${notification.actor.username.slice(1)}`);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`w-full flex items-start gap-3 p-4 text-left transition-colors hover:bg-card-dark-2/50 ${
        !notification.isRead ? 'bg-card-dark-2/30' : ''
      }`}
    >
      {/* Notification type icon */}
      <span className="text-lg mt-0.5 shrink-0">{icon}</span>

      {/* Avatar */}
      <Avatar src={notification.actor.avatarUrl} alt={notification.actor.name} size="sm" />

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-light">
          <span className="font-medium">{notification.actor.name}</span>
          <span className="text-text-muted"> {notification.message}</span>
        </p>
        {notification.targetPost && (
          <p className="text-xs text-text-subtle mt-1 truncate">
            "{notification.targetPost.content}"
          </p>
        )}
        <p className="text-xs text-text-subtle mt-1">{timeAgo(notification.createdAt)}</p>
      </div>

      {/* Unread dot */}
      {!notification.isRead && (
        <div className="w-2 h-2 bg-primary rounded-full shrink-0 mt-2" />
      )}
    </button>
  );
}
