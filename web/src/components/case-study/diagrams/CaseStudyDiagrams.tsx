import type { CaseStudyDiagramId } from '../../../content/case-studies/types';
import { diagramColors as c } from './diagramTheme';

interface DiagramProps {
  caption: string;
  dir: 'ltr' | 'rtl';
}

function DiagramFrame({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-bg-muted/50 p-4 md:p-6">
      <div className="w-full overflow-x-auto">{children}</div>
      <figcaption className="mt-3 text-center text-xs text-text-secondary">{caption}</figcaption>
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
        fontSize={11}
        fontWeight={strong ? 600 : 500}
      >
        {label}
      </text>
      {sub ? (
        <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fill={c.textMuted} fontSize={9}>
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

export function ArchitectureDiagram({ caption }: DiagramProps) {
  return (
    <DiagramFrame caption={caption}>
      <svg viewBox="0 0 640 420" className="mx-auto min-w-[320px] max-w-full" role="img" aria-label={caption}>
        <ArrowDefs />
        <Box x={40} y={24} w={160} h={44} label="Customer app" />
        <Box x={240} y={24} w={160} h={44} label="Driver app" />
        <Box x={440} y={24} w={160} h={44} label="Admin app" />
        <Arrow x1={120} y1={68} x2={320} y2={108} />
        <Arrow x1={320} y1={68} x2={320} y2={108} />
        <Arrow x1={520} y1={68} x2={320} y2={108} />
        <Box x={200} y={108} w={240} h={48} label="FastAPI" sub="/api/v1 · /api/v2" strong />
        <Arrow x1={320} y1={156} x2={320} y2={188} />
        <Box x={160} y={188} w={320} h={48} label="Use cases & services" strong />
        <Arrow x1={320} y1={236} x2={320} y2={268} />
        <Box x={200} y={268} w={240} h={44} label="Repositories" />
        <Arrow x1={320} y1={312} x2={320} y2={344} />
        <Box x={220} y={344} w={200} h={44} label="MySQL" strong />
        <Box x={24} y={188} w={110} h={40} label="Redis" sub="cache · OTP" />
        <Box x={506} y={188} w={110} h={40} label="Paymob" sub="payments" />
        <Box x={506} y={268} w={110} h={40} label="FCM" sub="push" />
        <Arrow x1={134} y1={208} x2={160} y2={208} />
        <Arrow x1={480} y1={208} x2={506} y2={208} />
        <Arrow x1={400} y1={210} x2={506} y2={288} />
      </svg>
    </DiagramFrame>
  );
}

export function BookingWorkflowDiagram({ caption }: DiagramProps) {
  const steps = ['Search', 'Seat map', 'Hold', 'Validate', 'Book', 'Pay'];
  return (
    <DiagramFrame caption={caption}>
      <svg viewBox="0 0 720 120" className="mx-auto min-w-[320px] max-w-full" role="img" aria-label={caption}>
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
        <text x={360} y={22} textAnchor="middle" fill={c.textMuted} fontSize={10}>
          Server validation & row locks at Validate / Book
        </text>
      </svg>
    </DiagramFrame>
  );
}

export function PaymentWorkflowDiagram({ caption }: DiagramProps) {
  return (
    <DiagramFrame caption={caption}>
      <svg viewBox="0 0 640 140" className="mx-auto min-w-[320px] max-w-full" role="img" aria-label={caption}>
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
        <text x={320} y={118} textAnchor="middle" fill={c.textMuted} fontSize={9}>
          async fallback path
        </text>
      </svg>
    </DiagramFrame>
  );
}

export function ClientApiDiagram({ caption }: DiagramProps) {
  return (
    <DiagramFrame caption={caption}>
      <svg viewBox="0 0 520 280" className="mx-auto min-w-[280px] max-w-full" role="img" aria-label={caption}>
        <ArrowDefs />
        <Box x={180} y={16} w={160} h={40} label="UI / Screens" />
        <Arrow x1={260} y1={56} x2={260} y2={76} />
        <Box x={180} y={76} w={160} h={40} label="Cubit" />
        <Arrow x1={260} y1={116} x2={260} y2={136} />
        <Box x={160} y={136} w={200} h={40} label="Repository" strong />
        <Arrow x1={260} y1={176} x2={260} y2={196} />
        <Box x={150} y={196} w={220} h={44} label="HTTP + JWT" sub="Dio / Secure client" />
        <Arrow x1={260} y1={240} x2={260} y2={228} />
        <Box x={140} y={232} w={240} h={44} label="FastAPI endpoints" strong />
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
      <svg viewBox="0 0 620 100" className="mx-auto min-w-[320px] max-w-full" role="img" aria-label={caption}>
        <ArrowDefs />
        {entities.map((e, i) => (
          <g key={e.label}>
            <Box x={e.x} y={28} w={88} h={44} label={e.label} strong={e.label === 'Trip' || e.label === 'Booking'} />
            {i < entities.length - 1 ? (
              <Arrow x1={e.x + 88} y1={50} x2={entities[i + 1]!.x} y2={50} />
            ) : null}
          </g>
        ))}
        <Box x={240} y={82} w={88} h={36} label="Customer" />
        <Arrow x1={444} y1={72} x2={284} y2={90} />
      </svg>
    </DiagramFrame>
  );
}

export function CaseStudyDiagram({
  id,
  caption,
  dir,
}: {
  id: CaseStudyDiagramId;
  caption: string;
  dir: 'ltr' | 'rtl';
}) {
  void dir;
  switch (id) {
    case 'architecture':
      return <ArchitectureDiagram caption={caption} dir={dir} />;
    case 'booking':
      return <BookingWorkflowDiagram caption={caption} dir={dir} />;
    case 'payment':
      return <PaymentWorkflowDiagram caption={caption} dir={dir} />;
    case 'client-api':
      return <ClientApiDiagram caption={caption} dir={dir} />;
    case 'data-model':
      return <DataModelDiagram caption={caption} dir={dir} />;
    default:
      return null;
  }
}