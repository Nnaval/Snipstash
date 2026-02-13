"use client";

import { useRef, useState, useEffect } from "react";
import { Save, FolderOpen, Search, Plus, Tag, ChevronDown } from "lucide-react";
import { useInView } from "@/hooks/useInView";

function SaveMockup({ animate }) {
  return (
    <div className="overflow-hidden rounded-xl bg-card ring-1 ring-border/50 shadow-lg shadow-black/10">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-border/50 px-4 py-2.5">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="ml-2 text-[10px] text-muted-foreground">New Snippet</span>
      </div>

      <div className="p-3 space-y-2.5">
        {/* Title field */}
        <div
          className="rounded-lg bg-muted px-3 py-2 ring-1 ring-border/30"
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(0)" : "translateY(8px)",
            transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1) 200ms",
          }}
        >
          <span className="text-[11px] text-foreground">React useDebounce Hook</span>
        </div>

        {/* Language row */}
        <div
          className="flex gap-2"
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(0)" : "translateY(8px)",
            transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1) 300ms",
          }}
        >
          <div className="flex flex-1 items-center justify-between rounded-lg bg-muted px-3 py-2 ring-1 ring-border/30">
            <span className="text-[11px] text-accent">JavaScript</span>
            <ChevronDown className="h-3 w-3 text-muted-foreground" />
          </div>
          <div className="flex items-center rounded-lg bg-emerald-500/10 px-3 py-2 ring-1 ring-emerald-500/30">
            <span className="text-[11px] text-emerald-400">Public</span>
          </div>
        </div>

        {/* Code block */}
        <div
          className="rounded-lg bg-[#0d1117] p-3"
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(0)" : "translateY(8px)",
            transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1) 400ms",
          }}
        >
          <pre className="text-[10px] leading-relaxed font-mono">
            <span className="text-purple-400">const</span>{" "}
            <span className="text-blue-300">useDebounce</span>{" "}
            <span className="text-foreground/80">=</span>{" "}
            <span className="text-purple-400">(</span>
            <span className="text-orange-300">val</span>
            <span className="text-purple-400">)</span>{" "}
            <span className="text-purple-400">{"=> {"}</span>
            {"\n"}
            {"  "}
            <span className="text-purple-400">const</span>{" "}
            <span className="text-foreground/60">[</span>
            <span className="text-blue-300">debounced</span>
            <span className="text-foreground/60">]</span>{" "}
            <span className="text-foreground/80">=</span>{" "}
            <span className="text-yellow-300">useState</span>
            <span className="text-foreground/60">(</span>
            <span className="text-orange-300">val</span>
            <span className="text-foreground/60">)</span>
            {"\n"}
            {"  "}
            <span className="text-purple-400">return</span>{" "}
            <span className="text-blue-300">debounced</span>
            {"\n"}
            <span className="text-purple-400">{"}"}</span>
          </pre>
        </div>

        {/* Save button */}
        <div
          className="flex justify-end"
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(0) scale(1)" : "translateY(8px) scale(0.95)",
            transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1) 550ms",
          }}
        >
          <div className="flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5">
            <Save className="h-3 w-3 text-accent-foreground" />
            <span className="text-[10px] font-semibold text-accent-foreground">Save</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrganizeMockup({ animate }) {
  const collections = [
    { name: "React Hooks", count: 12, color: "bg-blue-500" },
    { name: "API Utilities", count: 8, color: "bg-emerald-500" },
    { name: "CSS Tricks", count: 5, color: "bg-purple-500" },
  ];

  const tags = ["react", "hooks", "debounce", "state"];

  return (
    <div className="overflow-hidden rounded-xl bg-card ring-1 ring-border/50 shadow-lg shadow-black/10">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-border/50 px-4 py-2.5">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="ml-2 text-[10px] text-muted-foreground">Collections</span>
      </div>

      <div className="p-3 space-y-2.5">
        {/* Collection list */}
        {collections.map((col, i) => (
          <div
            key={col.name}
            className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2.5 ring-1 ring-border/30"
            style={{
              opacity: animate ? 1 : 0,
              transform: animate ? "translateX(0)" : "translateX(-16px)",
              transition: `all 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${200 + i * 80}ms`,
            }}
          >
            <div className={`h-2.5 w-2.5 rounded-full ${col.color} transition-transform duration-500 ${animate ? "scale-100" : "scale-0"}`} style={{ transitionDelay: `${300 + i * 80}ms` }} />
            <div className="flex-1">
              <span className="text-[11px] font-medium text-foreground">{col.name}</span>
            </div>
            <span className="rounded-md bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent">
              {col.count}
            </span>
          </div>
        ))}

        {/* Tags section */}
        <div
          className="pt-1"
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(0)" : "translateY(10px)",
            transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1) 500ms",
          }}
        >
          <div className="mb-2 flex items-center gap-1.5">
            <Tag className="h-3 w-3 text-muted-foreground" />
            <span className="text-[10px] font-medium text-muted-foreground">Tags</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {tags.map((t, i) => (
              <span
                key={t}
                className="rounded-md bg-accent/10 px-2 py-0.5 text-[10px] text-accent"
                style={{
                  opacity: animate ? 1 : 0,
                  transform: animate ? "scale(1)" : "scale(0.8)",
                  transition: `all 0.3s cubic-bezier(0.16, 1, 0.3, 1) ${560 + i * 60}ms`,
                }}
              >
                {t}
              </span>
            ))}
            <span
              className="flex items-center rounded-md bg-muted px-1.5 py-0.5 ring-1 ring-border/30"
              style={{
                opacity: animate ? 1 : 0,
                transform: animate ? "scale(1)" : "scale(0.8)",
                transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1) 800ms",
              }}
            >
              <Plus className="h-3 w-3 text-muted-foreground" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FindMockup({ animate }) {
  const results = [
    { title: "useDebounce Hook", lang: "JavaScript" },
    { title: "Debounced Input", lang: "TypeScript" },
    { title: "Search Component", lang: "JSX" },
  ];

  return (
    <div className="overflow-hidden rounded-xl bg-card ring-1 ring-border/50 shadow-lg shadow-black/10">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-border/50 px-4 py-2.5">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
        </div>
        <span className="ml-2 text-[10px] text-muted-foreground">Search</span>
      </div>

      <div className="p-3 space-y-2.5">
        {/* Search bar */}
        <div
          className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 ring-2 ring-accent"
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "scaleX(1)" : "scaleX(0.9)",
            transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1) 200ms",
            transformOrigin: "left",
          }}
        >
          <Search className="h-3.5 w-3.5 text-accent" />
          <span className="text-[11px] text-foreground">debounce</span>
          <div className="ml-auto h-4 w-px animate-typewriter-cursor bg-accent" />
        </div>

        {/* Results */}
        <div className="space-y-1.5">
          {results.map((r, i) => (
            <div
              key={r.title}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 ${
                i === 0
                  ? "bg-accent/10 ring-1 ring-accent/30"
                  : "bg-muted ring-1 ring-border/30"
              }`}
              style={{
                opacity: animate ? 1 : 0,
                transform: animate ? "translateY(0)" : "translateY(12px)",
                transition: `all 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${350 + i * 100}ms`,
              }}
            >
              <div>
                <span className={`text-[11px] font-medium ${i === 0 ? "text-accent" : "text-foreground"}`}>
                  {r.title}
                </span>
              </div>
              <span className="rounded-md bg-accent/10 px-2 py-0.5 text-[9px] font-medium text-accent">
                {r.lang}
              </span>
            </div>
          ))}
        </div>

        {/* Result count */}
        <p
          className="text-center text-[10px] text-muted-foreground"
          style={{
            opacity: animate ? 1 : 0,
            transition: "opacity 0.4s ease 700ms",
          }}
        >
          3 snippets found
        </p>
      </div>
    </div>
  );
}

const steps = [
  {
    icon: Save,
    step: "01",
    title: "Save",
    description:
      "Paste your code snippet, pick a language, and save it to your library in seconds.",
    mockup: SaveMockup,
  },
  {
    icon: FolderOpen,
    step: "02",
    title: "Organize",
    description:
      "Add tags, group snippets into collections, and keep everything structured.",
    mockup: OrganizeMockup,
  },
  {
    icon: Search,
    step: "03",
    title: "Find",
    description:
      "Search by title, tag, or language and get the snippet you need instantly.",
    mockup: FindMockup,
  },
];

function StepCard({ item }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="group relative"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(50px)",
        transition: "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Mockup illustration */}
      <div className="mb-6 transition-transform duration-500 group-hover:-translate-y-1">
        <item.mockup animate={visible} />
      </div>

      {/* Step label + text */}
      <div className="text-center">
        <div
          className="font-mono text-xs font-bold tracking-widest text-accent/60"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.4s ease 400ms",
          }}
        >
          STEP {item.step}
        </div>
        <h3 className="mt-2 text-xl font-semibold text-foreground">
          {item.title}
        </h3>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export function HowItWorksSection() {
  const [ref, inView] = useInView();

  return (
    <section
      id="how-it-works"
      className="relative px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      {/* Subtle background gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.03] to-transparent" />
      </div>

      <div ref={ref} className="mx-auto max-w-7xl">
        <div
          className="text-center"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            How it works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get started in three simple steps.
          </p>
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-3">
          {steps.map((item) => (
            <StepCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
