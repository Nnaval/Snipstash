import Link from "next/link";
import { FolderOpen } from "lucide-react";
import { LANGUAGES } from "@/lib/languages";

export default function SnippetCard({ snippet }) {
  const langLabel =
    LANGUAGES.find((l) => l.value === snippet.language)?.label ||
    snippet.language;

  const codePreview = snippet.code.split("\n").slice(0, 3).join("\n");
  const displayTags = snippet.tags.slice(0, 3);
  const extraTags = snippet.tags.length - 3;

  const date = new Date(snippet.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <Link
      href={`/dashboard/snippet/${snippet.id}`}
      className="group flex min-w-0 flex-col overflow-hidden rounded-2xl bg-card p-5 ring-1 ring-border/50 transition-all duration-200 hover:ring-accent/30 hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="truncate text-base font-semibold text-foreground transition-colors group-hover:text-accent">
          {snippet.title}
        </h3>
        <span className="shrink-0 rounded-md bg-accent/10 px-2 py-0.5 text-sm font-medium text-accent">
          {langLabel}
        </span>
      </div>

      {snippet.description && (
        <p className="mb-3 line-clamp-2 text-base text-muted-foreground">
          {snippet.description}
        </p>
      )}

      <div className="mb-3 overflow-hidden rounded-lg bg-muted p-3">
        <pre className="overflow-hidden text-sm text-muted-foreground">
          <code className="line-clamp-3 font-mono">{codePreview}</code>
        </pre>
      </div>

      <div className="mt-auto flex flex-col gap-2">
        {snippet.collection && (
          <div className="flex items-center gap-1.5">
            <FolderOpen className="h-3.5 w-3.5 text-accent" />
            <span className="truncate text-sm text-accent">
              {snippet.collection.name}
            </span>
          </div>
        )}
        <div className="flex items-center justify-between gap-1">
          <div className="flex flex-wrap gap-1">
            {displayTags.map((st) => (
              <span
                key={st.tag.name}
                className="rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground"
              >
                {st.tag.name}
              </span>
            ))}
            {extraTags > 0 && (
              <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                +{extraTags}
              </span>
            )}
          </div>
          <span className="shrink-0 text-xs text-muted-foreground">{date}</span>
        </div>
      </div>
    </Link>
  );
}
