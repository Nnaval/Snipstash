"use client";

import { ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export function CTASection() {
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div
        ref={ref}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-accent/10 via-purple-500/10 to-accent/10 p-12 text-center ring-1 ring-accent/20 sm:p-16"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "scale(1) translateY(0)" : "scale(0.95) translateY(20px)",
          transition: "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Animated background glow */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="animate-glow-drift absolute left-1/2 top-1/2 h-64 w-64 rounded-full bg-accent/20 blur-[80px]" />
          <div className="animate-glow-drift absolute left-1/3 top-1/3 h-48 w-48 rounded-full bg-purple-500/15 blur-[60px]" style={{ animationDelay: "2s" }} />
        </div>

        <h2
          className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(16px)",
            transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 150ms",
          }}
        >
          Ready to organize your code?
        </h2>
        <p
          className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(16px)",
            transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 250ms",
          }}
        >
          Join developers who use SnipStash to save time and stay productive.
          Free to get started.
        </p>
        <div
          className="mt-8"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0) scale(1)" : "translateY(16px) scale(0.95)",
            transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 350ms",
          }}
        >
          <a
            href="/register"
            className="group inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/25 transition-all duration-300 hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5"
          >
            Get Started Free
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
