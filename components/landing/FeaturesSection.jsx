"use client";

import { useRef, useState, useEffect } from "react";
import { Code2, FolderOpen, Share2 } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const features = [
  {
    icon: Code2,
    title: "Write & Highlight",
    description:
      "A distraction-free editor with beautiful syntax highlighting for 19+ languages. Fast, minimal, and built for how developers actually work.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: FolderOpen,
    title: "Organize Everything",
    description:
      "Group snippets into collections and tag them with custom labels. Whether you have 10 snippets or 1,000 — find what you need instantly.",
    gradient: "from-accent to-purple-500",
  },
  {
    icon: Share2,
    title: "Search & Share",
    description:
      "Full-text search across all your snippets in milliseconds. Make any snippet public and share it with your team via a single link.",
    gradient: "from-pink-500 to-rose-500",
  },
];

function FeatureCard({ feature }) {
  const cardRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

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

  function handleMouseMove(e) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    setTilt({ x, y });
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-2xl bg-card p-6 ring-1 ring-border/50 transition-shadow duration-300 hover:ring-accent/30 hover:shadow-xl hover:shadow-accent/5"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? `perspective(800px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg) translateY(0)`
          : "perspective(800px) translateY(50px)",
        transition: "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        willChange: "transform",
      }}
    >
      {/* Hover glow */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-purple-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className={`relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg shadow-black/25 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-110`}>
        <feature.icon className="h-5 w-5 text-white" />
      </div>
      <h3 className="relative mt-4 text-lg font-semibold text-card-foreground">
        {feature.title}
      </h3>
      <p className="relative mt-2 text-sm leading-6 text-muted-foreground">
        {feature.description}
      </p>
    </div>
  );
}

export function FeaturesSection() {
  const [ref, inView] = useInView();

  return (
    <section id="features" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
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
            Everything you need to{" "}
            <span className="gradient-text">manage your code</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Powerful features designed for developers who value their time.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
