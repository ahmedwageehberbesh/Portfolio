import type { ReactNode } from 'react';

export function CaseStudyCard({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-xl border border-border bg-bg-card/80 p-6 shadow-sm backdrop-blur-sm md:p-8 ${className}`}
    >
      {children}
    </div>
  );
}