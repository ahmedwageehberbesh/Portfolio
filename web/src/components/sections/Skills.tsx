import { skillCategories } from '../../content';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

export function Skills() {
  const { copy } = useLanguage();

  return (
    <Section id="skills" ariaLabel={copy.skills.title}>
      <SectionHeading title={copy.skills.title} subtitle={copy.skills.subtitle} />
      <div className="grid gap-6 md:grid-cols-2">
        {skillCategories.map((category, index) => (
          <Reveal key={category.id} delay={index * 0.05}>
            <article className="h-full rounded-xl border border-border bg-bg-card p-6">
              <h3 className="font-display text-xl font-semibold text-text-primary">
                {copy.skills.categories[category.id]}
              </h3>
              <ul className="mt-5 flex flex-col gap-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 last:border-0 last:pb-0"
                  >
                    <span className="font-medium text-text-primary">{skill.name}</span>
                    <span className="text-xs font-medium text-text-secondary">
                      {copy.skills.familiarity[skill.familiarity]}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}