import { useNavigate } from 'react-router-dom';
import { Avatar } from '@/components/common/Avatar';
import { Button } from '@/components/common/Button';
import { formatNumber } from '@/utils/formatNumber';
import type { UserProfile } from '@/types';

interface ProfileHeaderProps {
  user: UserProfile;
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  const navigate = useNavigate();
  const isOwnProfile = user.id === 'u1';

  return (
    <div className="bg-card-dark-1 rounded-card overflow-hidden">
      {/* Cover Image */}
      <div className="relative h-36 md:h-48">
        <img
          src={user.coverImageUrl}
          alt="Cover"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Profile Info */}
      <div className="px-4 pb-4">
        {/* Avatar - overlapping cover */}
        <div className="-mt-12 mb-3 flex items-end justify-between">
          <Avatar
            src={user.avatarUrl}
            alt={user.name}
            size="lg"
            className="border-4 border-card-dark-1 w-24 h-24"
          />
          {isOwnProfile ? (
            <Button variant="secondary" size="sm">Edit Profile</Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="primary" size="sm">Follow</Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate('/messages')}
              >
                Message
              </Button>
            </div>
          )}
        </div>

        {/* Name & Username */}
        <h1 className="text-xl font-extrabold text-text-light">{user.name}</h1>
        <p className="text-sm text-text-muted">{user.username}</p>

        {/* Bio */}
        {user.bio && (
          <p className="text-sm text-text-light mt-2 leading-relaxed">{user.bio}</p>
        )}

        {/* Meta info */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-sm text-text-muted">
          {user.location && (
            <span className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              {user.location}
            </span>
          )}
          {user.website && (
            <span className="flex items-center gap-1 text-primary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>
              {user.website}
            </span>
          )}
          <span className="flex items-center gap-1">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/></svg>
            Joined {new Date(user.joinedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-6 mt-4">
          <span className="text-sm">
            <span className="font-extrabold text-text-light">{formatNumber(user.stats.posts)}</span>
            <span className="text-text-muted ml-1">Posts</span>
          </span>
          <span className="text-sm">
            <span className="font-extrabold text-text-light">{formatNumber(user.stats.followers)}</span>
            <span className="text-text-muted ml-1">Followers</span>
          </span>
          <span className="text-sm">
            <span className="font-extrabold text-text-light">{formatNumber(user.stats.following)}</span>
            <span className="text-text-muted ml-1">Following</span>
          </span>
        </div>
      </div>
    </div>
  );
}
