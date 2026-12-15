import {
  COMPOSER_COLLABS,
  CRAFT_PILLARS,
  MULTILINGUAL_REACH,
  PORTFOLIO_IMAGES,
  type ArchivalPhoto,
} from '../data/uditData';
import { ArchivalImage } from './ArchivalImage';

interface CraftViewProps {
  onExpandPhoto: (photo: ArchivalPhoto) => void;
}

export function CraftView({ onExpandPhoto }: CraftViewProps) {
  return (
    <div className="space-y-16">
      {/* Page Banner */}
      <section className="rounded-2xl border border-burgundy-deep bg-burgundy-deep px-7 py-10 text-white sm:px-11 sm:py-12">
        <p className="text-xs font-medium text-burgundy-tint">Musical Craft &amp; Style</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          The Architecture of a Timeless Playback Voice
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ivory/85">
          How Maithili and Nepali folk roots, classical training at Bharatiya Vidya Bhavan, and
          over 200 duets with Lata Mangeshkar shaped a defining vocal legacy.
        </p>
      </section>

      {/* Wide Archival Feature Plate */}
      <figure className="space-y-3">
        <ArchivalImage
          photo={PORTFOLIO_IMAGES.musicHeritage}
          aspectClassName="aspect-[16/9]"
          onExpand={onExpandPhoto}
        />
        <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-1 text-xs text-ink-muted">
          <span className="text-ink-body">{PORTFOLIO_IMAGES.musicHeritage.caption}</span>
          <span className="font-mono shrink-0">{PORTFOLIO_IMAGES.musicHeritage.credit}</span>
        </figcaption>
      </figure>

      {/* Four Artistic Pillars */}
      <section aria-labelledby="pillars-heading">
        <div className="mb-6">
          <p className="text-xs font-medium text-ink-muted">Vocal Signature</p>
          <h2
            id="pillars-heading"
            className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Four Pillars of His Artistry
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CRAFT_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="editorial-card rounded-xl border border-hairline bg-white p-7"
            >
              <p className="text-xs font-medium text-ink-muted">
                <span className="font-mono text-burgundy">{pillar.index}</span>
                <span aria-hidden="true" className="mx-2">·</span>
                <span>{pillar.subtitle}</span>
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.8] text-ink-body">{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Composer Partnerships */}
      <section aria-labelledby="composers-heading">
        <div className="mb-6">
          <p className="text-xs font-medium text-ink-muted">Creative Partnerships</p>
          <h2
            id="composers-heading"
            className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Defining Composer Collaborations
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMPOSER_COLLABS.map((collab) => (
            <article
              key={collab.composer}
              className="rounded-xl border border-hairline bg-white p-6"
            >
              <p className="font-mono text-xs text-burgundy tabular-nums">{collab.era}</p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-ink">
                {collab.composer}
              </h3>
              <p className="mt-2.5 text-xs leading-relaxed font-medium text-ink-body">
                {collab.signatureTracks}
              </p>
              <p className="mt-3 border-t border-hairline pt-3 text-xs leading-relaxed text-ink-muted">
                {collab.note}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Multilingual Canvas */}
      <section aria-labelledby="languages-heading">
        <div className="mb-6">
          <p className="text-xs font-medium text-ink-muted">Linguistic Breadth</p>
          <h2
            id="languages-heading"
            className="mt-1 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            A Voice Across 30+ Languages
          </h2>
        </div>

        <div className="overflow-hidden rounded-2xl border border-hairline bg-white">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-paper/75 text-xs font-semibold text-ink-muted">
                  <th className="px-6 py-4">Language Tradition</th>
                  <th className="px-6 py-4">Region</th>
                  <th className="px-6 py-4">Archival Highlight</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {MULTILINGUAL_REACH.map((row) => (
                  <tr key={row.language} className="transition-colors hover:bg-ivory/75">
                    <td className="px-6 py-4 font-semibold text-ink whitespace-nowrap">
                      {row.language}
                    </td>
                    <td className="px-6 py-4 text-xs text-ink-muted whitespace-nowrap">
                      {row.region}
                    </td>
                    <td className="px-6 py-4 text-sm text-ink-body">{row.highlight}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
