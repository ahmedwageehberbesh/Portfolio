import { useState } from 'react';

import { architectureMaps, type CaseStudyCopy, type CaseStudyId } from '../../../content/case-studies';
import { useLanguage } from '../../../context/LanguageContext';

const ROW = 92;
const NODE = 56;

const centerX = (col: number) => `${((col * 2 + 1) / 6) * 100}%`;
const centerY = (row: number) => row * ROW + NODE / 2;

export function ArchitectureExplorer({ id: studyId, data }: { id: CaseStudyId; data: CaseStudyCopy }) {
  const { copy } = useLanguage();
  const t = copy.caseStudy.explorer;
  const { nodes, edges, initial } = architectureMaps[studyId];
  const { parts } = data.architecture;
  const [selected, setSelected] = useState(initial);
  const linked = edges.flatMap(([a, b]) => (a === selected ? [b] : b === selected ? [a] : []));
  const node = (id: string) => nodes.find((n) => n.id === id)!;
  const rows = Math.max(...nodes.map((n) => n.row));

  return (
    <figure>
      <figcaption className="mb-5 font-medium">{t.hint}</figcaption>
      <div className="grid gap-6 rounded-2xl bg-bg-card p-4 sm:p-6 md:grid-cols-[1.5fr_1fr]">
        <div dir="ltr" className="relative" style={{ height: ROW * rows + NODE }}>
          <svg className="absolute inset-0 size-full" aria-hidden>
            {edges.map(([a, b]) => {
              const active = a === selected || b === selected;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={centerX(node(a).col)}
                  y1={centerY(node(a).row)}
                  x2={centerX(node(b).col)}
                  y2={centerY(node(b).row)}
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
                  {parts[id]?.label}
                </span>
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="min-h-52 border-t border-border pt-5 md:border-s md:border-t-0 md:ps-6 md:pt-0">
          <h3 className="text-xl font-bold">{parts[selected]?.label}</h3>
          <p className="mt-2 text-text-secondary">{parts[selected]?.detail}</p>
          <p className="mt-5 text-sm font-semibold">{t.connects}</p>
          <ul className="mt-1 text-sm text-text-secondary">
            {linked.map((id) => (
              <li key={id}>{parts[id]?.label}</li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}
