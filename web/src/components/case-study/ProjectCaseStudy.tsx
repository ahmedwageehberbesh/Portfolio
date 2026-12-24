import { ArrowLeft } from 'lucide-react';
import { caseStudyDiagrams, getCaseStudy, type CaseStudyId } from '../../content/case-studies';
import type { CaseStudyWorkflow } from '../../content/case-studies/types';
import type { PortfolioCopy } from '../../content/types';
import { useLanguage } from '../../context/LanguageContext';
import { CaseStudyCard } from './CaseStudyCard';
import { CaseStudySectionHeading } from './CaseStudySectionHeading';
import { CaseStudyToc } from './CaseStudyToc';
import { ChallengeCard } from './ChallengeCard';
import { ArchitectureExplorer } from './diagrams/ArchitectureExplorer';
import { CaseStudyDiagram } from './diagrams/CaseStudyDiagrams';
import { ProjectHero } from './ProjectHero';

export function ProjectCaseStudy({ id }: { id: CaseStudyId }) {
  const { locale, copy } = useLanguage();
  const ui = copy.caseStudy;
  const data = getCaseStudy(id, locale);

  return (
    <div className="px-4 pb-24 pt-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1150px]">
        <a
          href="#projects"
          className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
        >
          <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
          {ui.backToProjects}
        </a>

        <ProjectHero hero={data.hero} />

        <div className="mt-8 flex flex-col gap-12 lg:mt-16 lg:flex-row lg:gap-14">
          <CaseStudyToc id={id} sections={data.nav} title={ui.tableOfContents} />

          <div className="min-w-0 flex-1 space-y-20 lg:space-y-28">
            <OverviewSection data={data} />
            <ProblemSection data={data} />
            <SolutionSection data={data} ui={ui} />
            <BenefitsSection data={data} ui={ui} />
            <ContributionsSection data={data} />
            <ArchitectureSection id={id} data={data} ui={ui} />
            <WorkflowsSection id={id} data={data} ui={ui} />
            <DecisionsSection data={data} ui={ui} />
            <ChallengesSection data={data} />
            <TechnologySection data={data} />
            <ImpactSection data={data} />
            <ConfidentialitySection data={data} />
          </div>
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
      <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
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
      <div className="space-y-8">
        {data.businessProblem.areas.map((area) => (
          <CaseStudyCard key={area.title}>
            <h3 className="text-lg font-semibold text-text-primary">{area.title}</h3>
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
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        {data.proposedSolution.capabilities.map((cap) => (
          <CaseStudyCard key={cap.id}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-base font-semibold text-text-primary">{cap.title}</h3>
              {cap.status ? (
                <span className="rounded-full bg-bg-muted px-2 py-0.5 text-xs font-medium text-text-secondary">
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

function BenefitsSection({
  data,
  ui,
}: {
  data: ReturnType<typeof getCaseStudy>;
  ui: PortfolioCopy['caseStudy'];
}) {
  const labels = ui.benefitLabels;
  // Wide screens show the labels once, as column headings. Small screens repeat them in each item.
  const label = 'text-sm font-medium text-text-secondary md:sr-only';
  return (
    <section>
      <CaseStudySectionHeading id="benefits" title={data.benefits.title} subtitle={data.benefits.intro} />
      <div className="hidden grid-cols-3 gap-x-8 pb-3 text-sm font-medium text-text-secondary md:grid" aria-hidden>
        <span>{labels.problem}</span>
        <span>{labels.solution}</span>
        <span>{labels.benefit}</span>
      </div>
      <ul>
        {data.benefits.items.map((item) => (
          <li key={item.problem} className="border-t-2 border-border py-5">
            <dl className="grid gap-x-8 gap-y-3 md:grid-cols-3">
              <div>
                <dt className={label}>{labels.problem}</dt>
                <dd className="font-semibold">{item.problem}</dd>
              </div>
              <div>
                <dt className={label}>{labels.solution}</dt>
                <dd className="text-text-secondary">{item.solution}</dd>
              </div>
              <div>
                <dt className={label}>{labels.benefit}</dt>
                <dd className="border-s-4 border-seat ps-3">{item.benefit}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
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
      <p className="text-sm text-text-secondary">{data.contributions.scopeNote}</p>
      <div className="space-y-8">
        {data.contributions.areas.map((area) => (
          <CaseStudyCard key={area.id}>
            <h3 className="text-lg font-semibold text-text-primary">{area.title}</h3>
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
  id,
  data,
  ui,
}: {
  id: CaseStudyId;
  data: ReturnType<typeof getCaseStudy>;
  ui: PortfolioCopy['caseStudy'];
}) {
  return (
    <section className="space-y-6">
      <CaseStudySectionHeading
        id="architecture"
        title={data.architecture.title}
        subtitle={data.architecture.intro}
      />
      <ArchitectureExplorer key={id} id={id} data={data} />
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
      {caseStudyDiagrams[id].architecture.map((diagram) => (
        <CaseStudyDiagram key={diagram} id={diagram} caption={data.diagramCaptions[diagram] ?? ''} />
      ))}
    </section>
  );
}

function WorkflowsSection({
  id,
  data,
  ui,
}: {
  id: CaseStudyId;
  data: ReturnType<typeof getCaseStudy>;
  ui: PortfolioCopy['caseStudy'];
}) {
  return (
    <section className="space-y-6">
      <CaseStudySectionHeading id="workflows" title={data.workflows.title} subtitle={data.workflows.intro} />
      {caseStudyDiagrams[id].workflows.map((diagram) => (
        <CaseStudyDiagram key={diagram} id={diagram} caption={data.diagramCaptions[diagram] ?? ''} />
      ))}
      <div className="space-y-6">
        {data.workflows.items.map((wf) => (
          <CaseStudyCard key={wf.id}>
            <h3 className="text-lg font-semibold text-text-primary">{wf.title}</h3>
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
      <div className="space-y-8">
        {data.decisions.items.map((d) => (
          <CaseStudyCard key={d.id}>
            <h3 className="text-lg font-semibold text-accent">{d.technology}</h3>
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
      <div className="grid gap-x-10 gap-y-10 lg:grid-cols-2">
        {data.challenges.items.map((ch) => (
            <ChallengeCard key={ch.id} item={ch} labels={data.challenges.labels} />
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
          <h3 className="text-lg font-semibold text-text-primary">{cat.title}</h3>
          <ul className="mt-3 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {cat.items.map((tech) => (
              <li key={tech.name}>
                <CaseStudyCard className="h-full">
                  <p className="font-semibold text-accent">{tech.name}</p>
                  <p className="mt-1 text-sm text-text-secondary">{tech.role}</p>
                  <p className="mt-1 text-xs text-text-secondary">{tech.component}</p>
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
    <section id="confidentiality" className="scroll-mt-32 lg:scroll-mt-24">
      <CaseStudyCard>
        <h2 className="text-lg font-semibold text-text-primary">{data.confidentiality.title}</h2>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{data.confidentiality.body}</p>
      </CaseStudyCard>
    </section>
  );
}