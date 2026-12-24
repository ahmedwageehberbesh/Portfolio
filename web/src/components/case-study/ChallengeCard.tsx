import type { CaseStudyChallenge } from '../../content/case-studies/types';
import { CaseStudyCard } from './CaseStudyCard';

const fields = ['challenge', 'context', 'investigation', 'approach', 'result', 'lessons'] as const;

export function ChallengeCard({
  item,
  labels,
}: {
  item: CaseStudyChallenge;
  labels: Record<(typeof fields)[number], string>;
}) {
  return (
    <CaseStudyCard>
      <h3 className="text-lg font-semibold text-text-primary">{item.title}</h3>
      <dl className="mt-4 space-y-3 text-sm">
        {fields.filter((key) => item[key]).map((key) => (
          <div key={key}>
            <dt className="font-semibold text-accent">{labels[key]}</dt>
            <dd className="mt-1 leading-relaxed text-text-secondary">{item[key]}</dd>
          </div>
        ))}
      </dl>
    </CaseStudyCard>
  );
}