import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  BIO_CHAPTERS,
  PORTFOLIO_IMAGES,
  TIMELINE_MILESTONES,
  type ArchivalPhoto,
} from '../data/uditData';
import { ArchivalImage } from './ArchivalImage';

interface BiographyViewProps {
  onExpandPhoto: (photo: ArchivalPhoto) => void;
}

export function BiographyView({ onExpandPhoto }: BiographyViewProps) {
  const [activeChapterId, setActiveChapterId] = useState<'roots' | 'breakthrough' | 'golden'>('roots');
  const [timelineIndex, setTimelineIndex] = useState(0);

  const activeChapter = BIO_CHAPTERS.find((c) => c.id === activeChapterId) ?? BIO_CHAPTERS[0];
  const activeMilestone = TIMELINE_MILESTONES[timelineIndex];

  const handlePrevMilestone = () => {
    setTimelineIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextMilestone = () => {
    setTimelineIndex((prev) => Math.min(TIMELINE_MILESTONES.length - 1, prev + 1));
  };

  return (
    <div className="space-y-16">
      {/* Page Banner */}
      <section className="rounded-2xl border border-burgundy-deep bg-burgundy-deep px-7 py-10 text-white sm:px-11 sm:py-12">
        <p className="text-xs font-medium text-burgundy-tint">Biography · Life &amp; Journey</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          From Baisi &amp; Radio Nepal to Mumbai’s Golden Era
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ivory/85">
          Born on December 1, 1955, in Baisi village of Bihar’s Supaul district with deep family
          roots in Nepal, Udit Narayan Jha carried classical training and folk warmth into one of
          the most celebrated playback careers in Indian cinema.
        </p>
      </section>

      {/* Interactive Era Tabs + Real Portrait of Udit Narayan */}
      <section aria-labelledby="life-chapters-heading">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-7">
            <h2
              id="life-chapters-heading"
              className="font-display text-3xl font-bold tracking-tight text-ink"
            >
              Three Chapters of a Musical Life
            </h2>

            <div
              role="tablist"
              aria-label="Biography chapters"
              className="mt-5 inline-flex flex-wrap gap-1.5 rounded-xl bg-paper p-1.5"
            >
              {BIO_CHAPTERS.map((chapter) => {
                const selected = chapter.id === activeChapterId;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveChapterId(chapter.id)}
                    className={`min-h-[40px] whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 ${
                      selected
                        ? 'bg-white text-burgundy shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {chapter.tabLabel}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="mt-5 flex-1 rounded-2xl border border-hairline bg-white p-7 sm:p-8"
            >
              <p className="text-xs font-medium text-ink-muted">
                <span className="font-mono text-burgundy tabular-nums">{activeChapter.span}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{activeChapter.location}</span>
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                {activeChapter.title}
              </h3>
              <div className="mt-4 space-y-4 text-sm leading-[1.8] text-ink-body sm:text-[15px]">
                {activeChapter.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <figure className="flex flex-col justify-between space-y-3 lg:col-span-5">
            <ArchivalImage
              photo={PORTFOLIO_IMAGES.bioPortrait}
              onExpand={onExpandPhoto}
              className="h-full min-h-[340px]"
            />
            <figcaption className="px-1 text-xs leading-relaxed text-ink-muted">
              {PORTFOLIO_IMAGES.bioPortrait.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Interactive Career Milestone Timeline */}
      <section aria-labelledby="timeline-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-ink-muted">Chronology</p>
            <h2
              id="timeline-heading"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Career Milestones
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 font-mono text-xs text-ink-muted tabular-nums">
              {String(timelineIndex + 1).padStart(2, '0')} / {String(TIMELINE_MILESTONES.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrevMilestone}
              disabled={timelineIndex === 0}
              aria-label="Previous milestone"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-white text-ink transition-colors hover:border-burgundy hover:text-burgundy disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNextMilestone}
              disabled={timelineIndex === TIMELINE_MILESTONES.length - 1}
              aria-label="Next milestone"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-burgundy text-white transition-colors hover:bg-burgundy-deep disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Clickable Year Rail */}
        <div
          className="mt-6 flex gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Career years"
        >
          {TIMELINE_MILESTONES.map((milestone, idx) => {
            const isCurrent = idx === timelineIndex;
            return (
              <button
                key={milestone.year}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => setTimelineIndex(idx)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-lg border px-4 py-2 font-mono text-xs font-medium tabular-nums transition-colors ${
                  isCurrent
                    ? 'border-burgundy bg-burgundy text-white'
                    : 'border-hairline bg-white text-ink-muted hover:border-burgundy hover:text-ink'
                }`}
              >
                {milestone.year}
              </button>
            );
          })}
        </div>

        {/* Active Milestone Panel */}
        <div className="mt-4 rounded-2xl border border-hairline bg-white p-7 sm:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-hairline pb-5">
            <div>
              <p className="font-mono text-sm font-medium text-burgundy tabular-nums">
                {activeMilestone.year}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                {activeMilestone.heading}
              </h3>
            </div>
            <p className="text-xs font-medium text-ink-muted">{activeMilestone.location}</p>
          </div>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-body">
            {activeMilestone.summary}
          </p>
        </div>
      </section>
    </div>
  );
}
