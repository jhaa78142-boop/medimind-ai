/**
 * Shimmer skeleton primitives. Compose these to roughly match the shape of
 * the final content so there's no layout jump when real content mounts.
 */
export function Skeleton({ className = "", style }) {
  return <div className={`skeleton-shimmer rounded-lg ${className}`} style={style} />;
}

export function SkeletonStatCards({ count = 4 }) {
  return (
    <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card-shell p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <Skeleton className="h-10 w-10 rounded-xl" />
            <Skeleton className="h-5 w-14 rounded-full" />
          </div>
          <div>
            <Skeleton className="h-6 w-20 mb-2" />
            <Skeleton className="h-3.5 w-28" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkeletonCard({ className = "", lines = 3 }) {
  return (
    <div className={`card-shell p-6 ${className}`}>
      <Skeleton className="h-4 w-40 mb-5" />
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className={`h-3.5 mb-2.5 ${i === lines - 1 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  );
}

export function SkeletonChart({ className = "", height = 220 }) {
  return (
    <div className={`card-shell p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>
      <Skeleton className="w-full rounded-xl" style={{ height }} />
    </div>
  );
}

export function SkeletonTable({ rows = 5, cols = 4 }) {
  return (
    <div className="card-shell overflow-hidden p-5">
      <div className="grid gap-4 mb-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {Array.from({ length: cols }).map((_, i) => <Skeleton key={i} className="h-3 w-16" />)}
      </div>
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="grid gap-4 mb-4" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {Array.from({ length: cols }).map((_, c) => <Skeleton key={c} className="h-4" />)}
        </div>
      ))}
    </div>
  );
}
