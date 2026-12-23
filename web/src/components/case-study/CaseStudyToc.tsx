import type { CaseStudyNavSection } from '../../content/case-studies/types';

export function CaseStudyToc({
  sections,
  title,
}: {
  sections: CaseStudyNavSection[];
  title: string;
}) {
  return (
    <>
      <nav
        aria-label={title}
        className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto pb-2 lg:hidden"
      >
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="shrink-0 rounded-full border border-border bg-bg-card px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-accent hover:text-accent"
          >
            {s.label}
          </a>
        ))}
      </nav>
    <nav
      aria-label={title}
      className="sticky top-36 hidden max-h-[calc(100vh-10rem)] overflow-y-auto lg:block lg:w-52 lg:shrink-0"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-text-secondary">{title}</p>
      <ul className="mt-3 space-y-1 border-s border-border ps-3 text-sm">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="block py-1 text-text-secondary transition-colors hover:text-accent"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
    </>
  );
}