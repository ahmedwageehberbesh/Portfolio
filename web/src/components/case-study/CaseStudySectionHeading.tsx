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
    <header id={id} className="scroll-mt-40 md:scroll-mt-44">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-text-primary md:text-3xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-3 max-w-3xl leading-relaxed text-text-secondary">{subtitle}</p> : null}
    </header>
  );
}