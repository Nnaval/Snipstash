export default function NewSnippetLoading() {
  return (
    <>
      <div className="mb-8">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-muted" />
        <div className="mt-2 h-5 w-64 animate-pulse rounded-lg bg-muted" />
      </div>

      <div className="rounded-2xl bg-card p-6 ring-1 ring-border/50 sm:p-8">
        <div className="space-y-6">
          {/* Title */}
          <div>
            <div className="mb-2 h-4 w-10 animate-pulse rounded bg-muted" />
            <div className="h-12 w-full animate-pulse rounded-xl bg-muted" />
          </div>

          {/* Description */}
          <div>
            <div className="mb-2 h-4 w-24 animate-pulse rounded bg-muted" />
            <div className="h-20 w-full animate-pulse rounded-xl bg-muted" />
          </div>

          {/* Language + Visibility row */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-2 h-4 w-20 animate-pulse rounded bg-muted" />
              <div className="h-12 w-full animate-pulse rounded-xl bg-muted" />
            </div>
            <div>
              <div className="mb-2 h-4 w-20 animate-pulse rounded bg-muted" />
              <div className="h-12 w-full animate-pulse rounded-xl bg-muted" />
            </div>
          </div>

          {/* Code editor */}
          <div>
            <div className="mb-2 h-4 w-10 animate-pulse rounded bg-muted" />
            <div className="h-48 w-full animate-pulse rounded-xl bg-muted" />
          </div>

          {/* Tags */}
          <div>
            <div className="mb-2 h-4 w-10 animate-pulse rounded bg-muted" />
            <div className="h-12 w-full animate-pulse rounded-xl bg-muted" />
          </div>

          {/* Button */}
          <div className="flex justify-end">
            <div className="h-11 w-36 animate-pulse rounded-lg bg-muted" />
          </div>
        </div>
      </div>
    </>
  );
}
