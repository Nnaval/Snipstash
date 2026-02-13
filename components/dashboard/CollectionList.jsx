import Link from "next/link";
import { FolderPlus } from "lucide-react";
import CollectionCard from "./CollectionCard";

export default function CollectionList({ collections }) {
  if (collections.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/50 py-16">
        <FolderPlus className="mb-4 h-12 w-12 text-muted-foreground/50" />
        <h2 className="mb-2 text-lg font-semibold text-foreground">
          No collections yet
        </h2>
        <p className="mb-6 text-sm text-muted-foreground">
          Organize your snippets into collections.
        </p>
        <Link
          href="/dashboard/collections/new"
          className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-all duration-200 hover:bg-accent-hover"
        >
          <FolderPlus className="h-4 w-4" />
          New Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {collections.map((collection) => (
        <CollectionCard key={collection.id} collection={collection} />
      ))}
    </div>
  );
}
