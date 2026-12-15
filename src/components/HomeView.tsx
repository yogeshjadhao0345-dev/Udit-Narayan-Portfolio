import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  CAREER_STATS,
  PORTFOLIO_IMAGES,
  QUOTES,
  type ArchivalPhoto,
  type PortfolioPage,
} from '../data/uditData';
import { ArchivalImage } from './ArchivalImage';

interface HomeViewProps {
  onNavigate: (page: PortfolioPage) => void;
  onExpandPhoto: (photo: ArchivalPhoto) => void;
}

export function HomeView({ onNavigate, onExpandPhoto }: HomeViewProps) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const currentQuote = QUOTES[quoteIndex];

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % QUOTES.length);
  };

  const handlePrevQuote = () => {
    setQuoteIndex((prev) => (prev - 1 + QUOTES.length) % QUOTES.length);
  };

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Split Editorial Hero */}
      <section aria-label="Introduction" className="pt-2">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between rounded-2xl border border-hairline bg-white p-7 sm:p-10 lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-ink-muted">
                <span>Musical Portfolio</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span className="font-mono tabular-nums">1980 – Present</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>Padma Bhushan Laureate</span>
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.35rem,4.2vw,3.75rem)] leading-[1.08] font-bold tracking-tight text-ink">
                Songs Steeped in Romance, Warmth &amp; Timeless Melody
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-[1.75] text-ink-body">
                From his beginnings at Radio Nepal and his 1980 Hindi debut alongside Mohammed Rafi
                in <em>Unees-Bees</em> to four National Film Awards, five Filmfare trophies across
                three decades, and the Padma Bhushan, Udit Narayan’s voice remains an enduring
                touchstone of Indian cinema.
              </p>
            </div>

            <div className="mt-9 border-t border-hairline pt-7">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('discography')}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-burgundy px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-burgundy-deep"
                >
                  <span>Explore Discography</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('biography')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2 py-2 text-sm font-semibold text-burgundy underline-offset-4 transition-colors duration-150 hover:text-burgundy-deep hover:underline"
                >
                  <span>Read Biography</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-ink-muted">
                Named the <em className="text-ink">Prince of Playback Singing</em> by Lata Mangeshkar
                <span aria-hidden="true" className="mx-2">·</span>
                Only male vocalist in Filmfare history to win across the 1980s, 1990s &amp; 2000s
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ArchivalImage
              photo={PORTFOLIO_IMAGES.heroStage}
              priority
              showOverlayCaption
              onExpand={onExpandPhoto}
              className="h-full min-h-[380px] lg:min-h-[460px]"
            />
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Career Highlights Strip */}
      <section aria-label="Career Highlights">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAREER_STATS.map((stat) => (
            <div
              key={stat.label}
              className="editorial-card rounded-xl border border-hairline bg-white p-6"
            >
              <div className="font-display text-4xl font-bold tracking-tight text-burgundy tabular-nums">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-ink">{stat.label}</div>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Voices & Reflections — Verified Interview Quotes Rotator */}
      <section aria-labelledby="voices-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-ink-muted">Documented Interviews &amp; Tributes</p>
            <h2
              id="voices-heading"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              In His Own Words
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-2 font-mono text-xs text-ink-muted tabular-nums">
              {String(quoteIndex + 1).padStart(2, '0')} / {String(QUOTES.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrevQuote}
              aria-label="Previous quote"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-white text-ink transition-colors hover:border-burgundy hover:text-burgundy"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNextQuote}
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border border-hairline bg-white px-4 text-xs font-semibold text-ink transition-colors hover:border-burgundy hover:text-burgundy"
            >
              <span>Next Quote</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <figure className="mt-5 rounded-2xl border border-hairline bg-white p-8 sm:p-11">
          <blockquote className="font-display text-2xl leading-[1.45] font-medium italic text-ink sm:text-[1.85rem]">
            “{currentQuote.text}”
          </blockquote>
          <figcaption className="mt-6 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            <span className="font-semibold text-burgundy">— {currentQuote.attribution}</span>
            <span aria-hidden="true">·</span>
            <span>{currentQuote.context}</span>
          </figcaption>
        </figure>
      </section>

      {/* Portfolio Section Gateway Cards (3-Column Grid) */}
      <section aria-labelledby="sections-heading">
        <div className="mb-6">
          <p className="text-xs font-medium text-ink-muted">Curated Chapters</p>
          <h2
            id="sections-heading"
            className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Inside the Archive
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <article className="editorial-card flex flex-col justify-between rounded-xl border border-hairline bg-white p-7">
            <div>
              <p className="text-xs font-medium text-ink-muted">01 · Biography</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                About Udit Narayan
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-body">
                Follow his journey from Baisi in Bihar and Radio Nepal to classical training at
                Bharatiya Vidya Bhavan and Mumbai’s golden playback era.
              </p>
            </div>
            <div className="mt-6 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('biography')}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg bg-burgundy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-burgundy-deep"
              >
                <span>Read Biography</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          <article className="editorial-card flex flex-col justify-between rounded-xl border border-hairline bg-white p-7">
            <div>
              <p className="text-xs font-medium text-ink-muted">02 · Discography</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                Iconic Recordings
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-body">
                Filter verified Hindi, Nepali, Tamil, and Bhojpuri recordings by decade or National
                Film Award honors, complete with composer and lyricist credits.
              </p>
            </div>
            <div className="mt-6 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('discography')}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg bg-burgundy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-burgundy-deep"
              >
                <span>Browse Discography</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          <article className="editorial-card flex flex-col justify-between rounded-xl border border-hairline bg-white p-7">
            <div>
              <p className="text-xs font-medium text-ink-muted">03 · Artistry &amp; Honors</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                Voice, Craft &amp; Awards
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-body">
                Explore his vocal legacy, legendary composer collaborations, and official national
                honors including the Padma Shri, Padma Bhushan, and National Film Awards.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('craft')}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg bg-burgundy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-burgundy-deep"
              >
                <span>Explore Craft</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('awards')}
                className="inline-flex min-h-[40px] items-center whitespace-nowrap px-2 text-xs font-semibold text-burgundy underline-offset-4 hover:text-burgundy-deep hover:underline"
              >
                View Awards
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Historic National Investiture Photographs */}
      <section aria-labelledby="gallery-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-ink-muted">Rashtrapati Bhavan Archives</p>
            <h2
              id="gallery-heading"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              National Honor Photographs
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('awards')}
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-burgundy underline-offset-4 hover:text-burgundy-deep hover:underline"
          >
            <span>See All Awards</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <figure className="space-y-3">
            <ArchivalImage
              photo={PORTFOLIO_IMAGES.padmaBhushan}
              aspectClassName="aspect-[4/3]"
              onExpand={onExpandPhoto}
            />
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-1 text-xs text-ink-muted">
              <span className="text-ink-body">{PORTFOLIO_IMAGES.padmaBhushan.caption}</span>
              <span className="font-mono shrink-0">{PORTFOLIO_IMAGES.padmaBhushan.credit}</span>
            </figcaption>
          </figure>

          <figure className="space-y-3">
            <ArchivalImage
              photo={PORTFOLIO_IMAGES.padmaShri}
              aspectClassName="aspect-[4/3]"
              onExpand={onExpandPhoto}
            />
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-1 text-xs text-ink-muted">
              <span className="text-ink-body">{PORTFOLIO_IMAGES.padmaShri.caption}</span>
              <span className="font-mono shrink-0">{PORTFOLIO_IMAGES.padmaShri.credit}</span>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
