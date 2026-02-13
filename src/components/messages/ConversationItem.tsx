import { Avatar } from '@/components/common/Avatar';
import { timeAgo } from '@/utils/formatDate';
import type { Conversation } from '@/types';

interface ConversationItemProps {
  conversation: Conversation;
  isActive: boolean;
  onSelect: (id: string) => void;
}

export function ConversationItem({ conversation, isActive, onSelect }: ConversationItemProps) {
  return (
    <button
      onClick={() => onSelect(conversation.id)}
      className={`w-full flex items-center gap-3 p-3 text-left transition-colors rounded-input ${
        isActive ? 'bg-card-dark-2' : 'hover:bg-card-dark-2/50'
      }`}
    >
      {/* Avatar with online indicator */}
      <div className="relative shrink-0">
        <Avatar src={conversation.participant.avatarUrl} alt={conversation.participant.name} size="md" />
        {conversation.isOnline && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card-dark-1" />
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-text-light truncate">
            {conversation.participant.name}
          </span>
          <span className="text-xs text-text-subtle shrink-0 ml-2">
            {timeAgo(conversation.lastMessage.createdAt)}
          </span>
        </div>
        <div className="flex items-center justify-between mt-0.5">
          <p className="text-xs text-text-muted truncate">{conversation.lastMessage.content}</p>
          {conversation.unreadCount > 0 && (
            <span className="ml-2 bg-primary text-black text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center shrink-0">
              {conversation.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
