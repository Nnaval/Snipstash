"use client";

import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import { CodePreview } from "./CodePreview";

export function HeroSection({ isLoggedIn }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Small delay to ensure CSS transitions trigger after mount
    const t = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28">
      {/* Animated background blobs — drifting glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-glow-drift absolute -left-32 top-0 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[100px]" />
        <div className="animate-glow-drift absolute -right-32 top-40 h-[400px] w-[400px] rounded-full bg-purple-500/15 blur-[100px]" style={{ animationDelay: "3s" }} />
        <div className="animate-glow-drift absolute bottom-0 left-1/2 h-[300px] w-[600px] rounded-full bg-accent/10 blur-[100px]" style={{ animationDelay: "5s" }} />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Text */}
        <div className="text-center lg:text-left">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent ring-1 ring-accent/25"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0ms",
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Free for developers
          </div>

          <h1
            className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 120ms, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 120ms",
            }}
          >
            Your code snippets,{" "}
            <span className="gradient-text">organized</span>
          </h1>

          <p
            className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 240ms, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 240ms",
            }}
          >
            Save, tag, and find your code snippets in seconds, then share them
            with anyone via a link. SnipStash helps developers keep their
            most-used code at their fingertips.
          </p>

          <div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 360ms, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 360ms",
            }}
          >
            <a
              href={isLoggedIn ? "/dashboard" : "/register"}
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/25 transition-all duration-300 hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5"
            >
              {isLoggedIn ? "Go to Dashboard" : "Get Started Free"}
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold text-foreground ring-1 ring-border transition-all duration-300 hover:bg-muted hover:ring-muted-foreground/25"
            >
              See Features
            </a>
          </div>
        </div>

        {/* Code preview */}
        <div
          className="mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0) scale(1)" : "translateX(40px) scale(0.96)",
            transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 300ms, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 300ms",
          }}
        >
          <CodePreview />
        </div>
      </div>
    </section>
  );
}
