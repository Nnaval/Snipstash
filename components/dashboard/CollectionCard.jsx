import Link from "next/link";
import { FolderOpen } from "lucide-react";

export default function CollectionCard({ collection }) {
  const count = collection._count?.snippets ?? 0;

  return (
    <Link
      href={`/dashboard/collections/${collection.id}`}
      className="group flex flex-col rounded-2xl bg-card p-5 ring-1 ring-border/50 transition-all duration-200 hover:ring-accent/30 hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="mb-3 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
          <FolderOpen className="h-5 w-5 text-accent" />
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-foreground group-hover:text-accent transition-colors">
            {collection.name}
          </h3>
          <p className="text-xs text-muted-foreground">
            {count} snippet{count === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      {collection.description && (
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {collection.description}
        </p>
      )}
    </Link>
  );
}
