import { useAppStore } from '@/store';
import { Avatar } from '@/components/common/Avatar';
import { formatNumber } from '@/utils/formatNumber';
import type { Post } from '@/types';

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  return `${days}d`;
}

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const { toggleLike, toggleBookmark } = useAppStore();

  return (
    <div className="bg-card-dark-1 rounded-card p-4 space-y-3">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Avatar src={post.author.avatarUrl} alt={post.author.name} size="sm" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-medium text-sm text-text-light truncate">
              {post.author.name}
            </span>
            <span className="text-xs text-text-muted truncate">{post.author.username}</span>
          </div>
        </div>
        <span className="text-xs text-text-subtle shrink-0">{timeAgo(post.createdAt)}</span>
      </div>

      {/* Content */}
      <p className="text-sm text-text-light leading-relaxed">{post.content}</p>

      {/* Images */}
      {post.images.length > 0 && (
        <div
          className={`grid gap-2 ${
            post.images.length === 1
              ? 'grid-cols-1'
              : 'grid-cols-2'
          }`}
        >
          {post.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Post image ${i + 1}`}
              className="w-full h-48 object-cover rounded-input"
            />
          ))}
        </div>
      )}

      {/* Engagement Stats */}
      <div className="flex items-center gap-4 text-xs text-text-muted pt-1">
        <span>{formatNumber(post.engagement.likes)} likes</span>
        <span>{formatNumber(post.engagement.comments)} comments</span>
        <span>{formatNumber(post.engagement.views)} views</span>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-2 border-t border-border-subtle">
        <button
          onClick={() => toggleLike(post.id)}
          className={`flex items-center gap-1.5 p-2 rounded-lg transition-colors ${
            post.isLiked ? 'text-red-500' : 'text-text-muted hover:text-red-400'
          }`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={post.isLiked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
          </svg>
          <span className="text-xs">{formatNumber(post.engagement.likes)}</span>
        </button>

        <button className="flex items-center gap-1.5 p-2 rounded-lg text-text-muted hover:text-text-light transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
          <span className="text-xs">{formatNumber(post.engagement.comments)}</span>
        </button>

        <button className="flex items-center gap-1.5 p-2 rounded-lg text-text-muted hover:text-text-light transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
          <span className="text-xs">{formatNumber(post.engagement.shares)}</span>
        </button>

        <button
          onClick={() => toggleBookmark(post.id)}
          className={`p-2 rounded-lg transition-colors ${
            post.isBookmarked ? 'text-primary' : 'text-text-muted hover:text-text-light'
          }`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={post.isBookmarked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
