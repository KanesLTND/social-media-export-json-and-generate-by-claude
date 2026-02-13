import { useAppStore } from '@/store';
import { PostCard } from '@/components/feed/PostCard';
import { SuggestionCard } from '@/components/sidebar/SuggestionCard';
import { TrendingItem } from '@/components/sidebar/TrendingItem';

interface SearchResultsProps {
  query: string;
}

export function SearchResults({ query }: SearchResultsProps) {
  const { activeCategory, posts, whoToFollow, trendingTopics } = useAppStore();
  const q = query.toLowerCase();

  const filteredPosts = posts.filter(
    (p) => p.content.toLowerCase().includes(q) || p.author.name.toLowerCase().includes(q)
  );
  const filteredPeople = whoToFollow.filter(
    (u) => u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q)
  );
  const filteredHashtags = trendingTopics.filter(
    (t) => t.hashtag.toLowerCase().includes(q)
  );

  const showPeople = activeCategory === 'all' || activeCategory === 'people';
  const showPosts = activeCategory === 'all' || activeCategory === 'posts';
  const showHashtags = activeCategory === 'all' || activeCategory === 'hashtags';

  const hasResults =
    (showPeople && filteredPeople.length > 0) ||
    (showPosts && filteredPosts.length > 0) ||
    (showHashtags && filteredHashtags.length > 0);

  if (!hasResults) {
    return (
      <div className="text-center py-12 text-text-muted">
        <p>No results for "{query}"</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {showPeople && filteredPeople.length > 0 && (
        <div>
          <h3 className="text-base font-extrabold text-text-light mb-2">People</h3>
          <div className="bg-card-dark-1 rounded-card p-4 divide-y divide-border-subtle">
            {filteredPeople.map((user) => (
              <SuggestionCard key={user.id} user={user} />
            ))}
          </div>
        </div>
      )}
      {showPosts && filteredPosts.length > 0 && (
        <div>
          <h3 className="text-base font-extrabold text-text-light mb-2">Posts</h3>
          <div className="space-y-3">
            {filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      )}
      {showHashtags && filteredHashtags.length > 0 && (
        <div>
          <h3 className="text-base font-extrabold text-text-light mb-2">Hashtags</h3>
          <div className="bg-card-dark-1 rounded-card p-4 divide-y divide-border-subtle">
            {filteredHashtags.map((topic) => (
              <TrendingItem key={topic.id} topic={topic} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
