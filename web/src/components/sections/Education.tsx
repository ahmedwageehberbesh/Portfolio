import { educationEntries } from '../../content';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

export function Education() {
  const { copy } = useLanguage();

  return (
    <Section id="education" className="border-t border-border bg-bg-muted" ariaLabel={copy.education.title}>
      <SectionHeading title={copy.education.title} subtitle={copy.education.subtitle} />
      <ol className="flex flex-col gap-4">
        {educationEntries.map((entry, index) => {
          const item = copy.education.items[entry.id];
          return (
            <Reveal key={entry.id} delay={index * 0.06}>
              <li>
                <div className="rounded-xl border border-border bg-bg-card p-6">
                  {entry.period ? (
                    <time className="text-sm font-medium text-text-secondary">{entry.period}</time>
                  ) : null}
                  <h3 className="mt-1 font-display text-xl font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  {item.institution ? (
                    <p className="mt-1 text-text-primary">{item.institution}</p>
                  ) : null}
                  {item.detail ? (
                    <p className="mt-2 text-text-secondary">{item.detail}</p>
                  ) : null}
                </div>
              </li>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}