import { useState } from 'react';

import type { CaseStudyCopy } from '../../../content/case-studies/types';
import type { ArchitectureNodeId } from '../../../content/types';
import { useLanguage } from '../../../context/LanguageContext';

const nodes: { id: ArchitectureNodeId; row: number; col: number }[] = [
  { id: 'customer', row: 0, col: 0 },
  { id: 'driver', row: 0, col: 1 },
  { id: 'admin', row: 0, col: 2 },
  { id: 'api', row: 1, col: 1 },
  { id: 'redis', row: 2, col: 0 },
  { id: 'usecases', row: 2, col: 1 },
  { id: 'paymob', row: 2, col: 2 },
  { id: 'repositories', row: 3, col: 1 },
  { id: 'fcm', row: 3, col: 2 },
  { id: 'mysql', row: 4, col: 1 },
];

const edges: [ArchitectureNodeId, ArchitectureNodeId][] = [
  ['customer', 'api'],
  ['driver', 'api'],
  ['admin', 'api'],
  ['api', 'usecases'],
  ['paymob', 'api'],
  ['usecases', 'redis'],
  ['usecases', 'paymob'],
  ['usecases', 'fcm'],
  ['usecases', 'repositories'],
  ['repositories', 'mysql'],
];

const ROW = 92;
const NODE = 56;
const byId = Object.fromEntries(nodes.map((n) => [n.id, n])) as Record<
  ArchitectureNodeId,
  (typeof nodes)[number]
>;
const centerX = (id: ArchitectureNodeId) => `${((byId[id].col * 2 + 1) / 6) * 100}%`;
const centerY = (id: ArchitectureNodeId) => byId[id].row * ROW + NODE / 2;

const neighbours = (id: ArchitectureNodeId) =>
  edges.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []));

export function ArchitectureExplorer({ data }: { data: CaseStudyCopy }) {
  const { copy } = useLanguage();
  const t = copy.caseStudy.explorer;
  const [selected, setSelected] = useState<ArchitectureNodeId>('usecases');
  const linked = neighbours(selected);

  const [customers, drivers, operations] = data.overview.audiences;
  const [, api, usecases, repositories, mysql] = data.architecture.layers;
  const descriptions: Record<ArchitectureNodeId, string | undefined> = {
    customer: customers?.detail,
    driver: drivers?.detail,
    admin: operations?.detail,
    api: api?.responsibility,
    usecases: usecases?.responsibility,
    repositories: repositories?.responsibility,
    mysql: mysql?.responsibility,
    redis: t.redis,
    paymob: t.paymob,
    fcm: t.fcm,
  };

  return (
    <figure>
      <figcaption className="mb-5 font-medium">{t.hint}</figcaption>
      <div className="grid gap-6 rounded-2xl bg-bg-card p-4 sm:p-6 md:grid-cols-[1.5fr_1fr]">
        <div dir="ltr" className="relative" style={{ height: ROW * 4 + NODE }}>
          <svg className="absolute inset-0 size-full" aria-hidden>
            {edges.map(([a, b]) => {
              const active = a === selected || b === selected;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={centerX(a)}
                  y1={centerY(a)}
                  x2={centerX(b)}
                  y2={centerY(b)}
                  className={active ? 'stroke-seat-strong' : 'stroke-text-secondary/40'}
                  strokeWidth={active ? 4 : 1.5}
                />
              );
            })}
          </svg>
          {nodes.map(({ id, row, col }) => {
            const isLinked = linked.includes(id);
            return (
              <button
                key={id}
                type="button"
                aria-pressed={id === selected}
                onClick={() => setSelected(id)}
                style={{ top: row * ROW, left: `${(col / 3) * 100}%`, height: NODE }}
                className="group absolute w-1/3 px-1 sm:px-2"
              >
                <span
                  dir="auto"
                  className={`flex size-full items-center justify-center rounded-md border-2 px-1 text-center text-xs font-semibold leading-tight transition-colors sm:text-sm ${
                    id === selected
                      ? 'border-seat bg-seat text-ink'
                      : isLinked
                        ? 'border-seat-strong bg-bg-card'
                        : 'border-border bg-bg-muted group-hover:border-accent'
                  }`}
                >
                  {t.nodes[id]}
                </span>
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="min-h-52 border-t border-border pt-5 md:border-s md:border-t-0 md:ps-6 md:pt-0">
          <h3 className="text-xl font-bold">{t.nodes[selected]}</h3>
          <p className="mt-2 text-text-secondary">{descriptions[selected]}</p>
          <p className="mt-5 text-sm font-semibold">{t.connects}</p>
          <ul className="mt-1 text-sm text-text-secondary">
            {linked.map((id) => (
              <li key={id}>{t.nodes[id]}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-3 text-sm text-text-secondary">{data.diagramCaptions.architecture}</p>
    </figure>
  );
}
