import { Moon, Sun } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

interface NavigationChromeProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
}

export function DesktopSidebarSpine({
  activeSection,
  isDark,
  onToggleTheme,
  onNavigate,
}: NavigationChromeProps) {
  return (
    <aside className="hidden lg:flex w-20 shrink-0 sticky top-0 h-screen border-r border-outline-subtle bg-canvas dark:bg-night-canvas flex-col justify-between items-center z-40 transition-colors duration-150">
      {/* Top Monogram */}
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('top');
        }}
        className="py-gutter-lg flex flex-col items-center gap-gutter-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-label="Vishnu Gadekar Home"
      >
        <span className="font-display text-headline-md text-on-canvas tracking-tight">VG</span>
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      </a>

      {/* Vertical Rotated Navigation */}
      <nav aria-label="Primary navigation" className="flex flex-col items-center gap-gutter-xl">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              aria-current={isActive ? 'location' : undefined}
              className={`vertical-nav-label font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isActive
                  ? 'bg-cream text-on-cream px-gutter-sm py-gutter-md'
                  : 'text-text-secondary hover:text-accent px-gutter-sm py-gutter-xs'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      {/* Bottom Day / Night Lamp Toggle */}
      <button
        id="theme-toggle-desktop"
        type="button"
        onClick={onToggleTheme}
        aria-label={isDark ? 'Switch to Day forest theme' : 'Switch to Night espresso theme'}
        aria-pressed={isDark}
        className="w-full py-gutter-md bg-night-canvas dark:bg-surface-container border-t border-outline-subtle flex flex-col items-center gap-gutter-xs text-on-canvas hover:text-accent transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent"
      >
        {isDark ? (
          <Moon className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
        ) : (
          <Sun className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
        )}
        <span className="font-mono text-label-sm">{isDark ? 'Night' : 'Day'}</span>
      </button>
    </aside>
  );
}

interface MobileHeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (id: string) => void;
}

export function MobileHeader({ isDark, onToggleTheme, onNavigate }: MobileHeaderProps) {
  return (
    <header className="lg:hidden sticky top-0 z-30 border-b border-outline-subtle bg-canvas dark:bg-night-canvas transition-colors duration-150">
      <div className="pl-page-margin-mobile flex items-stretch justify-between">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('top');
          }}
          className="py-3.5 flex items-center gap-gutter-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          aria-label="Vishnu Gadekar Home"
        >
          <span className="font-display text-title-lg text-cream">VG</span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        </a>

        <div className="flex items-stretch gap-gutter-md">
          <span className="self-center font-mono text-label-sm text-text-secondary whitespace-nowrap">
            0 lost events.
          </span>
          <button
            id="theme-toggle-mobile"
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Day forest theme' : 'Switch to Night espresso theme'}
            aria-pressed={isDark}
            className="min-w-[56px] min-h-[44px] px-gutter-md py-gutter-sm bg-night-canvas dark:bg-surface-container border-l border-outline-subtle flex flex-col items-center justify-center gap-0.5 font-mono text-label-sm text-on-canvas cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent"
          >
            {isDark ? (
              <Moon className="h-4 w-4 text-accent" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
            )}
            <span>{isDark ? 'Night' : 'Day'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
