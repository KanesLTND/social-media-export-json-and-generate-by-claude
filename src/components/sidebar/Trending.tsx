import { useAppStore } from '@/store';
import { TrendingItem } from './TrendingItem';

export function Trending() {
  const trendingTopics = useAppStore((s) => s.trendingTopics);

  if (trendingTopics.length === 0) return null;

  return (
    <div className="bg-card-dark-1 rounded-card p-4">
      <h3 className="text-base font-extrabold text-text-light mb-2">Trending</h3>
      <div className="divide-y divide-border-subtle">
        {trendingTopics.map((topic) => (
          <TrendingItem key={topic.id} topic={topic} />
        ))}
      </div>
    </div>
  );
}
