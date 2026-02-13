export default function CollectionsLoading() {
  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="h-8 w-40 animate-pulse rounded-lg bg-muted" />
          <div className="mt-2 h-5 w-56 animate-pulse rounded-lg bg-muted" />
        </div>
        <div className="h-10 w-36 animate-pulse rounded-lg bg-muted" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col rounded-2xl bg-card p-5 ring-1 ring-border/50"
          >
            <div className="mb-3 flex items-start gap-3">
              <div className="h-10 w-10 animate-pulse rounded-lg bg-muted" />
              <div>
                <div className="h-5 w-28 animate-pulse rounded bg-muted" />
                <div className="mt-1.5 h-4 w-16 animate-pulse rounded bg-muted" />
              </div>
            </div>
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
    </>
  );
}
