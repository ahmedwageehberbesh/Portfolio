/** Labeled conceptual visual for the project card — not a production screenshot */
export function ConceptualProjectVisual({ title, label }: { title: string; label: string }) {
  return (
    <div className="flex h-full min-h-[12rem] w-full flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border bg-gradient-to-br from-bg-muted to-bg-card p-6">
      <svg
        viewBox="0 0 240 120"
        className="w-full max-w-[220px] text-accent"
        aria-hidden
      >
        <rect x="8" y="12" width="64" height="36" rx="6" fill="currentColor" opacity="0.12" stroke="currentColor" />
        <rect x="88" y="12" width="64" height="36" rx="6" fill="currentColor" opacity="0.12" stroke="currentColor" />
        <rect x="168" y="12" width="64" height="36" rx="6" fill="currentColor" opacity="0.12" stroke="currentColor" />
        <rect x="48" y="68" width="144" height="40" rx="8" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="1.5" />
        <line x1="40" y1="48" x2="120" y2="68" stroke="currentColor" opacity="0.4" />
        <line x1="120" y1="48" x2="120" y2="68" stroke="currentColor" opacity="0.4" />
        <line x1="200" y1="48" x2="120" y2="68" stroke="currentColor" opacity="0.4" />
      </svg>
      <div className="text-center">
        <span className="font-display text-lg font-semibold text-text-primary">{title}</span>
        <p className="mt-1 text-xs text-text-secondary">{label}</p>
      </div>
    </div>
  );
}