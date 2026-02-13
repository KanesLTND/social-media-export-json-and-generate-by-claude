import { AppLogo } from '@/components/common/AppLogo';
import { SearchBar } from '@/components/common/SearchBar';
import { ProfileCard } from '@/components/profile/ProfileCard';

export function LeftSidebar() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <AppLogo />
        <div className="flex-1">
          <SearchBar />
        </div>
      </div>
      <ProfileCard />
    </div>
  );
}
