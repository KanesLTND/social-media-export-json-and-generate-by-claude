import type { StateCreator } from 'zustand';
import type { NavTab } from '@/types';

export interface NavigationSlice {
  activeTab: NavTab;
  isMobileSidebarOpen: boolean;
  setActiveTab: (tab: NavTab) => void;
  toggleMobileSidebar: () => void;
  closeMobileSidebar: () => void;
}

export const createNavigationSlice: StateCreator<NavigationSlice> = (set) => ({
  activeTab: 'home',
  isMobileSidebarOpen: false,
  setActiveTab: (tab) => set({ activeTab: tab }),
  toggleMobileSidebar: () =>
    set((state) => ({ isMobileSidebarOpen: !state.isMobileSidebarOpen })),
  closeMobileSidebar: () => set({ isMobileSidebarOpen: false }),
});
