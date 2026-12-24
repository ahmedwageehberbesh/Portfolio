import type { CaseStudyDiagramId } from '../../../content/case-studies/types';
import { diagramColors as c } from './diagramTheme';

interface DiagramProps {
  caption: string;
}

function DiagramFrame({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-bg-card p-4 md:p-6">
      <div className="w-full overflow-x-auto" dir="ltr" tabIndex={0}>{children}</div>
      <figcaption className="mt-3 text-sm text-text-secondary">{caption}</figcaption>
    </figure>
  );
}

function Box({
  x,
  y,
  w,
  h,
  label,
  sub,
  strong,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  strong?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill={c.fill}
        stroke={strong ? c.stroke : c.strokeSoft}
        strokeWidth={strong ? 2 : 1.5}
        opacity={0.95}
      />
      <text
        x={x + w / 2}
        y={y + (sub ? h / 2 - 6 : h / 2 + 4)}
        textAnchor="middle"
        fill={c.text}
        fontSize={13}
        fontWeight={strong ? 600 : 500}
      >
        {label}
      </text>
      {sub ? (
        <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fill={c.textMuted} fontSize={11}>
          {sub}
        </text>
      ) : null}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c.arrow} strokeWidth={1.5} markerEnd="url(#arrowhead)" />
  );
}

function ArrowDefs() {
  return (
    <defs>
      <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
        <polygon points="0 0, 8 3, 0 6" fill={c.arrow} />
      </marker>
    </defs>
  );
}

export function BookingWorkflowDiagram({ caption }: DiagramProps) {
  const steps = ['Search', 'Seat map', 'Hold', 'Validate', 'Book', 'Pay'];
  return (
    <DiagramFrame caption={caption}>
      <svg viewBox="0 0 720 120" className="mx-auto min-w-[600px] max-w-full" role="img" aria-label={caption}>
        <ArrowDefs />
        {steps.map((label, i) => {
          const x = 16 + i * 116;
          return (
            <g key={label}>
              <Box x={x} y={36} w={100} h={48} label={label} strong={i === 3 || i === 4} />
              {i < steps.length - 1 ? <Arrow x1={x + 100} y1={60} x2={x + 116} y2={60} /> : null}
            </g>
          );
        })}
        <text x={360} y={22} textAnchor="middle" fill={c.textMuted} fontSize={12}>
          Server validation & row locks at Validate / Book
        </text>
      </svg>
    </DiagramFrame>
  );
}

export function PaymentWorkflowDiagram({ caption }: DiagramProps) {
  return (
    <DiagramFrame caption={caption}>
      <svg viewBox="0 0 640 140" className="mx-auto min-w-[600px] max-w-full" role="img" aria-label={caption}>
        <ArrowDefs />
        <Box x={20} y={44} w={100} h={52} label="Checkout" sub="quote" />
        <Box x={140} y={44} w={100} h={52} label="Paymob" sub="SDK / hosted" strong />
        <Box x={260} y={44} w={100} h={52} label="Webhook" sub="HMAC verify" />
        <Box x={380} y={44} w={100} h={52} label="Backend" sub="state update" strong />
        <Box x={500} y={44} w={120} h={52} label="Reconcile" sub="open payments" />
        <Arrow x1={120} y1={70} x2={140} y2={70} />
        <Arrow x1={240} y1={70} x2={260} y2={70} />
        <Arrow x1={360} y1={70} x2={380} y2={70} />
        <Arrow x1={480} y1={70} x2={500} y2={70} />
        <path
          d="M 190 96 Q 320 120 430 96"
          fill="none"
          stroke={c.strokeSoft}
          strokeWidth={1}
          strokeDasharray="4 3"
        />
        <text x={320} y={118} textAnchor="middle" fill={c.textMuted} fontSize={11}>
          async fallback path
        </text>
      </svg>
    </DiagramFrame>
  );
}

export function ClientApiDiagram({ caption }: DiagramProps) {
  return (
    <DiagramFrame caption={caption}>
      <svg viewBox="0 0 520 312" className="mx-auto w-full min-w-[440px] max-w-[520px]" role="img" aria-label={caption}>
        <ArrowDefs />
        <Box x={180} y={16} w={160} h={40} label="UI / Screens" />
        <Arrow x1={260} y1={56} x2={260} y2={76} />
        <Box x={180} y={76} w={160} h={40} label="Cubit" />
        <Arrow x1={260} y1={116} x2={260} y2={136} />
        <Box x={160} y={136} w={200} h={40} label="Repository" strong />
        <Arrow x1={260} y1={176} x2={260} y2={196} />
        <Box x={150} y={196} w={220} h={44} label="HTTP + JWT" sub="Dio / Secure client" />
        <Arrow x1={260} y1={240} x2={260} y2={260} />
        <Box x={140} y={260} w={240} h={44} label="FastAPI endpoints" strong />
      </svg>
    </DiagramFrame>
  );
}

export function DataModelDiagram({ caption }: DiagramProps) {
  const entities = [
    { x: 40, label: 'Route' },
    { x: 160, label: 'Trip' },
    { x: 280, label: 'Seat' },
    { x: 400, label: 'Booking' },
    { x: 520, label: 'Payment' },
  ];
  return (
    <DiagramFrame caption={caption}>
      <svg viewBox="0 0 640 148" className="mx-auto min-w-[600px] max-w-full" role="img" aria-label={caption}>
        <ArrowDefs />
        {entities.map((e, i) => (
          <g key={e.label}>
            <Box x={e.x} y={28} w={88} h={44} label={e.label} strong={e.label === 'Trip' || e.label === 'Booking'} />
            {i < entities.length - 1 ? (
              <Arrow x1={e.x + 88} y1={50} x2={entities[i + 1]!.x} y2={50} />
            ) : null}
          </g>
        ))}
        <Box x={400} y={104} w={88} h={36} label="Customer" />
        <Arrow x1={444} y1={104} x2={444} y2={72} />
      </svg>
    </DiagramFrame>
  );
}

interface Step {
  label: string;
  sub?: string;
  strong?: boolean;
}

/** A row of boxes joined by arrows, for flows that go one way. */
function StepsDiagram({ caption, steps }: DiagramProps & { steps: Step[] }) {
  const box = 108;
  const pitch = 128;
  const width = steps.length * pitch + 12;
  return (
    <DiagramFrame caption={caption}>
      <svg viewBox={`0 0 ${width} 84`} className="mx-auto min-w-[600px] max-w-full" role="img" aria-label={caption}>
        <ArrowDefs />
        {steps.map((step, i) => {
          const x = 16 + i * pitch;
          return (
            <g key={step.label}>
              <Box x={x} y={14} w={box} h={56} {...step} />
              {i < steps.length - 1 ? <Arrow x1={x + box} y1={42} x2={x + pitch} y2={42} /> : null}
            </g>
          );
        })}
      </svg>
    </DiagramFrame>
  );
}

const stepDiagrams = {
  'company-request': [
    { label: 'Request' },
    { label: 'Token', sub: 'who is asking' },
    { label: 'Company', sub: 'active session', strong: true },
    { label: 'Role', sub: 'permission' },
    { label: 'Own schema', sub: 'company data', strong: true },
  ],
  'company-data': [
    { label: 'Company' },
    { label: 'Branch' },
    { label: 'Route', sub: 'with stops' },
    { label: 'Trip', sub: 'seats, vehicle', strong: true },
    { label: 'Booking', sub: 'customer', strong: true },
    { label: 'Ticket', sub: 'one seat' },
  ],
  'seat-claim': [
    { label: 'Lock trip' },
    { label: 'Check rules' },
    { label: 'Lock seat', sub: 'or next free', strong: true },
    { label: 'Save', sub: 'booking, tickets' },
    { label: 'Commit', sub: 'all or nothing', strong: true },
  ],
  'trip-day': [
    { label: 'Template' },
    { label: 'Trips', sub: 'generated' },
    { label: 'Bookings' },
    { label: 'Driver', sub: 'live list', strong: true },
    { label: 'Payments', sub: 'recorded' },
    { label: 'Summary', sub: 'daily' },
  ],
} satisfies Partial<Record<CaseStudyDiagramId, Step[]>>;

export function CaseStudyDiagram({
  id,
  caption,
}: {
  id: CaseStudyDiagramId;
  caption: string;
}) {
  switch (id) {
    case 'booking':
      return <BookingWorkflowDiagram caption={caption} />;
    case 'payment':
      return <PaymentWorkflowDiagram caption={caption} />;
    case 'client-api':
      return <ClientApiDiagram caption={caption} />;
    case 'data-model':
      return <DataModelDiagram caption={caption} />;
    default:
      return <StepsDiagram caption={caption} steps={stepDiagrams[id]} />;
  }
}