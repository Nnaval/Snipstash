"use client";

import { RefreshCw, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function DashboardError({ error, reset }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/50 py-16">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10">
        <span className="text-xl">!</span>
      </div>
      <h2 className="mb-2 text-lg font-semibold text-foreground">Something went wrong</h2>
      <p className="mb-6 max-w-sm text-center text-sm text-muted-foreground">
        There was an error loading this page. Please try again.
      </p>
      <div className="flex items-center gap-3">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-all duration-200 hover:bg-accent-hover"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </button>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-muted-foreground ring-1 ring-border/50 transition-all duration-200 hover:bg-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Dashboard
        </Link>
      </div>
    </div>
  );
}
