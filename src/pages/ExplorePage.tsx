import { useAppStore } from '@/store';
import { SearchBar } from '@/components/common/SearchBar';
import { CategoryFilter } from '@/components/explore/CategoryFilter';
import { DiscoverSection } from '@/components/explore/DiscoverSection';
import { SearchResults } from '@/components/explore/SearchResults';
import { Trending } from '@/components/sidebar/Trending';

export function ExplorePage() {
  const { exploreSearchQuery, setExploreSearchQuery } = useAppStore();

  return (
    <div className="space-y-4">
      <SearchBar
        value={exploreSearchQuery}
        onChange={setExploreSearchQuery}
        placeholder="Search posts, people, hashtags..."
        size="lg"
        autoFocus
      />
      <CategoryFilter />
      {exploreSearchQuery.trim() ? (
        <SearchResults query={exploreSearchQuery} />
      ) : (
        <>
          <DiscoverSection />
          <Trending />
        </>
      )}
    </div>
  );
}
