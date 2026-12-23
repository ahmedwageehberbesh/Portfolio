import { ArrowRight, ExternalLink } from 'lucide-react';

import { caseStudyPath, projects } from '../../content';
import { useLanguage } from '../../context/LanguageContext';
import { ConceptualProjectVisual } from '../case-study/ConceptualProjectVisual';
import { Section } from '../layout/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/Button';
import { IconGithub } from '../ui/SocialIcons';

export function Projects() {
  const { copy } = useLanguage();

  return (
    <Section id="projects" ariaLabel={copy.projects.title}>
      <SectionHeading title={copy.projects.title} subtitle={copy.projects.subtitle} />
      <div className="flex flex-col gap-12">
        {projects.map((project, index) => {
          const item = copy.projects.items[project.id];
          return (
            <Reveal key={project.id} delay={index * 0.08}>
              <article className="overflow-hidden rounded-xl border border-border bg-bg-card">
                <div className="grid lg:grid-cols-2">
                  <ProjectMedia
                    screenshot={project.screenshot}
                    title={item.title}
                    placeholder={copy.projects.screenshotPlaceholder}
                    conceptualLabel={copy.projects.conceptualVisualLabel}
                    showConceptual={Boolean(project.caseStudyId)}
                  />
                  <div className="flex flex-col gap-5 p-6 md:p-8">
                    <div>
                      <p className="text-xs font-medium text-text-secondary">
                        {item.category}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-text-secondary">{item.description}</p>
                    </div>

                    {item.role ? (
                      <ProjectBlock title={copy.projects.roleLabel}>{item.role}</ProjectBlock>
                    ) : null}

                    {item.contributions.length > 0 ? (
                      <div>
                        <h4 className="text-sm font-semibold text-text-primary">
                          {copy.projects.contributionsLabel}
                        </h4>
                        <ul className="mt-2 list-disc space-y-1 ps-5 text-text-secondary">
                          {item.contributions.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    <div>
                      <h4 className="text-sm font-semibold text-text-primary">
                        {copy.projects.technologiesLabel}
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-border bg-bg-muted px-2.5 py-1 text-xs font-medium text-text-secondary"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {item.highlights.length > 0 ? (
                      <ul className="space-y-2 text-sm text-text-secondary">
                        {item.highlights.map((h) => (
                          <li key={h.text} className="flex flex-wrap items-start gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                            <span>{h.text}</span>
                            {h.status ? (
                              <span className="rounded-full bg-bg-muted px-2 py-0.5 text-[10px] font-medium text-text-secondary">
                                {copy.projects.highlightStatus[h.status]}
                              </span>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {project.caseStudyId ? (
                      <ButtonLink
                        href={caseStudyPath(project.caseStudyId)}
                        variant="primary"
                        className="mt-auto w-fit"
                      >
                        {copy.projects.exploreCaseStudy}
                        <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
                      </ButtonLink>
                    ) : null}

                    <ProjectLinks
                      github={project.github}
                      live={project.live}
                      githubLabel={copy.projects.githubLabel}
                      liveLabel={copy.projects.liveDemoLabel}
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function ProjectMedia({
  screenshot,
  title,
  placeholder,
  conceptualLabel,
  showConceptual,
}: {
  screenshot: string;
  title: string;
  placeholder: string;
  conceptualLabel: string;
  showConceptual: boolean;
}) {
  return (
    <div className="flex min-h-48 items-center justify-center border-b border-border bg-bg-muted p-8 lg:min-h-full lg:border-b-0 lg:border-e">
      {screenshot ? (
        <img
          src={screenshot}
          alt={title}
          className="max-h-64 w-full rounded-lg object-cover shadow-lg lg:max-h-80"
          loading="lazy"
        />
      ) : showConceptual ? (
        <ConceptualProjectVisual title={title} label={conceptualLabel} />
      ) : (
        <div className="flex h-full min-h-[12rem] w-full flex-col items-center justify-center rounded-lg border border-dashed border-border p-6 text-center">
          <span className="font-display text-xl font-semibold text-text-primary">{title}</span>
          <p className="mt-2 text-sm text-text-secondary">{placeholder}</p>
        </div>
      )}
    </div>
  );
}

function ProjectBlock({ title, children }: { title: string; children: string }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-text-primary">{title}</h4>
      <p className="mt-1 text-text-secondary">{children}</p>
    </div>
  );
}

function ProjectLinks({
  github,
  live,
  githubLabel,
  liveLabel,
}: {
  github: string;
  live: string;
  githubLabel: string;
  liveLabel: string;
}) {
  if (!github && !live) return null;
  return (
    <div className="mt-auto flex flex-wrap gap-3 pt-2">
      {github ? (
        <ButtonLink href={github} variant="secondary" target="_blank" rel="noopener noreferrer">
          <IconGithub className="size-4" />
          {githubLabel}
        </ButtonLink>
      ) : null}
      {live ? (
        <ButtonLink href={live} variant="secondary" target="_blank" rel="noopener noreferrer">
          <ExternalLink className="size-4" aria-hidden />
          {liveLabel}
        </ButtonLink>
      ) : null}
    </div>
  );
}