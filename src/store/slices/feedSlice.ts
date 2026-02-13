import type { StateCreator } from 'zustand';
import type { Post } from '@/types';

export interface FeedSlice {
  posts: Post[];
  setPosts: (posts: Post[]) => void;
  toggleLike: (postId: string) => void;
  toggleBookmark: (postId: string) => void;
}

export const createFeedSlice: StateCreator<FeedSlice> = (set) => ({
  posts: [],
  setPosts: (posts) => set({ posts }),
  toggleLike: (postId) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              isLiked: !p.isLiked,
              engagement: {
                ...p.engagement,
                likes: p.engagement.likes + (p.isLiked ? -1 : 1),
              },
            }
          : p
      ),
    })),
  toggleBookmark: (postId) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p.id === postId ? { ...p, isBookmarked: !p.isBookmarked } : p
      ),
    })),
});
