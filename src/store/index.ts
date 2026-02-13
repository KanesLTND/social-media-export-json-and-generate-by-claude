import { create } from 'zustand';
import { createProfileSlice, type ProfileSlice } from './slices/profileSlice';
import { createFeedSlice, type FeedSlice } from './slices/feedSlice';
import { createSuggestionsSlice, type SuggestionsSlice } from './slices/suggestionsSlice';
import { createNavigationSlice, type NavigationSlice } from './slices/navigationSlice';
import { createNotificationsSlice, type NotificationsSlice } from './slices/notificationsSlice';
import { createMessagesSlice, type MessagesSlice } from './slices/messagesSlice';
import { createExploreSlice, type ExploreSlice } from './slices/exploreSlice';

export type AppStore = ProfileSlice &
  FeedSlice &
  SuggestionsSlice &
  NavigationSlice &
  NotificationsSlice &
  MessagesSlice &
  ExploreSlice;

export const useAppStore = create<AppStore>()((...a) => ({
  ...createProfileSlice(...a),
  ...createFeedSlice(...a),
  ...createSuggestionsSlice(...a),
  ...createNavigationSlice(...a),
  ...createNotificationsSlice(...a),
  ...createMessagesSlice(...a),
  ...createExploreSlice(...a),
}));
