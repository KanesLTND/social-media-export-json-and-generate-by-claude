import { useState } from 'react';
import { useAppStore } from '@/store';
import { ConversationItem } from './ConversationItem';

interface ConversationSidebarProps {
  activeId: string | null;
  onSelect: (id: string) => void;
}

export function ConversationSidebar({ activeId, onSelect }: ConversationSidebarProps) {
  const conversations = useAppStore((s) => s.conversations);
  const [search, setSearch] = useState('');

  const filtered = search
    ? conversations.filter((c) =>
        c.participant.name.toLowerCase().includes(search.toLowerCase())
      )
    : conversations;

  return (
    <div className="h-full bg-card-dark-1 rounded-card flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border-subtle">
        <h2 className="text-xl font-extrabold text-text-light mb-3">Messages</h2>
        <input
          type="text"
          placeholder="Search conversations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-card-dark-2 text-text-light rounded-input py-2 px-3 text-sm outline-none placeholder:text-text-subtle focus:ring-1 focus:ring-primary/30"
        />
      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide p-2 space-y-1">
        {filtered.length === 0 ? (
          <p className="text-center text-text-muted text-sm py-8">No conversations found</p>
        ) : (
          filtered.map((conv) => (
            <ConversationItem
              key={conv.id}
              conversation={conv}
              isActive={conv.id === activeId}
              onSelect={onSelect}
            />
          ))
        )}
      </div>
    </div>
  );
}
