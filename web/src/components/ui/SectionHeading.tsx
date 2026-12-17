import type { ReactNode } from 'react';

import { Reveal } from './Reveal';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'start' | 'center';
  children?: ReactNode;
}

export function SectionHeading({
  title,
  subtitle,
  align = 'start',
  children,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-start items-start';

  return (
    <Reveal className={`mb-12 flex max-w-3xl flex-col gap-3 ${alignClass}`}>
      <h2 className="font-display text-2xl font-semibold tracking-tight text-text-primary md:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-lg leading-relaxed text-text-secondary">{subtitle}</p>
      ) : null}
      {children}
    </Reveal>
  );
}