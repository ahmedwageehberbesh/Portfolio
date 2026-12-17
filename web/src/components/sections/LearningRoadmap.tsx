import { roadmapPhases } from '../../content';
import type { TopicStatus } from '../../content/types';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

const statusClass: Record<TopicStatus, string> = {
  exploring: 'roadmap-status-exploring',
  learning: 'roadmap-status-learning',
  completed: 'roadmap-status-completed',
};

export function LearningRoadmap() {
  const { copy } = useLanguage();
  const statuses: TopicStatus[] = ['exploring', 'learning', 'completed'];

  return (
    <Section id="learning" className="border-t border-border bg-bg-muted" ariaLabel={copy.learning.title}>
      <SectionHeading title={copy.learning.title} subtitle={copy.learning.description} />

      <Reveal className="mb-8 flex flex-wrap gap-2">
        {statuses.map((status) => (
          <span
            key={status}
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${statusClass[status]}`}
          >
            {copy.learning.statusLegend[status]}
          </span>
        ))}
      </Reveal>

      <ol className="flex flex-col gap-8">
        {roadmapPhases.map((phase, phaseIndex) => {
          const phaseCopy = copy.learning.phases[phase.id];
          return (
            <Reveal key={phase.id} delay={phaseIndex * 0.05}>
              <li className="rounded-xl border border-border bg-bg-card p-5 md:p-6">
                <h3 className="font-display text-lg font-semibold text-text-primary">
                  {phaseCopy.title}
                </h3>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {phase.topics.map((topic) => (
                    <li
                      key={topic.id}
                      className="flex items-center justify-between gap-2 rounded-lg bg-bg-muted px-3 py-2"
                    >
                      <span className="text-sm text-text-primary">
                        {phaseCopy.topics[topic.id]}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${statusClass[topic.status]}`}
                      >
                        {copy.learning.statusLegend[topic.status]}
                      </span>
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}