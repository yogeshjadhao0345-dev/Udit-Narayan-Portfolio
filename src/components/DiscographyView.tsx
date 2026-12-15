import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { DISCOGRAPHY, type SongCategory, type SongRecord } from '../data/uditData';

const FILTERS: { id: SongCategory; label: string }[] = [
  { id: 'all', label: 'All Recordings' },
  { id: '1980s', label: '1980s' },
  { id: '1990s', label: '1990s' },
  { id: '2000s', label: '2000s' },
  { id: 'national', label: 'National Award Wins' },
  { id: 'regional', label: 'Nepali & Regional' },
];

export function DiscographyView() {
  const [filter, setFilter] = useState<SongCategory>('all');
  const [query, setQuery] = useState('');
  const [selectedSong, setSelectedSong] = useState<SongRecord | null>(null);

  useEffect(() => {
    if (!selectedSong) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSong(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSong]);

  const filteredSongs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DISCOGRAPHY.filter((song) => {
      const matchesFilter =
        filter === 'all' ||
        (filter === 'national' && Boolean(song.isNationalAward)) ||
        (filter === 'regional' && Boolean(song.isRegional)) ||
        song.era === filter;

      if (!matchesFilter) return false;
      if (!q) return true;

      return (
        song.title.toLowerCase().includes(q) ||
        song.film.toLowerCase().includes(q) ||
        song.composer.toLowerCase().includes(q) ||
        song.coSinger.toLowerCase().includes(q) ||
        song.language.toLowerCase().includes(q) ||
        String(song.year).includes(q)
      );
    });
  }, [filter, query]);

  return (
    <div className="space-y-12">
      {/* Page Banner */}
      <section className="rounded-2xl border border-burgundy-deep bg-burgundy-deep px-7 py-10 text-white sm:px-11 sm:py-12">
        <p className="text-xs font-medium text-burgundy-tint">Selected Discography · 1980 – 2005</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Iconic Songs &amp; Cinema Classics
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ivory/85">
          Browse verified Hindi, Nepali, Tamil, and Bhojpuri recordings by decade, award honor,
          or composer. Select any track to inspect its archival liner notes.
        </p>
      </section>

      {/* Filter Bar & Search */}
      <section aria-label="Filter discography" className="space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter recordings by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-paper p-1.5"
          >
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`min-h-[40px] whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-white text-burgundy shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search song, film, or composer..."
              aria-label="Search songs, films, or composers"
              className="min-h-[44px] w-full rounded-xl border border-hairline bg-white py-2 pr-9 pl-10 text-sm text-ink placeholder:text-ink-muted/80 transition-colors focus:border-burgundy"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-ink-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <p className="text-xs text-ink-muted tabular-nums">
          Showing <span className="font-semibold text-ink">{filteredSongs.length}</span> of{' '}
          {DISCOGRAPHY.length} archived recordings
        </p>
      </section>

      {/* Discography Grid */}
      <section aria-label="Recordings list">
        {filteredSongs.length === 0 ? (
          <div className="rounded-2xl border border-hairline bg-white p-10 text-center">
            <p className="font-display text-2xl font-semibold text-ink">
              No matching recordings found
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Try clearing your search term or selecting a broader decade filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setQuery('');
              }}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg bg-burgundy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-burgundy-deep"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredSongs.map((song) => (
              <article
                key={song.id}
                className="editorial-card flex flex-col justify-between rounded-xl border border-hairline bg-white p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
                    <span className="font-mono font-medium text-burgundy tabular-nums">{song.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{song.language}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{song.composer}</span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl leading-snug font-bold text-ink">
                    {song.title}
                  </h2>

                  <p className="mt-1 text-xs font-medium text-ink-body">
                    From <em>{song.film}</em>
                  </p>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                    {song.story}
                  </p>

                  {song.awardNote && (
                    <p className="mt-3 text-xs font-semibold text-burgundy">{song.awardNote}</p>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-hairline pt-4">
                  <span className="truncate pr-3 text-xs text-ink-muted">
                    With {song.coSinger}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedSong(song)}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-burgundy transition-colors hover:text-burgundy-deep"
                  >
                    <span>Liner Notes</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Song Liner Notes Modal */}
      {selectedSong && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="song-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0B10]/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedSong(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-hairline bg-white p-7 shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-ink-muted">
                  <span className="font-mono text-burgundy tabular-nums">{selectedSong.year}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{selectedSong.language}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{selectedSong.film}</span>
                </p>
                <h3
                  id="song-modal-title"
                  className="mt-2 font-display text-3xl font-bold text-ink"
                >
                  {selectedSong.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSong(null)}
                aria-label="Close liner notes"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline text-ink-muted transition-colors hover:border-burgundy hover:text-burgundy"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-hairline py-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-ink-muted">Music Composer</dt>
                <dd className="mt-0.5 font-semibold text-ink">{selectedSong.composer}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Lyricist</dt>
                <dd className="mt-0.5 font-semibold text-ink">{selectedSong.lyricist}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Vocal Collaboration</dt>
                <dd className="mt-0.5 font-semibold text-ink">{selectedSong.coSinger}</dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Era</dt>
                <dd className="mt-0.5 font-mono font-medium text-ink tabular-nums">
                  {selectedSong.era}
                </dd>
              </div>
            </dl>

            <div className="mt-5">
              <p className="text-xs font-medium text-ink-muted">Archival Note</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-body sm:text-[15px]">
                {selectedSong.story}
              </p>
              {selectedSong.awardNote && (
                <p className="mt-4 rounded-lg bg-paper px-4 py-3 text-xs font-semibold text-burgundy">
                  Distinction: {selectedSong.awardNote}
                </p>
              )}
            </div>

            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedSong(null)}
                className="min-h-[40px] rounded-lg bg-burgundy px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-burgundy-deep"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
