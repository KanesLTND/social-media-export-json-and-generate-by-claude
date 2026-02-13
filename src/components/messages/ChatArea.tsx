import { useEffect, useRef } from 'react';
import { useAppStore } from '@/store';
import { Avatar } from '@/components/common/Avatar';
import { MessageBubble } from './MessageBubble';
import { MessageInput } from './MessageInput';

interface ChatAreaProps {
  conversationId: string;
  onBack: () => void;
}

export function ChatArea({ conversationId, onBack }: ChatAreaProps) {
  const { conversations, messages, sendMessage } = useAppStore();
  const conversation = conversations.find((c) => c.id === conversationId);
  const chatMessages = messages[conversationId] ?? [];
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages.length]);

  if (!conversation) {
    return (
      <div className="h-full bg-card-dark-1 rounded-card flex items-center justify-center">
        <p className="text-text-muted">Conversation not found</p>
      </div>
    );
  }

  return (
    <div className="h-full bg-card-dark-1 rounded-card flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-border-subtle">
        <button onClick={onBack} className="md:hidden text-text-muted hover:text-text-light">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <div className="relative">
          <Avatar src={conversation.participant.avatarUrl} alt={conversation.participant.name} size="sm" />
          {conversation.isOnline && (
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-card-dark-1" />
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-text-light">{conversation.participant.name}</p>
          <p className="text-xs text-text-muted">
            {conversation.isOnline ? 'Online' : 'Offline'}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-hide p-4 space-y-3">
        {chatMessages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isMine={msg.senderId === 'u1'} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <MessageInput onSend={(content) => sendMessage(conversationId, content)} />
    </div>
  );
}
