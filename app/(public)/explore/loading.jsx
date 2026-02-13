export default function ExploreLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="h-9 w-48 animate-pulse rounded-lg bg-muted" />
        <div className="mt-2 h-5 w-72 animate-pulse rounded-lg bg-muted" />
      </div>

      {/* Search bar skeleton */}
      <div className="mb-8 h-12 w-full animate-pulse rounded-xl bg-muted" />

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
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
              <div className="h-4 w-24 animate-pulse rounded bg-muted" />
              <div className="h-4 w-10 animate-pulse rounded bg-muted" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
