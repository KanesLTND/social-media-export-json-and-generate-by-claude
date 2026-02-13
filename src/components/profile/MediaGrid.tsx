import type { Post } from '@/types';

interface MediaGridProps {
  posts: Post[];
}

export function MediaGrid({ posts }: MediaGridProps) {
  const allImages = posts.flatMap((p) =>
    p.images.map((img) => ({ postId: p.id, imageUrl: img }))
  );

  if (allImages.length === 0) {
    return (
      <div className="text-center py-12 text-text-muted">
        <p>No media yet</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
      {allImages.map(({ postId, imageUrl }, i) => (
        <div key={`${postId}-${i}`} className="aspect-square">
          <img
            src={imageUrl}
            alt="Media"
            className="w-full h-full object-cover rounded-sm"
          />
        </div>
      ))}
    </div>
  );
}
