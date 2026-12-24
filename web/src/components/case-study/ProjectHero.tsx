import type { CaseStudyHero as HeroCopy } from '../../content/case-studies/types';

export function ProjectHero({ hero }: { hero: HeroCopy }) {
  return (
    <section className="rounded-2xl bg-ink p-6 text-white ring-1 ring-ink-soft/25 sm:p-10 md:p-14">
      <h1 className="text-4xl font-extrabold ltr:tracking-tight md:text-5xl">{hero.title}</h1>
      <p className="mt-2 text-ink-soft">{hero.category}</p>
      <div className="mt-8 grid gap-x-14 gap-y-6 lg:grid-cols-2">
        <p className="text-lg md:text-xl">{hero.description}</p>
        <p className="text-ink-soft">{hero.roleSummary}</p>
      </div>
    </section>
  );
}
