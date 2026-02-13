import { useAppStore } from '@/store';
import { Avatar } from '@/components/common/Avatar';
import { Button } from '@/components/common/Button';
import type { User } from '@/types';

interface SuggestionCardProps {
  user: User;
}

export function SuggestionCard({ user }: SuggestionCardProps) {
  const toggleFollowSuggestion = useAppStore((s) => s.toggleFollowSuggestion);

  return (
    <div className="flex items-center gap-3 py-3">
      <Avatar src={user.avatarUrl} alt={user.name} size="sm" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-text-light truncate">{user.name}</p>
        <p className="text-xs text-text-muted truncate">{user.username}</p>
      </div>
      <Button
        variant={user.isFollowing ? 'secondary' : 'primary'}
        size="sm"
        onClick={() => toggleFollowSuggestion(user.id)}
      >
        {user.isFollowing ? 'Following' : 'Follow'}
      </Button>
    </div>
  );
}
