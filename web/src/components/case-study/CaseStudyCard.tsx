import type { ReactNode } from 'react';

export function CaseStudyCard({ className = '', children }: { className?: string; children: ReactNode }) {
  return <div className={`border-t-2 border-border pt-5 ${className}`}>{children}</div>;
}
