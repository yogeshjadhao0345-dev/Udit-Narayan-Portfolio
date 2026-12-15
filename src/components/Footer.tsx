import type { PortfolioPage } from '../data/uditData';

interface FooterProps {
  onNavigate: (page: PortfolioPage) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-hairline bg-paper/80">
      <div className="mx-auto max-w-[1160px] px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-ink">
              Udit Narayan
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Musical Portfolio &amp; Playback Archive · Celebrating Four Decades of Melody
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-muted"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="whitespace-nowrap transition-colors hover:text-burgundy"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('biography')}
              className="whitespace-nowrap transition-colors hover:text-burgundy"
            >
              Biography
            </button>
            <button
              type="button"
              onClick={() => onNavigate('discography')}
              className="whitespace-nowrap transition-colors hover:text-burgundy"
            >
              Discography
            </button>
            <button
              type="button"
              onClick={() => onNavigate('craft')}
              className="whitespace-nowrap transition-colors hover:text-burgundy"
            >
              Voice &amp; Craft
            </button>
            <button
              type="button"
              onClick={() => onNavigate('awards')}
              className="whitespace-nowrap transition-colors hover:text-burgundy"
            >
              Awards &amp; Sources
            </button>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Tribute archive compiled from verified biographical records and open-licensed photography.</p>

          <p>
            <a
              href="https://dypcoeiincubationcentre.com/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-burgundy underline decoration-burgundy/45 underline-offset-4 transition-colors hover:text-burgundy-deep hover:decoration-burgundy-deep"
            >
              Designed by Incubation Center, DYPCOEI
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
