import { formatNumber } from '@/utils/formatNumber';
import type { TrendingTopic } from '@/types';

interface TrendingItemProps {
  topic: TrendingTopic;
}

export function TrendingItem({ topic }: TrendingItemProps) {
  return (
    <div className="py-3 cursor-pointer hover:bg-card-dark-2/50 -mx-4 px-4 transition-colors">
      {topic.category && (
        <p className="text-xs text-text-subtle mb-0.5">{topic.category}</p>
      )}
      <p className="text-sm font-medium text-text-light">{topic.hashtag}</p>
      <p className="text-xs text-text-muted mt-0.5">{formatNumber(topic.postCount)} Posts</p>
    </div>
  );
}
