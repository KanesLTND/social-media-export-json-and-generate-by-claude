import { useAppStore } from '@/store';
import { SuggestionCard } from './SuggestionCard';

export function WhoToFollow() {
  const whoToFollow = useAppStore((s) => s.whoToFollow);

  if (whoToFollow.length === 0) return null;

  return (
    <div className="bg-card-dark-1 rounded-card p-4">
      <h3 className="text-base font-extrabold text-text-light mb-2">Who to Follow</h3>
      <div className="divide-y divide-border-subtle">
        {whoToFollow.map((user) => (
          <SuggestionCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
