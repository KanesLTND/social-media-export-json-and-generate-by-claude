import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useAppStore } from '@/store';
import { LeftSidebar } from './LeftSidebar';
import { RightSidebar } from './RightSidebar';
import { BottomNav } from './BottomNav';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { isMobileSidebarOpen, closeMobileSidebar } = useAppStore();
  const location = useLocation();

  const isMessagesPage = location.pathname.startsWith('/messages');
  const showRightSidebar =
    location.pathname === '/' || location.pathname.startsWith('/profile/');

  const gridCols = isMessagesPage
    ? 'grid-cols-1'
    : showRightSidebar
      ? 'grid-cols-1 md:grid-cols-[280px_1fr] xl:grid-cols-[300px_1fr_300px]'
      : 'grid-cols-1 md:grid-cols-[280px_1fr]';

  return (
    <div className="min-h-screen bg-bg-dark">
      {/* Mobile Sidebar Overlay */}
      {isMobileSidebarOpen && !isMessagesPage && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={closeMobileSidebar}
          />
          <div className="absolute left-0 top-0 bottom-0 w-[300px] bg-bg-dark p-4 overflow-y-auto scrollbar-hide animate-slide-in">
            <LeftSidebar />
          </div>
        </div>
      )}

      {/* Main Grid */}
      <div className={`mx-auto max-w-[1440px] grid ${gridCols} gap-4 md:gap-6 px-4`}>
        {/* Left Sidebar */}
        {!isMessagesPage && (
          <aside className="hidden md:block sticky top-0 h-screen overflow-y-auto scrollbar-hide py-4">
            <LeftSidebar />
          </aside>
        )}

        {/* Main Content */}
        <main className="min-h-screen py-4 pb-20 md:pb-4">
          {children}
        </main>

        {/* Right Sidebar */}
        {showRightSidebar && (
          <aside className="hidden xl:block sticky top-0 h-screen overflow-y-auto scrollbar-hide py-4">
            <RightSidebar />
          </aside>
        )}
      </div>

      {/* Bottom Nav - mobile only */}
      <BottomNav />
    </div>
  );
}
