import { Code2 } from "lucide-react";
import Link from "next/link";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-card p-16 ring-1 ring-border/50">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
        <Code2 className="h-8 w-8 text-accent" />
      </div>
      <h2 className="mt-6 text-xl font-semibold text-foreground">
        No snippets yet
      </h2>
      <p className="mt-2 text-center text-sm text-muted-foreground">
        Your saved code snippets will appear here. Start building your library!
      </p>
      <Link
        href="/dashboard/new"
        className="mt-6 rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-all duration-200 hover:bg-accent-hover"
      >
        Create your first snippet
      </Link>
    </div>
  );
}
