import { useAppStore } from '@/store';
import { formatNumber } from '@/utils/formatNumber';
import { Avatar } from '@/components/common/Avatar';
import { Button } from '@/components/common/Button';

export function ProfileCard() {
  const { profileUser, toggleFollowProfile } = useAppStore();

  if (!profileUser) return null;

  return (
    <div className="relative">
      {/* Cover Image */}
      <div className="relative w-full h-[200px] rounded-t-card overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-card-dark-1 to-card-dark-2/80" />
        <Avatar
          src={profileUser.avatarUrl}
          alt={profileUser.name}
          size="lg"
          className="absolute bottom-4 left-4 border-2 border-card-dark-2 w-20 h-20"
        />
      </div>

      {/* Profile Info Card */}
      <div className="bg-card-dark-2 rounded-b-card p-5 space-y-4">
        {/* Name and Username */}
        <div>
          <h2 className="text-xl font-extrabold text-text-light">{profileUser.name}</h2>
          <p className="text-sm text-text-muted">{profileUser.username}</p>
        </div>

        {/* Bio */}
        {profileUser.bio && (
          <p className="text-sm text-text-light leading-relaxed">{profileUser.bio}</p>
        )}

        {/* Stats */}
        <div className="flex items-center justify-between pt-2">
          <div className="text-center">
            <p className="text-lg font-extrabold text-text-light">{profileUser.stats.posts}</p>
            <p className="text-xs text-text-muted">Posts</p>
          </div>
          <div className="w-px h-8 bg-border-subtle" />
          <div className="text-center">
            <p className="text-lg font-extrabold text-text-light">
              {formatNumber(profileUser.stats.followers)}
            </p>
            <p className="text-xs text-text-muted">Followers</p>
          </div>
          <div className="w-px h-8 bg-border-subtle" />
          <div className="text-center">
            <p className="text-lg font-extrabold text-text-light">{profileUser.stats.following}</p>
            <p className="text-xs text-text-muted">Following</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <Button
            variant={profileUser.isFollowing ? 'secondary' : 'primary'}
            className="flex-1"
            onClick={toggleFollowProfile}
          >
            {profileUser.isFollowing ? 'Following' : 'Follow'}
          </Button>
          <Button variant="secondary" className="flex-1">
            Message
          </Button>
        </div>
      </div>
    </div>
  );
}
