export function CaseStudySectionHeading({
  id,
  title,
  subtitle,
}: {
  id: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header id={id} className="mb-8 scroll-mt-32 lg:scroll-mt-24">
      <h2 className="text-2xl font-bold ltr:tracking-tight md:text-3xl">{title}</h2>
      {subtitle ? <p className="mt-3 max-w-2xl text-text-secondary">{subtitle}</p> : null}
    </header>
  );
}
