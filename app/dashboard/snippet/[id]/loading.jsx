export default function SnippetDetailLoading() {
  return (
    <div className="mx-auto max-w-4xl">
      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <div className="h-8 w-64 animate-pulse rounded-lg bg-muted" />
          <div className="mt-2 h-5 w-40 animate-pulse rounded-lg bg-muted" />
        </div>
        <div className="flex gap-2">
          <div className="h-10 w-20 animate-pulse rounded-lg bg-muted" />
          <div className="h-10 w-20 animate-pulse rounded-lg bg-muted" />
        </div>
      </div>

      {/* Meta row */}
      <div className="mb-6 flex flex-wrap gap-2">
        <div className="h-7 w-24 animate-pulse rounded-md bg-muted" />
        <div className="h-7 w-16 animate-pulse rounded-md bg-muted" />
        <div className="h-7 w-20 animate-pulse rounded-md bg-muted" />
      </div>

      {/* Description */}
      <div className="mb-6 h-5 w-full animate-pulse rounded bg-muted" />

      {/* Code block */}
      <div className="h-72 w-full animate-pulse rounded-2xl bg-muted" />

      {/* Tags */}
      <div className="mt-6 flex gap-2">
        <div className="h-7 w-16 animate-pulse rounded-md bg-muted" />
        <div className="h-7 w-20 animate-pulse rounded-md bg-muted" />
        <div className="h-7 w-14 animate-pulse rounded-md bg-muted" />
      </div>
    </div>
  );
}
