import { useAppStore } from '@/store';
import { PostCard } from './PostCard';
import type { Post } from '@/types';

interface PostListProps {
  posts?: Post[];
}

export function PostList({ posts: propPosts }: PostListProps) {
  const storePosts = useAppStore((s) => s.posts);
  const postsToRender = propPosts ?? storePosts;

  if (postsToRender.length === 0) {
    return (
      <div className="text-center py-12 text-text-muted">
        <p>No posts yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {postsToRender.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
