import { ArrowLeft } from 'lucide-react';
import { getCaseStudy, type CaseStudyId } from '../../content/case-studies';
import type { CaseStudyWorkflow } from '../../content/case-studies/types';
import type { PortfolioCopy } from '../../content/types';
import { useLanguage } from '../../context/LanguageContext';
import { Reveal } from '../ui/Reveal';
import { CaseStudyCard } from './CaseStudyCard';
import { CaseStudySectionHeading } from './CaseStudySectionHeading';
import { CaseStudyToc } from './CaseStudyToc';
import { ChallengeCard } from './ChallengeCard';
import { CaseStudyDiagram } from './diagrams/CaseStudyDiagrams';
import { ProjectHero } from './ProjectHero';

export function ProjectCaseStudy({ id }: { id: CaseStudyId }) {
  const { locale, copy, dir } = useLanguage();
  const ui = copy.caseStudy;
  const data = getCaseStudy(id, locale);

  return (
    <div className="px-4 pb-24 pt-28 md:px-8 md:pt-32 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <a
          href="#projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
          {ui.backToProjects}
        </a>

        <ProjectHero hero={data.hero} />

        <div className="mt-12 flex flex-col gap-16 lg:mt-16 lg:flex-row lg:gap-12">
          <CaseStudyToc sections={data.nav} title={ui.tableOfContents} />

          <main className="min-w-0 flex-1 space-y-16 lg:space-y-20">
            <OverviewSection data={data} />
            <ProblemSection data={data} />
            <SolutionSection data={data} ui={ui} />
            <ContributionsSection data={data} />
            <ArchitectureSection data={data} ui={ui} dir={dir} />
            <WorkflowsSection data={data} ui={ui} dir={dir} />
            <DecisionsSection data={data} ui={ui} />
            <ChallengesSection data={data} />
            <TechnologySection data={data} />
            <ImpactSection data={data} />
            <ConfidentialitySection data={data} />
          </main>
        </div>
      </div>
    </div>
  );
}

function OverviewSection({ data }: { data: ReturnType<typeof getCaseStudy> }) {
  return (
    <section className="space-y-6">
      <CaseStudySectionHeading id="overview" title={data.overview.title} />
      {data.overview.paragraphs.map((p) => (
        <p key={p} className="leading-relaxed text-text-secondary">
          {p}
        </p>
      ))}
      <ul className="grid gap-4 sm:grid-cols-3">
        {data.overview.audiences.map((a) => (
          <li key={a.label}>
            <CaseStudyCard className="h-full">
              <h3 className="text-sm font-semibold text-accent">{a.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{a.detail}</p>
            </CaseStudyCard>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProblemSection({ data }: { data: ReturnType<typeof getCaseStudy> }) {
  return (
    <section className="space-y-6">
      <CaseStudySectionHeading
        id="problem"
        title={data.businessProblem.title}
        subtitle={data.businessProblem.intro}
      />
      <div className="space-y-4">
        {data.businessProblem.areas.map((area) => (
          <CaseStudyCard key={area.title}>
            <h3 className="font-display text-lg font-semibold text-text-primary">{area.title}</h3>
            {area.paragraphs.map((p) => (
              <p key={p} className="mt-2 text-sm leading-relaxed text-text-secondary">
                {p}
              </p>
            ))}
          </CaseStudyCard>
        ))}
      </div>
    </section>
  );
}

function SolutionSection({
  data,
  ui,
}: {
  data: ReturnType<typeof getCaseStudy>;
  ui: PortfolioCopy['caseStudy'];
}) {
  const sl = ui.solutionLabels;
  return (
    <section className="space-y-6">
      <CaseStudySectionHeading
        id="solution"
        title={data.proposedSolution.title}
        subtitle={data.proposedSolution.intro}
      />
      <div className="grid gap-4 md:grid-cols-2">
        {data.proposedSolution.capabilities.map((cap) => (
          <CaseStudyCard key={cap.id}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-text-primary">{cap.title}</h3>
              {cap.status ? (
                <span className="rounded-full bg-bg-muted px-2 py-0.5 text-[10px] font-medium text-text-secondary">
                  {ui.capabilityStatus[cap.status]}
                </span>
              ) : null}
            </div>
            <dl className="mt-3 space-y-2 text-sm text-text-secondary">
              <SolutionField label={sl.purpose} value={cap.purpose} />
              <SolutionField label={sl.value} value={cap.value} />
              <SolutionField label={sl.components} value={cap.components} />
            </dl>
          </CaseStudyCard>
        ))}
      </div>
    </section>
  );
}

function SolutionField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-medium text-text-primary">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function ContributionsSection({ data }: { data: ReturnType<typeof getCaseStudy> }) {
  return (
    <section className="space-y-6">
      <CaseStudySectionHeading
        id="contributions"
        title={data.contributions.title}
        subtitle={data.contributions.intro}
      />
      <p className="text-sm italic text-text-secondary/90">{data.contributions.scopeNote}</p>
      <div className="space-y-4">
        {data.contributions.areas.map((area) => (
          <CaseStudyCard key={area.id}>
            <h3 className="font-display text-lg font-semibold text-text-primary">{area.title}</h3>
            {area.paragraphs.map((p) => (
              <p key={p} className="mt-2 text-sm leading-relaxed text-text-secondary">
                {p}
              </p>
            ))}
            <ul className="mt-3 list-disc space-y-1 ps-5 text-sm text-text-secondary">
              {area.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </CaseStudyCard>
        ))}
      </div>
    </section>
  );
}

function ArchitectureSection({
  data,
  ui,
  dir,
}: {
  data: ReturnType<typeof getCaseStudy>;
  ui: PortfolioCopy['caseStudy'];
  dir: 'ltr' | 'rtl';
}) {
  return (
    <section className="space-y-6">
      <CaseStudySectionHeading
        id="architecture"
        title={data.architecture.title}
        subtitle={data.architecture.intro}
      />
      <Reveal>
        <CaseStudyDiagram id="architecture" caption={data.diagramCaptions.architecture} dir={dir} />
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2">
        {data.architecture.layers.map((layer) => (
          <CaseStudyCard key={layer.name}>
            <h3 className="text-sm font-semibold text-accent">{layer.name}</h3>
            <p className="mt-2 text-sm text-text-secondary">{layer.responsibility}</p>
          </CaseStudyCard>
        ))}
      </div>
      <CaseStudyCard>
        <h3 className="text-sm font-semibold text-text-primary">{ui.architectureRequestFlow}</h3>
        <ol className="mt-3 list-decimal space-y-2 ps-5 text-sm text-text-secondary">
          {data.architecture.requestFlow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-text-secondary">{data.architecture.separation}</p>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{data.architecture.integrations}</p>
      </CaseStudyCard>
      <Reveal>
        <CaseStudyDiagram id="client-api" caption={data.diagramCaptions['client-api']} dir={dir} />
      </Reveal>
      <Reveal>
        <CaseStudyDiagram id="data-model" caption={data.diagramCaptions['data-model']} dir={dir} />
      </Reveal>
    </section>
  );
}

function WorkflowsSection({
  data,
  ui,
  dir,
}: {
  data: ReturnType<typeof getCaseStudy>;
  ui: PortfolioCopy['caseStudy'];
  dir: 'ltr' | 'rtl';
}) {
  return (
    <section className="space-y-6">
      <CaseStudySectionHeading id="workflows" title={data.workflows.title} subtitle={data.workflows.intro} />
      <Reveal>
        <CaseStudyDiagram id="booking" caption={data.diagramCaptions.booking} dir={dir} />
      </Reveal>
      <Reveal>
        <CaseStudyDiagram id="payment" caption={data.diagramCaptions.payment} dir={dir} />
      </Reveal>
      <div className="space-y-6">
        {data.workflows.items.map((wf) => (
          <CaseStudyCard key={wf.id}>
            <h3 className="font-display text-lg font-semibold text-text-primary">{wf.title}</h3>
            <WorkflowDetails wf={wf} ui={ui} />
          </CaseStudyCard>
        ))}
      </div>
    </section>
  );
}

function WorkflowDetails({ wf, ui }: { wf: CaseStudyWorkflow; ui: PortfolioCopy['caseStudy'] }) {
  return (
    <dl className="mt-4 space-y-3 text-sm">
      <div>
        <dt className="font-semibold text-text-primary">{ui.workflowLabels.trigger}</dt>
        <dd className="text-text-secondary">{wf.trigger}</dd>
      </div>
      <div>
        <dt className="font-semibold text-text-primary">{ui.workflowLabels.steps}</dt>
        <dd>
          <ol className="mt-1 list-decimal space-y-1 ps-5 text-text-secondary">
            {wf.steps.map((s) => (
              <li key={s.label}>
                <span className="font-medium text-text-primary">{s.label}</span>
                {' — '}
                {s.detail}
              </li>
            ))}
          </ol>
        </dd>
      </div>
      <WorkflowMeta wf={wf} ui={ui} />
    </dl>
  );
}

function WorkflowMeta({ wf, ui }: { wf: CaseStudyWorkflow; ui: PortfolioCopy['caseStudy'] }) {
  const rows = [
    [ui.workflowLabels.validation, wf.validation],
    [ui.workflowLabels.components, wf.components],
    [ui.workflowLabels.outcome, wf.outcome],
    [ui.workflowLabels.failures, wf.failures],
  ] as const;
  return (
    <>
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt className="font-semibold text-text-primary">{label}</dt>
          <dd className="text-text-secondary">{value}</dd>
        </div>
      ))}
    </>
  );
}

function DecisionsSection({
  data,
  ui,
}: {
  data: ReturnType<typeof getCaseStudy>;
  ui: PortfolioCopy['caseStudy'];
}) {
  const dl = ui.decisionLabels;
  return (
    <section className="space-y-6">
      <CaseStudySectionHeading id="decisions" title={data.decisions.title} subtitle={data.decisions.intro} />
      <div className="space-y-4">
        {data.decisions.items.map((d) => (
          <CaseStudyCard key={d.id}>
            <h3 className="font-display text-lg font-semibold text-accent">{d.technology}</h3>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <DecisionField label={dl.problem} text={d.problem} />
              <DecisionField label={dl.rationale} text={d.rationale} />
              <DecisionField label={dl.alternatives} text={d.alternatives} />
              <DecisionField label={dl.tradeoffs} text={d.tradeoffs} />
              <DecisionField label={dl.role} text={d.role} className="sm:col-span-2" />
            </dl>
          </CaseStudyCard>
        ))}
      </div>
    </section>
  );
}

function DecisionField({
  label,
  text,
  className = '',
}: {
  label: string;
  text: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <dt className="font-semibold text-text-primary">{label}</dt>
      <dd className="text-text-secondary">{text}</dd>
    </div>
  );
}

function ChallengesSection({ data }: { data: ReturnType<typeof getCaseStudy> }) {
  return (
    <section className="space-y-6">
      <CaseStudySectionHeading
        id="challenges"
        title={data.challenges.title}
        subtitle={data.challenges.intro}
      />
      <div className="grid gap-4 lg:grid-cols-2">
        {data.challenges.items.map((ch, i) => (
          <Reveal key={ch.id} delay={i * 0.05}>
            <ChallengeCard item={ch} labels={data.challenges.labels} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function TechnologySection({ data }: { data: ReturnType<typeof getCaseStudy> }) {
  return (
    <section className="space-y-6">
      <CaseStudySectionHeading id="technology" title={data.technology.title} subtitle={data.technology.intro} />
      {data.technology.categories.map((cat) => (
        <div key={cat.id}>
          <h3 className="font-display text-lg font-semibold text-text-primary">{cat.title}</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {cat.items.map((tech) => (
              <li key={tech.name}>
                <CaseStudyCard className="h-full py-4">
                  <p className="font-semibold text-accent">{tech.name}</p>
                  <p className="mt-1 text-sm text-text-secondary">{tech.role}</p>
                  <p className="mt-1 text-xs text-text-secondary/80">{tech.component}</p>
                </CaseStudyCard>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

function ImpactSection({ data }: { data: ReturnType<typeof getCaseStudy> }) {
  return (
    <section className="space-y-6">
      <CaseStudySectionHeading id="impact" title={data.impact.title} />
      {data.impact.paragraphs.map((p) => (
        <p key={p} className="leading-relaxed text-text-secondary">
          {p}
        </p>
      ))}
      <ul className="list-disc space-y-2 ps-5 text-text-secondary">
        {data.impact.outcomes.map((o) => (
          <li key={o}>{o}</li>
        ))}
      </ul>
    </section>
  );
}

function ConfidentialitySection({ data }: { data: ReturnType<typeof getCaseStudy> }) {
  return (
    <section id="confidentiality">
      <CaseStudyCard className="border-border bg-bg-muted/60">
        <h2 className="font-display text-lg font-semibold text-text-primary">{data.confidentiality.title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{data.confidentiality.body}</p>
      </CaseStudyCard>
    </section>
  );
}