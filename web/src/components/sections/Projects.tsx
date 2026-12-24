import { ExternalLink } from 'lucide-react';

import { caseStudyPath, getCaseStudy, projects, type ProjectData } from '../../content';
import { useLanguage } from '../../context/LanguageContext';
import { Section } from '../layout/Section';
import { ButtonLink } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { IconGithub } from '../ui/SocialIcons';

export function Projects() {
  const { copy } = useLanguage();

  return (
    <Section id="projects" ariaLabel={copy.projects.title}>
      <SectionHeading title={copy.projects.title} subtitle={copy.projects.subtitle} />
      <div className="flex flex-col gap-16">
        {projects.map((project) =>
          project.caseStudyId ? (
            <LeadProject key={project.id} project={project} caseStudyId={project.caseStudyId} />
          ) : (
            <Project key={project.id} project={project} />
          ),
        )}
      </div>
    </Section>
  );
}

function LeadProject({
  project,
  caseStudyId,
}: {
  project: ProjectData;
  caseStudyId: NonNullable<ProjectData['caseStudyId']>;
}) {
  const { copy, locale } = useLanguage();
  const item = copy.projects.items[project.id];
  const { overview, benefits } = getCaseStudy(caseStudyId, locale);

  return (
    <article id={`project-${project.id}`} className="scroll-mt-24 overflow-hidden rounded-2xl bg-bg-card">
      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="p-6 sm:p-10">
          <h3 className="text-3xl font-bold md:text-4xl">{item.title}</h3>
          <p className="mt-1 font-medium text-text-secondary">{item.category}</p>
          <p className="mt-5 md:text-lg">{item.description}</p>

          <h4 className="mt-7 font-semibold">{copy.projects.contributionsLabel}</h4>
          <ul className="mt-2 list-disc space-y-1.5 ps-5 text-text-secondary marker:text-accent">
            {item.contributions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <Technologies names={project.technologies} label={copy.projects.technologiesLabel} />
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={caseStudyPath(caseStudyId)}>{copy.projects.exploreCaseStudy}</ButtonLink>
            <ProjectLinks project={project} />
          </div>
        </div>

        <ul className="flex flex-col justify-center divide-y divide-border bg-bg-muted px-6 sm:px-10">
          {overview.audiences.map((audience) => (
            <li key={audience.label} className="py-7">
              <h4 className="text-lg font-semibold">{audience.label}</h4>
              <p className="mt-1 text-text-secondary">{audience.detail}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-border p-6 sm:p-10">
        <h4 className="text-lg font-semibold">{copy.projects.benefitsTitle}</h4>
        <ul className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-3">
          {benefits.items.slice(0, 3).map((item) => (
            <li key={item.problem} className="border-t-4 border-seat pt-4">
              <h5 className="font-semibold">{item.problem}</h5>
              <p className="mt-1.5 text-text-secondary">{item.benefit}</p>
            </li>
          ))}
        </ul>
        <a
          href={caseStudyPath(caseStudyId, 'benefits')}
          className="mt-6 inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-4"
        >
          {copy.projects.benefitsLink}
        </a>
      </div>
    </article>
  );
}

function Project({ project }: { project: ProjectData }) {
  const { copy } = useLanguage();
  const item = copy.projects.items[project.id];

  return (
    <article
      id={`project-${project.id}`}
      className="grid scroll-mt-24 gap-x-14 gap-y-6 sm:px-10 lg:grid-cols-[1.15fr_1fr]"
    >
      <div>
        <h3 className="text-2xl font-bold">{item.title}</h3>
        <p className="mt-1 font-medium text-text-secondary">{item.category}</p>
        <p className="mt-4">{item.description}</p>
        <Technologies names={project.technologies} label={copy.projects.technologiesLabel} />
        <div className="mt-6 flex flex-wrap gap-3 empty:hidden">
          <ProjectLinks project={project} />
        </div>
      </div>
      <ul className="list-disc space-y-2 ps-5 text-text-secondary marker:text-accent lg:pt-2">
        {item.highlights.map((h) => (
          <li key={h.text}>{h.text}</li>
        ))}
      </ul>
    </article>
  );
}

function Technologies({ names, label }: { names: string[]; label: string }) {
  return (
    <ul aria-label={label} className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-accent">
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: ProjectData }) {
  const { copy } = useLanguage();
  return (
    <>
      {project.github ? (
        <ButtonLink href={project.github} variant="secondary" target="_blank" rel="noopener noreferrer">
          <IconGithub className="size-4" />
          {copy.projects.githubLabel}
        </ButtonLink>
      ) : null}
      {project.live ? (
        <ButtonLink href={project.live} variant="secondary" target="_blank" rel="noopener noreferrer">
          <ExternalLink className="size-4" aria-hidden />
          {copy.projects.liveDemoLabel}
        </ButtonLink>
      ) : null}
    </>
  );
}
