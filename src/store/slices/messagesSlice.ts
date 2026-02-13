import type { StateCreator } from 'zustand';
import type { Conversation, Message } from '@/types';

export interface MessagesSlice {
  conversations: Conversation[];
  activeConversationId: string | null;
  messages: Record<string, Message[]>;
  messagesSearchQuery: string;
  setConversations: (conversations: Conversation[]) => void;
  setActiveConversation: (id: string | null) => void;
  setMessages: (conversationId: string, messages: Message[]) => void;
  sendMessage: (conversationId: string, content: string) => void;
  setMessagesSearchQuery: (query: string) => void;
}

export const createMessagesSlice: StateCreator<MessagesSlice> = (set) => ({
  conversations: [],
  activeConversationId: null,
  messages: {},
  messagesSearchQuery: '',
  setConversations: (conversations) => set({ conversations }),
  setActiveConversation: (id) => set({ activeConversationId: id }),
  setMessages: (conversationId, msgs) =>
    set((state) => ({
      messages: { ...state.messages, [conversationId]: msgs },
    })),
  sendMessage: (conversationId, content) =>
    set((state) => {
      const newMsg: Message = {
        id: `m-${Date.now()}`,
        senderId: 'u1',
        content,
        createdAt: new Date().toISOString(),
        isRead: true,
      };
      const existing = state.messages[conversationId] ?? [];
      return {
        messages: { ...state.messages, [conversationId]: [...existing, newMsg] },
        conversations: state.conversations.map((c) =>
          c.id === conversationId
            ? { ...c, lastMessage: { content, createdAt: newMsg.createdAt } }
            : c
        ),
      };
    }),
  setMessagesSearchQuery: (query) => set({ messagesSearchQuery: query }),
});
