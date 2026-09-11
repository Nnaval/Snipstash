"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, ChevronDown, Check } from "lucide-react";
import { LANGUAGES } from "@/lib/languages";

function LanguageDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const selected = LANGUAGES.find((l) => l.value === value);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    function onOutsideClick(e) {
      if (ref.current && !ref.current.contains(e.target)) close();
    }
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, [open, close]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-2 rounded-xl bg-muted px-3 py-2.5 text-sm text-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
      >
        <span className={selected ? "text-foreground" : "text-muted-foreground"}>
          {selected ? selected.label : "All Languages"}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-20 mt-1 w-full min-w-[160px] overflow-hidden rounded-xl bg-card shadow-lg ring-1 ring-border/50">
          <div className="max-h-48 overflow-y-auto">
            <button
              type="button"
              onClick={() => { onChange(""); close(); }}
              className={`flex w-full items-center justify-between px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted ${!value ? "text-accent" : "text-muted-foreground"}`}
            >
              All Languages
              {!value && <Check className="h-3.5 w-3.5" />}
            </button>
            {LANGUAGES.map((lang) => (
              <button
                key={lang.value}
                type="button"
                onClick={() => { onChange(lang.value); close(); }}
                className={`flex w-full items-center justify-between px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted ${value === lang.value ? "text-accent" : "text-muted-foreground"}`}
              >
                {lang.label}
                {value === lang.value && <Check className="h-3.5 w-3.5" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ExploreSearchBar() {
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
    router.push(`/explore?${params.toString()}`);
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
          placeholder="Search public snippets..."
          className="w-full rounded-xl bg-muted py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex">
        <LanguageDropdown
          value={searchParams.get("language") || ""}
          onChange={(val) => pushParams({ language: val || null })}
        />

        <select
          value={searchParams.get("sort") || "newest"}
          onChange={(e) =>
            pushParams({ sort: e.target.value === "newest" ? null : e.target.value })
          }
          className="rounded-xl bg-muted px-3 py-2.5 text-sm text-muted-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="title-az">Title A-Z</option>
          <option value="title-za">Title Z-A</option>
        </select>
      </div>
    </div>
  );
}
