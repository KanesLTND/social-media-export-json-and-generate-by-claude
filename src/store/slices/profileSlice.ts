import type { StateCreator } from 'zustand';
import type { User, UserProfile, Post, ProfileTab } from '@/types';

export interface ProfileSlice {
  currentUser: User | null;
  profileUser: User | null;
  viewingUser: UserProfile | null;
  profileTab: ProfileTab;
  userPosts: Post[];
  likedPosts: Post[];
  setCurrentUser: (user: User) => void;
  setProfileUser: (user: User) => void;
  setViewingUser: (user: UserProfile) => void;
  setProfileTab: (tab: ProfileTab) => void;
  setUserPosts: (posts: Post[]) => void;
  setLikedPosts: (posts: Post[]) => void;
  toggleFollowProfile: () => void;
}

export const createProfileSlice: StateCreator<ProfileSlice> = (set) => ({
  currentUser: null,
  profileUser: null,
  viewingUser: null,
  profileTab: 'posts',
  userPosts: [],
  likedPosts: [],
  setCurrentUser: (user) => set({ currentUser: user }),
  setProfileUser: (user) => set({ profileUser: user }),
  setViewingUser: (user) => set({ viewingUser: user }),
  setProfileTab: (tab) => set({ profileTab: tab }),
  setUserPosts: (posts) => set({ userPosts: posts }),
  setLikedPosts: (posts) => set({ likedPosts: posts }),
  toggleFollowProfile: () =>
    set((state) => {
      if (!state.profileUser) return state;
      const isFollowing = !state.profileUser.isFollowing;
      return {
        profileUser: {
          ...state.profileUser,
          isFollowing,
          stats: {
            ...state.profileUser.stats,
            followers: state.profileUser.stats.followers + (isFollowing ? 1 : -1),
          },
        },
      };
    }),
});
