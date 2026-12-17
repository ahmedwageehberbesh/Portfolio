import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function Section({ id, className = '', children, ariaLabel }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`scroll-mt-40 px-4 py-16 md:scroll-mt-44 md:px-8 md:py-24 lg:px-12 ${className}`}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}