import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PortfolioPage } from '../data/uditData';

interface HeaderProps {
  activePage: PortfolioPage;
  onNavigate: (page: PortfolioPage) => void;
  scrollProgress: number;
}

const NAV_ITEMS: { id: PortfolioPage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'biography', label: 'Biography' },
  { id: 'discography', label: 'Discography' },
  { id: 'craft', label: 'Voice & Craft' },
  { id: 'awards', label: 'Awards' },
];

export function Header({ activePage, onNavigate, scrollProgress }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (page: PortfolioPage) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-ivory/95 backdrop-blur-sm">
      <div
        aria-hidden="true"
        className="h-[3px] bg-burgundy transition-[width] duration-75 ease-linear"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-5 sm:px-8">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="shrink-0 whitespace-nowrap font-display text-2xl font-bold tracking-tight text-ink transition-colors hover:text-burgundy"
        >
          Udit Narayan
        </button>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 ${
                  isActive ? 'text-burgundy' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-burgundy transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleSelect('discography')}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-burgundy px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-burgundy-deep sm:inline-flex"
          >
            Browse Songs
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-white text-ink transition-colors hover:border-burgundy md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-primary-nav"
          aria-label="Mobile Navigation"
          className="border-t border-hairline bg-ivory px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-paper font-semibold text-burgundy'
                      : 'text-ink-body hover:bg-paper/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="font-mono text-xs text-burgundy">Active</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('discography')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-burgundy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy-deep"
            >
              Browse Songs
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
