import { useState } from 'react';

import { caseStudyPath, projects, skillCategories, type SkillEntry } from '../../content';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';

const allSkills = skillCategories.flatMap((category) => category.skills);

export function Skills() {
  const { copy } = useLanguage();
  const [selected, setSelected] = useState('FastAPI');
  const skill = allSkills.find((s) => s.name === selected)!;

  return (
    <Section id="skills" ariaLabel={copy.skills.title}>
      <SectionHeading title={copy.skills.title} subtitle={copy.skills.subtitle} />
      <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div className="flex flex-col gap-8">
          {skillCategories.map((category) => (
            <div key={category.id}>
              <h3 id={`skills-${category.id}`} className="font-semibold">
                {copy.skills.categories[category.id]}
              </h3>
              <ul aria-labelledby={`skills-${category.id}`} className="mt-3 flex flex-wrap gap-2">
                {category.skills.map((s) => (
                  <li key={s.name}>
                    <button
                      type="button"
                      aria-pressed={s.name === selected}
                      onClick={() => setSelected(s.name)}
                      className="min-h-11 rounded-md border border-border px-3.5 py-2 text-sm font-medium transition-colors hover:border-accent aria-pressed:border-seat aria-pressed:bg-seat aria-pressed:text-ink"
                    >
                      {s.name}
                    </button>
                  </li>
                ))}
              </ul>
              {/* Small screens: open next to the pressed button instead of beside the list. */}
              {category.skills.includes(skill) ? (
                <SkillEvidence skill={skill} className="mt-4 lg:hidden" />
              ) : null}
            </div>
          ))}
        </div>

        <SkillEvidence skill={skill} className="sticky top-24 hidden lg:block" />
      </div>
    </Section>
  );
}

function SkillEvidence({ skill, className }: { skill: SkillEntry; className: string }) {
  const { copy, locale } = useLanguage();

  return (
    <div
      aria-live="polite"
      className={`rounded-2xl bg-bg-card p-5 sm:p-8 ${className}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-xl font-bold sm:text-2xl">{skill.name}</h3>
        <p className="text-sm text-text-secondary">{copy.skills.familiarity[skill.familiarity]}</p>
      </div>
      {skill.evidence ? (
        <ul className="mt-3 divide-y divide-border sm:mt-4">
          {projects.map((project) => {
            const note = skill.evidence?.[project.id]?.[locale];
            return (
              <li key={project.id} className={`py-3 sm:py-4 ${note ? '' : 'text-text-secondary'}`}>
                <h4 className={note ? 'font-semibold' : 'font-medium'}>
                  {copy.projects.items[project.id].title}
                </h4>
                <p className="text-sm text-text-secondary sm:text-base">
                  {note ?? copy.skills.notInProject}
                </p>
                {note && project.caseStudyId ? (
                  <a
                    href={caseStudyPath(project.caseStudyId, 'technology')}
                    className="mt-1 inline-block text-sm font-semibold text-accent underline underline-offset-4"
                  >
                    {copy.skills.readCaseStudy}
                  </a>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-4 text-text-secondary">{copy.skills.noEvidence}</p>
      )}
    </div>
  );
}
