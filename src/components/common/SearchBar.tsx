interface SearchBarProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  size?: 'sm' | 'lg';
  autoFocus?: boolean;
}

export function SearchBar({
  value,
  onChange,
  placeholder = '#Explore',
  size = 'sm',
  autoFocus = false,
}: SearchBarProps) {
  const sizeClasses = size === 'lg' ? 'py-4 pl-12 pr-5 text-lg' : 'py-3 pl-11 pr-4 text-base';
  const iconSize = size === 'lg' ? 20 : 18;

  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-subtle">
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </div>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        autoFocus={autoFocus}
        className={`w-full bg-card-dark-2 text-text-light rounded-card ${sizeClasses} outline-none placeholder:text-text-subtle focus:ring-1 focus:ring-primary/30`}
      />
    </div>
  );
}
