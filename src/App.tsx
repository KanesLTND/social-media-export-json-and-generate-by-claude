import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAppStore } from '@/store';
import {
  profileUser,
  profileUserFull,
  posts,
  userOwnPosts,
  likedPosts,
  suggestedUsers,
  trendingTopics,
  notifications,
  conversations,
  messagesByConversation,
  discoverCards,
} from '@/data/mockData';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/HomePage';
import { ProfilePage } from '@/pages/ProfilePage';
import { ExplorePage } from '@/pages/ExplorePage';
import { NotificationsPage } from '@/pages/NotificationsPage';
import { MessagesPage } from '@/pages/MessagesPage';

function App() {
  const store = useAppStore();

  useEffect(() => {
    store.setProfileUser(profileUser);
    store.setViewingUser(profileUserFull);
    store.setPosts(posts);
    store.setUserPosts(userOwnPosts);
    store.setLikedPosts(likedPosts);
    store.setWhoToFollow(suggestedUsers);
    store.setTrendingTopics(trendingTopics);
    store.setNotifications(notifications);
    store.setConversations(conversations);
    store.setDiscoverCards(discoverCards);
    Object.entries(messagesByConversation).forEach(([id, msgs]) => {
      store.setMessages(id, msgs);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile/:username" element={<ProfilePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/messages/:conversationId" element={<MessagesPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
