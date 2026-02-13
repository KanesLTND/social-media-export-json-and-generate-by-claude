import { useAppStore } from '@/store';
import type { SearchCategory } from '@/types';

const categories: { key: SearchCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'people', label: 'People' },
  { key: 'posts', label: 'Posts' },
  { key: 'hashtags', label: 'Hashtags' },
];

export function CategoryFilter() {
  const { activeCategory, setActiveCategory } = useAppStore();

  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide">
      {categories.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => setActiveCategory(key)}
          className={`px-4 py-2 rounded-button text-sm font-medium whitespace-nowrap transition-colors ${
            activeCategory === key
              ? 'bg-primary text-black'
              : 'bg-card-dark-2 text-text-muted hover:text-text-light'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
