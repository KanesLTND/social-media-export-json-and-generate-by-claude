import { WhoToFollow } from '@/components/sidebar/WhoToFollow';
import { Trending } from '@/components/sidebar/Trending';

export function RightSidebar() {
  return (
    <div className="space-y-4">
      <WhoToFollow />
      <Trending />
    </div>
  );
}
