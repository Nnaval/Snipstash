export default function PublicSnippetLoading() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6">
        <div className="h-8 w-72 animate-pulse rounded-lg bg-muted" />
        <div className="mt-3 flex items-center gap-3">
          <div className="h-8 w-8 animate-pulse rounded-full bg-muted" />
          <div className="h-4 w-32 animate-pulse rounded bg-muted" />
          <div className="h-4 w-20 animate-pulse rounded bg-muted" />
        </div>
      </div>

      {/* Description */}
      <div className="mb-6 h-5 w-full animate-pulse rounded bg-muted" />

      {/* Code block */}
      <div className="h-80 w-full animate-pulse rounded-2xl bg-muted" />

      {/* Tags */}
      <div className="mt-6 flex gap-2">
        <div className="h-7 w-16 animate-pulse rounded-md bg-muted" />
        <div className="h-7 w-20 animate-pulse rounded-md bg-muted" />
      </div>
    </div>
  );
}
