import type { Hook } from "@/data/hooks";
import { CATEGORY_META } from "@/lib/categories";

export function HookCard({ hook }: { hook: Hook }) {
  const category = CATEGORY_META[hook.category];

  return (
    <div className="flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold text-foreground">{hook.name}</h3>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${category.badge}`}
        >
          {category.label}
        </span>
      </div>

      <p className="text-sm text-muted">{hook.description}</p>

      {(hook.events?.length || hook.language) && (
        <div className="flex flex-wrap gap-1.5">
          {hook.events?.map((event) => (
            <span
              key={event}
              className="rounded-md bg-chip px-2 py-0.5 text-xs text-muted"
            >
              {event}
            </span>
          ))}
          {hook.language && (
            <span className="rounded-md bg-chip px-2 py-0.5 text-xs text-muted">
              {hook.language}
            </span>
          )}
        </div>
      )}

      <a
        href={hook.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/50 rounded"
      >
        View on GitHub →
      </a>
    </div>
  );
}
