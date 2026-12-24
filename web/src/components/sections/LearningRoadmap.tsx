import { Check, ChevronDown } from 'lucide-react';

import { roadmapPhases } from '../../content';
import type { TopicStatus } from '../../content/types';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';

export function LearningRoadmap() {
  const { copy } = useLanguage();

  return (
    <Section id="learning" ariaLabel={copy.learning.title}>
      <SectionHeading title={copy.learning.title} subtitle={copy.learning.description} />
      <ol>
        {roadmapPhases.map((phase, index) => {
          const phaseCopy = copy.learning.phases[phase.id];
          const done = phase.topics.filter((t) => t.status === 'completed').length;
          const started = phase.topics.some((t) => t.status !== 'exploring');
          const last = index === roadmapPhases.length - 1;
          return (
            <li key={phase.id} className="relative flex gap-4 sm:gap-6">
              {last ? null : (
                <span
                  className={`absolute bottom-0 start-[1.1875rem] top-10 w-1 ${started ? 'bg-seat' : 'bg-border'}`}
                  aria-hidden
                />
              )}
              <span
                className={`relative flex size-10.5 shrink-0 items-center justify-center rounded-full border-4 text-sm font-bold ${started ? 'border-seat bg-seat text-ink' : 'border-border'}`}
                aria-hidden
              >
                {index + 1}
              </span>
              <details open={started} className="group mb-6 min-w-0 flex-1">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
                  <div className="flex flex-wrap items-baseline gap-x-4">
                    <h3 className="text-lg font-semibold">{phaseCopy.title}</h3>
                    <span className="text-sm text-text-secondary">
                    {copy.learning.completedCount
                      .replace('{done}', String(done))
                      .replace('{total}', String(phase.topics.length))}
                    </span>
                  </div>
                  <ChevronDown className="ms-auto size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <ul className="grid gap-x-10 pb-4 pt-2 sm:grid-cols-2">
                  {phase.topics.map((topic) => (
                    <li
                      key={topic.id}
                      className="flex items-center justify-between gap-4 border-b border-border py-2.5"
                    >
                      <span>{phaseCopy.topics[topic.id]}</span>
                      <TopicState status={topic.status} label={copy.learning.statusLegend[topic.status]} />
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

function TopicState({ status, label }: { status: TopicStatus; label: string }) {
  if (status === 'learning') {
    return (
      <span className="shrink-0 rounded bg-seat px-2 py-0.5 text-sm font-semibold text-ink">{label}</span>
    );
  }
  return (
    <span
      className={`flex shrink-0 items-center gap-1.5 text-sm ${status === 'completed' ? 'font-medium text-go' : 'text-text-secondary'}`}
    >
      {status === 'completed' ? <Check className="size-4" aria-hidden /> : null}
      {label}
    </span>
  );
}
