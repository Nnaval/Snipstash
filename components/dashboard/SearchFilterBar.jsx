"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { LANGUAGES } from "@/lib/languages";

export default function SearchFilterBar({ tags, collections }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const debounceRef = useRef(null);

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  function pushParams(updates) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    }
    router.push(`/dashboard?${params.toString()}`);
  }

  function handleSearch(value) {
    setQuery(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      pushParams({ q: value || null });
    }, 300);
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search snippets..."
          className="w-full rounded-xl bg-muted py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex">
        <select
          value={searchParams.get("language") || ""}
          onChange={(e) => pushParams({ language: e.target.value || null })}
          className="rounded-xl bg-muted px-3 py-2.5 text-sm text-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="">All Languages</option>
          {LANGUAGES.map((lang) => (
            <option key={lang.value} value={lang.value}>
              {lang.label}
            </option>
          ))}
        </select>

        <select
          value={searchParams.get("tag") || ""}
          onChange={(e) => pushParams({ tag: e.target.value || null })}
          className="rounded-xl bg-muted px-3 py-2.5 text-sm text-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="">All Tags</option>
          {tags.map((tag) => (
            <option key={tag.id} value={tag.name}>
              {tag.name}
            </option>
          ))}
        </select>

        <select
          value={searchParams.get("collection") || ""}
          onChange={(e) => pushParams({ collection: e.target.value || null })}
          className="rounded-xl bg-muted px-3 py-2.5 text-sm text-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="">All Collections</option>
          {collections.map((col) => (
            <option key={col.id} value={col.id}>
              {col.name}
            </option>
          ))}
        </select>

        <select
          value={searchParams.get("sort") || "newest"}
          onChange={(e) =>
            pushParams({ sort: e.target.value === "newest" ? null : e.target.value })
          }
          className="rounded-xl bg-muted px-3 py-2.5 text-sm text-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="title-az">Title A-Z</option>
          <option value="title-za">Title Z-A</option>
          <option value="updated">Recently Updated</option>
        </select>
      </div>
    </div>
  );
}
