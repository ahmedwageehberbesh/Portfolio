import { educationEntries } from '../../content';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';

export function Education() {
  const { copy, locale } = useLanguage();

  return (
    <Section id="education" className="pt-16 md:pt-24" ariaLabel={copy.education.title}>
      <SectionHeading title={copy.education.title} />
      <ul className="divide-y divide-border border-y border-border">
        {educationEntries.map((entry) => {
          const item = copy.education.items[entry.id];
          return (
            <li key={entry.id} className="grid gap-x-14 gap-y-1 py-6 md:grid-cols-[17rem_1fr] lg:grid-cols-[21rem_1fr]">
              <p className="text-text-secondary">{entry.period[locale]}</p>
              <div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p>{item.institution}</p>
                <p className="mt-1 text-text-secondary">{item.detail}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
