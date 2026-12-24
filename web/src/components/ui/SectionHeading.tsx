export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10 max-w-2xl md:mb-14">
      <h2 className="text-3xl font-bold ltr:leading-tight ltr:tracking-tight md:text-[2.5rem]">{title}</h2>
      {subtitle ? <p className="mt-4 text-text-secondary md:text-lg">{subtitle}</p> : null}
    </div>
  );
}
