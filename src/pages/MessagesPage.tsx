import { useParams } from 'react-router-dom';
import { useAppStore } from '@/store';
import { ConversationSidebar } from '@/components/messages/ConversationSidebar';
import { ChatArea } from '@/components/messages/ChatArea';

export function MessagesPage() {
  const { conversationId } = useParams();
  const activeConversationId = useAppStore((s) => s.activeConversationId);
  const setActiveConversation = useAppStore((s) => s.setActiveConversation);

  const activeId = conversationId ?? activeConversationId;

  return (
    <div className="flex h-[calc(100vh-2rem)] md:h-[calc(100vh-2rem)] gap-4">
      {/* Conversation List - always visible on desktop, hidden when chat active on mobile */}
      <div className={`w-full md:w-[320px] shrink-0 ${activeId ? 'hidden md:block' : 'block'}`}>
        <ConversationSidebar
          activeId={activeId}
          onSelect={(id) => setActiveConversation(id)}
        />
      </div>

      {/* Chat Area - visible when conversation selected */}
      <div className={`flex-1 min-w-0 ${activeId ? 'block' : 'hidden md:block'}`}>
        {activeId ? (
          <ChatArea
            conversationId={activeId}
            onBack={() => setActiveConversation(null)}
          />
        ) : (
          <div className="h-full bg-card-dark-1 rounded-card flex items-center justify-center">
            <p className="text-text-muted">Select a conversation to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
}
