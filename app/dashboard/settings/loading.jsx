export default function SettingsLoading() {
  return (
    <>
      <div className="mb-8">
        <div className="h-8 w-32 animate-pulse rounded-lg bg-muted" />
        <div className="mt-2 h-5 w-56 animate-pulse rounded-lg bg-muted" />
      </div>

      <div className="rounded-2xl bg-card p-6 ring-1 ring-border/50 sm:p-8">
        <div className="space-y-6">
          {/* Name field */}
          <div>
            <div className="mb-2 h-4 w-12 animate-pulse rounded bg-muted" />
            <div className="h-12 w-full animate-pulse rounded-xl bg-muted" />
          </div>

          {/* Email field */}
          <div>
            <div className="mb-2 h-4 w-12 animate-pulse rounded bg-muted" />
            <div className="h-12 w-full animate-pulse rounded-xl bg-muted" />
          </div>

          {/* Password section */}
          <div className="pt-4">
            <div className="mb-4 h-5 w-36 animate-pulse rounded bg-muted" />
            <div className="space-y-4">
              <div className="h-12 w-full animate-pulse rounded-xl bg-muted" />
              <div className="h-12 w-full animate-pulse rounded-xl bg-muted" />
            </div>
          </div>

          {/* Button */}
          <div className="flex justify-end">
            <div className="h-11 w-32 animate-pulse rounded-lg bg-muted" />
          </div>
        </div>
      </div>
    </>
  );
}
