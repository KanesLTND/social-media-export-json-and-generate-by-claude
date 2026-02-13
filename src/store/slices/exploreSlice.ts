import type { StateCreator } from 'zustand';
import type { SearchCategory, DiscoverCard } from '@/types';

export interface ExploreSlice {
  exploreSearchQuery: string;
  activeCategory: SearchCategory;
  discoverCards: DiscoverCard[];
  setExploreSearchQuery: (query: string) => void;
  setActiveCategory: (category: SearchCategory) => void;
  setDiscoverCards: (cards: DiscoverCard[]) => void;
}

export const createExploreSlice: StateCreator<ExploreSlice> = (set) => ({
  exploreSearchQuery: '',
  activeCategory: 'all',
  discoverCards: [],
  setExploreSearchQuery: (query) => set({ exploreSearchQuery: query }),
  setActiveCategory: (category) => set({ activeCategory: category }),
  setDiscoverCards: (cards) => set({ discoverCards: cards }),
});
