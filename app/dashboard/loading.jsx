export default function DashboardLoading() {
  return (
    <>
      {/* Header skeleton */}
      <div className="mb-8">
        <div className="h-9 w-64 animate-pulse rounded-lg bg-muted" />
        <div className="mt-3 h-5 w-48 animate-pulse rounded-lg bg-muted" />
      </div>

      {/* Card grid skeleton */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col rounded-2xl bg-card p-5 ring-1 ring-border/50"
          >
            <div className="mb-3 flex items-start justify-between">
              <div className="h-5 w-32 animate-pulse rounded bg-muted" />
              <div className="h-5 w-16 animate-pulse rounded bg-muted" />
            </div>
            <div className="mb-3 h-4 w-full animate-pulse rounded bg-muted" />
            <div className="mb-3 h-20 w-full animate-pulse rounded-lg bg-muted" />
            <div className="mt-auto flex items-center justify-between">
              <div className="flex gap-1.5">
                <div className="h-5 w-12 animate-pulse rounded bg-muted" />
                <div className="h-5 w-12 animate-pulse rounded bg-muted" />
              </div>
              <div className="h-4 w-10 animate-pulse rounded bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
