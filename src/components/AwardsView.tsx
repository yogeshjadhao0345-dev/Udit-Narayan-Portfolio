import { useMemo, useState } from 'react';
import {
  ARCHIVAL_SOURCES,
  DISTINCTIONS_ARCHIVE,
  PORTFOLIO_IMAGES,
  type ArchivalPhoto,
  type AwardFilter,
} from '../data/uditData';
import { ArchivalImage } from './ArchivalImage';

interface AwardsViewProps {
  onExpandPhoto: (photo: ArchivalPhoto) => void;
}

const AWARD_FILTERS: { id: AwardFilter; label: string }[] = [
  { id: 'all', label: 'All Distinctions' },
  { id: 'civilian', label: 'Civilian & State' },
  { id: 'national', label: 'National Film Awards' },
  { id: 'filmfare', label: 'Filmfare Awards' },
];

export function AwardsView({ onExpandPhoto }: AwardsViewProps) {
  const [awardFilter, setAwardFilter] = useState<AwardFilter>('all');

  const visibleAwards = useMemo(() => {
    if (awardFilter === 'all') return DISTINCTIONS_ARCHIVE;
    return DISTINCTIONS_ARCHIVE.filter((item) => item.category === awardFilter);
  }, [awardFilter]);

  return (
    <div className="space-y-16">
      {/* Page Banner */}
      <section className="rounded-2xl border border-burgundy-deep bg-burgundy-deep px-7 py-10 text-white sm:px-11 sm:py-12">
        <p className="text-xs font-medium text-burgundy-tint">Awards &amp; National Honors</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Recognized Across Generations &amp; Borders
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ivory/85">
          Honored with India’s Padma Bhushan (2016) and Padma Shri (2009), Nepal’s Order of Gorkha
          Dakshina Bahu (2001), four National Film Awards, and five Filmfare Awards spanning three
          separate decades.
        </p>
      </section>

      {/* Three Real Archival National Honors Cards */}
      <section aria-labelledby="national-honors-heading">
        <div className="mb-6">
          <p className="text-xs font-medium text-ink-muted">Official Rashtrapati Bhavan &amp; PIB Archives</p>
          <h2
            id="national-honors-heading"
            className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            National &amp; Civilian Honors
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Real Padma Bhushan Photo */}
          <article className="editorial-card flex flex-col rounded-xl border border-hairline bg-white p-6">
            <ArchivalImage
              photo={PORTFOLIO_IMAGES.padmaBhushan}
              aspectClassName="aspect-[4/3]"
              onExpand={onExpandPhoto}
            />
            <p className="mt-5 text-xs font-medium text-ink-muted">
              <span className="font-mono text-burgundy tabular-nums">April 12, 2016</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Government of India</span>
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-ink">
              Padma Bhushan
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-body">
              India’s third-highest civilian honor, presented by President Pranab Mukherjee at
              Rashtrapati Bhavan for distinguished service in Art and Music.
            </p>
          </article>

          {/* Card 2: Real Padma Shri Photo */}
          <article className="editorial-card flex flex-col rounded-xl border border-hairline bg-white p-6">
            <ArchivalImage
              photo={PORTFOLIO_IMAGES.padmaShri}
              aspectClassName="aspect-[4/3]"
              onExpand={onExpandPhoto}
            />
            <p className="mt-5 text-xs font-medium text-ink-muted">
              <span className="font-mono text-burgundy tabular-nums">April 14, 2009</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Government of India</span>
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-ink">
              Padma Shri
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-body">
              India’s fourth-highest civilian award, presented by President Pratibha Devisingh
              Patil—following Nepal’s Order of Gorkha Dakshina Bahu in 2001.
            </p>
          </article>

          {/* Card 3: Real National Film Award Photo with Dr. A.P.J. Abdul Kalam */}
          <article className="editorial-card flex flex-col rounded-xl border border-hairline bg-white p-6">
            <ArchivalImage
              photo={PORTFOLIO_IMAGES.nationalAward}
              aspectClassName="aspect-[4/3]"
              onExpand={onExpandPhoto}
            />
            <p className="mt-5 text-xs font-medium text-ink-muted">
              <span className="font-mono text-burgundy tabular-nums">2001 – 2005</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>Directorate of Film Festivals</span>
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-ink">
              4 National Film Awards
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-body">
              Three Best Male Playback Singer awards spanning four songs (<em>Lagaan</em>,{' '}
              <em>Dil Chahta Hai</em>, <em>Zindagi Khoobsoorat Hai</em>, <em>Swades</em>) plus one
              as producer for <em>Kab Hoi Gawna Hamar</em>.
            </p>
          </article>
        </div>
      </section>

      {/* Filterable Distinctions Register */}
      <section aria-labelledby="register-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-ink-muted">Verified Record</p>
            <h2
              id="register-heading"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Distinctions &amp; Prizes
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter awards by body"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-paper p-1.5"
          >
            {AWARD_FILTERS.map((tab) => {
              const active = awardFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setAwardFilter(tab.id)}
                  className={`min-h-[40px] whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white text-burgundy shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-hairline bg-white">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-paper/75 text-xs font-semibold text-ink-muted">
                  <th className="px-6 py-4">Year</th>
                  <th className="px-6 py-4">Honor</th>
                  <th className="px-6 py-4">Conferring Body</th>
                  <th className="px-6 py-4">Citation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {visibleAwards.map((entry) => (
                  <tr
                    key={`${entry.year}-${entry.honor}`}
                    className="transition-colors hover:bg-ivory/75"
                  >
                    <td className="px-6 py-4 font-mono text-xs font-medium text-burgundy tabular-nums whitespace-nowrap">
                      {entry.year}
                    </td>
                    <td className="px-6 py-4 font-semibold text-ink whitespace-nowrap">
                      {entry.honor}
                    </td>
                    <td className="px-6 py-4 text-xs text-ink-muted whitespace-nowrap">
                      {entry.body}
                    </td>
                    <td className="px-6 py-4 text-sm leading-relaxed text-ink-body">
                      {entry.citation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Sources & Archival References */}
      <section id="sources-section" aria-labelledby="sources-heading" className="border-t border-hairline pt-10">
        <p className="text-xs font-medium text-ink-muted">Documentation &amp; Image Attribution</p>
        <h2
          id="sources-heading"
          className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          Archival Sources &amp; Biographical References
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ARCHIVAL_SOURCES.map((source) => (
            <div key={source.title} className="rounded-xl border border-hairline bg-white p-5">
              <h3 className="font-sans text-sm font-semibold text-ink">{source.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{source.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
