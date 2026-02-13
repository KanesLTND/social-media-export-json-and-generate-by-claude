import type { StateCreator } from 'zustand';
import type { User, TrendingTopic } from '@/types';

export interface SuggestionsSlice {
  whoToFollow: User[];
  trendingTopics: TrendingTopic[];
  setWhoToFollow: (users: User[]) => void;
  setTrendingTopics: (topics: TrendingTopic[]) => void;
  toggleFollowSuggestion: (userId: string) => void;
}

export const createSuggestionsSlice: StateCreator<SuggestionsSlice> = (set) => ({
  whoToFollow: [],
  trendingTopics: [],
  setWhoToFollow: (users) => set({ whoToFollow: users }),
  setTrendingTopics: (topics) => set({ trendingTopics: topics }),
  toggleFollowSuggestion: (userId) =>
    set((state) => ({
      whoToFollow: state.whoToFollow.map((u) =>
        u.id === userId
          ? {
              ...u,
              isFollowing: !u.isFollowing,
              stats: {
                ...u.stats,
                followers: u.stats.followers + (u.isFollowing ? -1 : 1),
              },
            }
          : u
      ),
    })),
});
