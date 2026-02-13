import type { User, UserProfile, Post, TrendingTopic, Notification, Conversation, Message, DiscoverCard } from '@/types';

export const profileUser: User = {
  id: 'u1',
  name: 'Elvizoode M',
  username: '@elvizoodem',
  avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face',
  bio: "Hello ,I'm UI / UX designer.Open to the new Project",
  stats: { posts: 143, followers: 152_000, following: 134 },
  isFollowing: false,
};

export const profileUserFull: UserProfile = {
  ...profileUser,
  coverImageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=300&fit=crop',
  location: 'San Francisco, CA',
  website: 'elvizoodem.design',
  joinedDate: '2024-03-15',
};

export const suggestedUsers: User[] = [
  {
    id: 'u2',
    name: 'Sujon',
    username: '@sujon_ahmed',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    stats: { posts: 89, followers: 23_400, following: 210 },
    isFollowing: false,
  },
  {
    id: 'u3',
    name: 'Jobaer',
    username: '@jobaer_dev',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    stats: { posts: 56, followers: 12_800, following: 98 },
    isFollowing: false,
  },
  {
    id: 'u4',
    name: 'Sarah K.',
    username: '@sarah_designs',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    stats: { posts: 234, followers: 45_600, following: 312 },
    isFollowing: false,
  },
  {
    id: 'u5',
    name: 'Alex Chen',
    username: '@alex_ux',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    stats: { posts: 167, followers: 34_200, following: 189 },
    isFollowing: false,
  },
];

export const posts: Post[] = [
  {
    id: 'p1',
    author: { id: 'u6', name: 'Ahmed MK', username: '@ahmed_mk', avatarUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcabd9c?w=100&h=100&fit=crop&crop=face' },
    content: 'When your brain has too many tabs open 😂',
    images: ['https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop'],
    createdAt: '2026-02-12T10:30:00Z',
    engagement: { likes: 1_243, comments: 89, shares: 34, views: 15_600 },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: 'p2',
    author: { id: 'u7', name: 'Adil Designer', username: '@Adil_Designer', avatarUrl: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&crop=face' },
    content: 'Hello 😎, take a glimpse of my latest project—a food delivery mobile app design. Crafted with love and a sprinkle of creativity! 🍕📱',
    images: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=500&fit=crop', 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=500&fit=crop'],
    createdAt: '2026-02-11T15:45:00Z',
    engagement: { likes: 2_890, comments: 156, shares: 78, views: 42_300 },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: 'p3',
    author: { id: 'u8', name: 'Design Weekly', username: '@design_weekly', avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    content: 'Top 5 design trends to watch in 2026. Which one is your favorite? Let us know in the comments! 🎨✨',
    images: [],
    createdAt: '2026-02-10T08:00:00Z',
    engagement: { likes: 5_400, comments: 312, shares: 198, views: 89_000 },
    isLiked: false,
    isBookmarked: false,
  },
];

export const userOwnPosts: Post[] = [
  {
    id: 'up1',
    author: { id: 'u1', name: 'Elvizoode M', username: '@elvizoodem', avatarUrl: profileUser.avatarUrl },
    content: 'Just finished a new dashboard design concept! What do you think? 🎨',
    images: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'],
    createdAt: '2026-02-11T09:00:00Z',
    engagement: { likes: 890, comments: 45, shares: 23, views: 8_900 },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: 'up2',
    author: { id: 'u1', name: 'Elvizoode M', username: '@elvizoodem', avatarUrl: profileUser.avatarUrl },
    content: 'Design is not just what it looks like. Design is how it works. 💡',
    images: [],
    createdAt: '2026-02-09T14:20:00Z',
    engagement: { likes: 2_340, comments: 78, shares: 156, views: 34_500 },
    isLiked: false,
    isBookmarked: false,
  },
  {
    id: 'up3',
    author: { id: 'u1', name: 'Elvizoode M', username: '@elvizoodem', avatarUrl: profileUser.avatarUrl },
    content: 'New mobile app concept for a fitness tracker. Swipe to see all screens! 💪📱',
    images: ['https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400&h=500&fit=crop', 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=500&fit=crop'],
    createdAt: '2026-02-07T11:30:00Z',
    engagement: { likes: 1_567, comments: 92, shares: 67, views: 21_000 },
    isLiked: false,
    isBookmarked: false,
  },
];

export const likedPosts: Post[] = [posts[0], posts[1]];

export const trendingTopics: TrendingTopic[] = [
  { id: 't1', hashtag: '#ui_designer', postCount: 142_000, category: 'Design' },
  { id: 't2', hashtag: '#ux_designer', postCount: 100_000, category: 'Design' },
  { id: 't3', hashtag: '#food_delivery_app', postCount: 120_000, category: 'Technology' },
  { id: 't4', hashtag: '#figma_tips', postCount: 87_000, category: 'Design' },
];

export const notifications: Notification[] = [
  { id: 'n1', type: 'like', actor: { id: 'u2', name: 'Sujon', username: '@sujon_ahmed', avatarUrl: suggestedUsers[0].avatarUrl }, targetPost: { id: 'up1', content: 'Just finished a new dashboard design concept!' }, message: 'liked your post', createdAt: '2026-02-13T08:30:00Z', isRead: false },
  { id: 'n2', type: 'follow', actor: { id: 'u4', name: 'Sarah K.', username: '@sarah_designs', avatarUrl: suggestedUsers[2].avatarUrl }, message: 'started following you', createdAt: '2026-02-13T07:15:00Z', isRead: false },
  { id: 'n3', type: 'comment', actor: { id: 'u3', name: 'Jobaer', username: '@jobaer_dev', avatarUrl: suggestedUsers[1].avatarUrl }, targetPost: { id: 'up2', content: 'Design is not just what it looks like' }, message: 'commented on your post', createdAt: '2026-02-12T22:00:00Z', isRead: false },
  { id: 'n4', type: 'mention', actor: { id: 'u7', name: 'Adil Designer', username: '@Adil_Designer', avatarUrl: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&crop=face' }, targetPost: { id: 'p2', content: 'Hello 😎, take a glimpse of my latest project' }, message: 'mentioned you in a post', createdAt: '2026-02-12T16:45:00Z', isRead: true },
  { id: 'n5', type: 'repost', actor: { id: 'u5', name: 'Alex Chen', username: '@alex_ux', avatarUrl: suggestedUsers[3].avatarUrl }, targetPost: { id: 'up3', content: 'New mobile app concept for a fitness tracker' }, message: 'reposted your post', createdAt: '2026-02-12T12:00:00Z', isRead: true },
  { id: 'n6', type: 'like', actor: { id: 'u6', name: 'Ahmed MK', username: '@ahmed_mk', avatarUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcabd9c?w=100&h=100&fit=crop&crop=face' }, targetPost: { id: 'up2', content: 'Design is not just what it looks like' }, message: 'liked your post', createdAt: '2026-02-11T19:30:00Z', isRead: true },
];

export const conversations: Conversation[] = [
  { id: 'conv1', participant: { id: 'u2', name: 'Sujon', username: '@sujon_ahmed', avatarUrl: suggestedUsers[0].avatarUrl }, lastMessage: { content: 'Hey! Loved your latest design.', createdAt: '2026-02-13T09:15:00Z' }, unreadCount: 2, isOnline: true },
  { id: 'conv2', participant: { id: 'u4', name: 'Sarah K.', username: '@sarah_designs', avatarUrl: suggestedUsers[2].avatarUrl }, lastMessage: { content: 'Can we collaborate on the next project?', createdAt: '2026-02-12T18:30:00Z' }, unreadCount: 1, isOnline: true },
  { id: 'conv3', participant: { id: 'u3', name: 'Jobaer', username: '@jobaer_dev', avatarUrl: suggestedUsers[1].avatarUrl }, lastMessage: { content: 'Thanks for the feedback!', createdAt: '2026-02-12T10:00:00Z' }, unreadCount: 0, isOnline: false },
  { id: 'conv4', participant: { id: 'u5', name: 'Alex Chen', username: '@alex_ux', avatarUrl: suggestedUsers[3].avatarUrl }, lastMessage: { content: 'See you at the design meetup!', createdAt: '2026-02-11T15:00:00Z' }, unreadCount: 0, isOnline: false },
];

export const messagesByConversation: Record<string, Message[]> = {
  conv1: [
    { id: 'm1', senderId: 'u2', content: 'Hey! How are you doing?', createdAt: '2026-02-13T08:00:00Z', isRead: true },
    { id: 'm2', senderId: 'u1', content: "I'm good! Working on some new designs.", createdAt: '2026-02-13T08:05:00Z', isRead: true },
    { id: 'm3', senderId: 'u2', content: 'That sounds awesome! Can I see them?', createdAt: '2026-02-13T08:10:00Z', isRead: true },
    { id: 'm4', senderId: 'u1', content: "Sure, I'll share them later today.", createdAt: '2026-02-13T08:15:00Z', isRead: true },
    { id: 'm5', senderId: 'u2', content: "Can't wait!", createdAt: '2026-02-13T09:00:00Z', isRead: false },
    { id: 'm6', senderId: 'u2', content: 'Hey! Loved your latest design.', createdAt: '2026-02-13T09:15:00Z', isRead: false },
  ],
  conv2: [
    { id: 'm7', senderId: 'u4', content: 'Hi! I saw your portfolio.', createdAt: '2026-02-12T17:00:00Z', isRead: true },
    { id: 'm8', senderId: 'u1', content: 'Thanks! Which project caught your eye?', createdAt: '2026-02-12T17:30:00Z', isRead: true },
    { id: 'm9', senderId: 'u4', content: 'The fitness app was amazing!', createdAt: '2026-02-12T18:00:00Z', isRead: true },
    { id: 'm10', senderId: 'u4', content: 'Can we collaborate on the next project?', createdAt: '2026-02-12T18:30:00Z', isRead: false },
  ],
  conv3: [
    { id: 'm11', senderId: 'u1', content: 'Great work on the landing page!', createdAt: '2026-02-12T09:00:00Z', isRead: true },
    { id: 'm12', senderId: 'u3', content: 'Thanks for the feedback!', createdAt: '2026-02-12T10:00:00Z', isRead: true },
  ],
  conv4: [
    { id: 'm13', senderId: 'u5', content: 'Are you going to the design meetup next week?', createdAt: '2026-02-11T14:00:00Z', isRead: true },
    { id: 'm14', senderId: 'u1', content: "Yes, I'll be there!", createdAt: '2026-02-11T14:30:00Z', isRead: true },
    { id: 'm15', senderId: 'u5', content: 'See you at the design meetup!', createdAt: '2026-02-11T15:00:00Z', isRead: true },
  ],
};

export const discoverCards: DiscoverCard[] = [
  { id: 'd1', title: 'UI Design Trends', imageUrl: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop', category: 'Design', postCount: 12_400 },
  { id: 'd2', title: 'Mobile App Design', imageUrl: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop', category: 'Technology', postCount: 8_900 },
  { id: 'd3', title: 'Typography', imageUrl: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=400&h=300&fit=crop', category: 'Design', postCount: 6_700 },
  { id: 'd4', title: 'Color Theory', imageUrl: 'https://images.unsplash.com/photo-1525909002-1b05e0c869d8?w=400&h=300&fit=crop', category: 'Design', postCount: 5_200 },
  { id: 'd5', title: 'Web Development', imageUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop', category: 'Technology', postCount: 15_800 },
  { id: 'd6', title: 'Branding', imageUrl: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?w=400&h=300&fit=crop', category: 'Business', postCount: 4_300 },
];
