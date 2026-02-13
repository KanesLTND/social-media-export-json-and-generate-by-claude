import { useAppStore } from '@/store';
import type { ProfileTab } from '@/types';

const tabs: { key: ProfileTab; label: string }[] = [
  { key: 'posts', label: 'Posts' },
  { key: 'likes', label: 'Likes' },
  { key: 'media', label: 'Media' },
];

export function ProfileTabs() {
  const { profileTab, setProfileTab } = useAppStore();

  return (
    <div className="flex border-b border-border-subtle">
      {tabs.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => setProfileTab(key)}
          className={`flex-1 py-3 text-sm font-medium text-center transition-colors relative ${
            profileTab === key
              ? 'text-primary'
              : 'text-text-muted hover:text-text-light'
          }`}
        >
          {label}
          {profileTab === key && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-primary rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
}
