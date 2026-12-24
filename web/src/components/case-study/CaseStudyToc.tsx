import { caseStudyPath, type CaseStudyId, type CaseStudyNavSection } from '../../content/case-studies';

export function CaseStudyToc({
  id,
  sections,
  title,
}: {
  id: CaseStudyId;
  sections: CaseStudyNavSection[];
  title: string;
}) {
  return (
    <nav
      aria-label={title}
      className="sticky top-16 z-10 -mx-4 border-b border-border bg-bg-primary px-4 sm:-mx-6 sm:px-6 lg:top-24 lg:mx-0 lg:w-52 lg:shrink-0 lg:self-start lg:border-0 lg:px-0"
    >
      <p className="hidden font-semibold lg:block">{title}</p>
      <ul className="scrollbar-none flex gap-5 overflow-x-auto text-sm lg:mt-2 lg:flex-col lg:gap-0">
        {sections.map((s) => (
          <li key={s.id} className="shrink-0">
            <a
              href={caseStudyPath(id, s.id)}
              // The hash does not change when the same link is used twice.
              onClick={() => document.getElementById(s.id)?.scrollIntoView()}
              className="block py-3 text-text-secondary underline-offset-4 hover:text-text-primary hover:underline lg:py-1.5"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
