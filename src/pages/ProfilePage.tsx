import { useEffect } from 'react';
import { useAppStore } from '@/store';
import { profileUserFull, userOwnPosts, likedPosts } from '@/data/mockData';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { ProfileTabs } from '@/components/profile/ProfileTabs';
import { PostList } from '@/components/feed/PostList';
import { MediaGrid } from '@/components/profile/MediaGrid';

export function ProfilePage() {
  const { viewingUser, profileTab, userPosts, likedPosts: storeLikedPosts, setViewingUser, setUserPosts, setLikedPosts } = useAppStore();

  useEffect(() => {
    setViewingUser(profileUserFull);
    setUserPosts(userOwnPosts);
    setLikedPosts(likedPosts);
  }, [setViewingUser, setUserPosts, setLikedPosts]);

  if (!viewingUser) return null;

  return (
    <div className="space-y-4">
      <ProfileHeader user={viewingUser} />
      <ProfileTabs />
      {profileTab === 'posts' && <PostList posts={userPosts} />}
      {profileTab === 'likes' && <PostList posts={storeLikedPosts} />}
      {profileTab === 'media' && <MediaGrid posts={userPosts} />}
    </div>
  );
}
