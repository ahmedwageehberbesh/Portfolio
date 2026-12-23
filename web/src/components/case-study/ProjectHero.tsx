import type { CaseStudyHero as HeroCopy } from '../../content/case-studies/types';
import { Reveal } from '../ui/Reveal';

export function ProjectHero({ hero }: { hero: HeroCopy }) {
  return (
    <Reveal>
      <section className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-bg-card via-bg-muted/80 to-bg-card p-8 md:p-12">
        <div
          className="pointer-events-none absolute -end-24 -top-24 size-64 rounded-full bg-accent/15 blur-3xl"
          aria-hidden
        />
        <p className="text-xs font-medium uppercase tracking-wider text-accent">{hero.category}</p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
          {hero.title}
        </h1>
        {hero.subtitle ? (
          <p className="mt-1 text-lg text-text-secondary" lang="ar" dir="rtl">
            {hero.subtitle}
          </p>
        ) : null}
        <p className="mt-6 font-display text-xl font-semibold leading-snug text-text-primary md:text-2xl">
          {hero.headline}
        </p>
        <p className="mt-4 max-w-3xl leading-relaxed text-text-secondary">{hero.description}</p>
        <p className="mt-6 border-t border-border pt-6 text-sm leading-relaxed text-text-secondary">
          {hero.roleSummary}
        </p>
      </section>
    </Reveal>
  );
}