import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function Section({ id, className = 'py-16 md:py-24', children, ariaLabel }: SectionProps) {
  return (
    <section id={id} aria-label={ariaLabel} className={`scroll-mt-16 px-4 sm:px-6 lg:px-10 ${className}`}>
      <div className="mx-auto max-w-[1150px]">{children}</div>
    </section>
  );
}
