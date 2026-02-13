import { useAppStore } from '@/store';
import { formatNumber } from '@/utils/formatNumber';

export function DiscoverSection() {
  const discoverCards = useAppStore((s) => s.discoverCards);

  if (discoverCards.length === 0) return null;

  return (
    <div>
      <h2 className="text-lg font-extrabold text-text-light mb-3">Discover</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {discoverCards.map((card) => (
          <div
            key={card.id}
            className="relative rounded-card overflow-hidden cursor-pointer group h-36"
          >
            <img
              src={card.imageUrl}
              alt={card.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <p className="text-sm font-medium text-text-light">{card.title}</p>
              <p className="text-xs text-text-muted">{formatNumber(card.postCount)} Posts</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
