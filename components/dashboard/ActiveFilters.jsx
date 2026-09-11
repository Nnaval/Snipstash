"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { LANGUAGES } from "@/lib/languages";

export default function ActiveFilters({ collections }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const q = searchParams.get("q");
  const language = searchParams.get("language");
  const tag = searchParams.get("tag");
  const collection = searchParams.get("collection");

  const filters = [];
  if (q) filters.push({ key: "q", label: `Search: "${q}"` });
  if (language) {
    const langLabel = LANGUAGES.find((l) => l.value === language)?.label || language;
    filters.push({ key: "language", label: `Language: ${langLabel}` });
  }
  if (tag) filters.push({ key: "tag", label: `Tag: ${tag}` });
  if (collection) {
    const colName = collections.find((c) => c.id === collection)?.name || collection;
    filters.push({ key: "collection", label: `Collection: ${colName}` });
  }

  if (filters.length === 0) return null;

  function removeFilter(key) {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(key);
    router.push(`/dashboard?${params.toString()}`);
  }

  function clearAll() {
    const params = new URLSearchParams();
    const sort = searchParams.get("sort");
    if (sort) params.set("sort", sort);
    router.push(`/dashboard?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((filter) => (
        <button
          key={filter.key}
          onClick={() => removeFilter(filter.key)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent transition-colors hover:bg-accent/20"
        >
          {filter.label}
          <X className="h-3.5 w-3.5" />
        </button>
      ))}
      <button
        onClick={clearAll}
        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        Clear all
      </button>
    </div>
  );
}
