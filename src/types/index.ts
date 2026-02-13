export interface User {
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  bio?: string;
  stats: {
    posts: number;
    followers: number;
    following: number;
  };
  isFollowing: boolean;
}

export interface UserProfile extends User {
  coverImageUrl: string;
  location?: string;
  website?: string;
  joinedDate: string;
}

export interface Post {
  id: string;
  author: Pick<User, 'id' | 'name' | 'username' | 'avatarUrl'>;
  content: string;
  images: string[];
  createdAt: string;
  engagement: {
    likes: number;
    comments: number;
    shares: number;
    views: number;
  };
  isLiked: boolean;
  isBookmarked: boolean;
}

export interface TrendingTopic {
  id: string;
  hashtag: string;
  postCount: number;
  category?: string;
}

export type NavTab = 'home' | 'search' | 'notifications' | 'messages' | 'profile';

export type ProfileTab = 'posts' | 'likes' | 'media';

export type NotificationType = 'like' | 'comment' | 'follow' | 'mention' | 'repost';

export interface Notification {
  id: string;
  type: NotificationType;
  actor: Pick<User, 'id' | 'name' | 'username' | 'avatarUrl'>;
  targetPost?: Pick<Post, 'id' | 'content'>;
  message: string;
  createdAt: string;
  isRead: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  createdAt: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participant: Pick<User, 'id' | 'name' | 'username' | 'avatarUrl'>;
  lastMessage: Pick<Message, 'content' | 'createdAt'>;
  unreadCount: number;
  isOnline: boolean;
}

export type SearchCategory = 'all' | 'people' | 'posts' | 'hashtags';

export interface DiscoverCard {
  id: string;
  title: string;
  imageUrl: string;
  category: string;
  postCount: number;
}
