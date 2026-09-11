"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, ChevronDown, Check } from "lucide-react";
import { LANGUAGES } from "@/lib/languages";

function CustomDropdown({ value, onChange, options, placeholder }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 rounded-xl bg-muted px-3 py-3 text-sm text-muted-foreground ring-1 ring-border/50 transition-all duration-200 hover:ring-border focus:outline-none focus:ring-2 focus:ring-accent"
      >
        <span className={selected ? "text-foreground" : ""}>{selected ? selected.label : placeholder}</span>
        <ChevronDown
          className={`h-4 w-4 flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-1.5 min-w-full overflow-hidden rounded-xl bg-card shadow-lg ring-1 ring-border/50">
          <div className="max-h-48 overflow-y-auto py-1">
            <button
              type="button"
              onClick={() => { onChange(""); setOpen(false); }}
              className="flex w-full items-center justify-between gap-2 px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted"
            >
              <span>{placeholder}</span>
              {!value && <Check className="h-3.5 w-3.5 text-accent" />}
            </button>
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => { onChange(opt.value); setOpen(false); }}
                className="flex w-full items-center justify-between gap-2 px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted"
              >
                <span>{opt.label}</span>
                {value === opt.value && <Check className="h-3.5 w-3.5 text-accent flex-shrink-0" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SearchFilterBar({ tags, collections }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const debounceRef = useRef(null);

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  const pushParams = useCallback(
    (updates) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value) {
          params.set(key, value);
        } else {
          params.delete(key);
        }
      }
      router.push(`/dashboard?${params.toString()}`);
    },
    [searchParams, router]
  );

  function handleSearch(value) {
    setQuery(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      pushParams({ q: value || null });
    }, 300);
  }

  const langOptions = LANGUAGES.map((l) => ({ value: l.value, label: l.label }));
  const tagOptions = tags.map((t) => ({ value: t.name, label: t.name }));
  const collectionOptions = collections.map((c) => ({ value: c.id, label: c.name }));
  const sortOptions = [
    { value: "newest", label: "Newest" },
    { value: "oldest", label: "Oldest" },
    { value: "title-az", label: "Title A–Z" },
    { value: "title-za", label: "Title Z–A" },
    { value: "updated", label: "Recently Updated" },
  ];

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search snippets..."
          className="w-full rounded-xl bg-muted py-3 pl-10 pr-4 text-base text-foreground placeholder:text-muted-foreground ring-1 ring-border/50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:flex">
        <CustomDropdown
          value={searchParams.get("language") || ""}
          onChange={(v) => pushParams({ language: v || null })}
          options={langOptions}
          placeholder="All Languages"
        />
        <CustomDropdown
          value={searchParams.get("tag") || ""}
          onChange={(v) => pushParams({ tag: v || null })}
          options={tagOptions}
          placeholder="All Tags"
        />
        <CustomDropdown
          value={searchParams.get("collection") || ""}
          onChange={(v) => pushParams({ collection: v || null })}
          options={collectionOptions}
          placeholder="All Collections"
        />
        <CustomDropdown
          value={searchParams.get("sort") || "newest"}
          onChange={(v) => pushParams({ sort: v === "newest" ? null : v })}
          options={sortOptions}
          placeholder="Sort"
        />
      </div>
    </div>
  );
}
