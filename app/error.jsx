"use client";

import { Code2, RefreshCw } from "lucide-react";
import Link from "next/link";

export default function GlobalError({ error, reset }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/10 blur-[100px]" />
      </div>

      <div className="text-center">
        <Link href="/" className="mb-8 inline-flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
            <Code2 className="h-6 w-6 text-accent" />
          </div>
          <span className="text-2xl font-bold text-foreground">SnipStash</span>
        </Link>

        <h1 className="mt-6 text-2xl font-bold text-foreground">Something went wrong</h1>
        <p className="mt-2 max-w-md text-muted-foreground">
          An unexpected error occurred. Please try again or go back to the home page.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/25 transition-all duration-300 hover:bg-accent-hover hover:-translate-y-0.5"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-xl px-6 py-3 text-sm font-semibold text-foreground ring-1 ring-border transition-all duration-300 hover:bg-muted"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
