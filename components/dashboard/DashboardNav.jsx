"use client";

import { useState, useEffect, useCallback } from "react";
import { Code2, Compass, FolderOpen, LogOut, Menu, Plus, Settings, X } from "lucide-react";
import Link from "next/link";

export default function DashboardNav({ session, signOutAction }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showItems, setShowItems] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      const t = setTimeout(() => setShowItems(true), 100);
      return () => clearTimeout(t);
    } else {
      setShowItems(false);
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const close = useCallback(() => setMobileOpen(false), []);

  const navLinks = [
    { href: "/explore", label: "Explore", icon: Compass },
    { href: "/dashboard/collections", label: "Collections", icon: FolderOpen },
    { href: "/dashboard/settings", label: "Settings", icon: Settings },
  ];

  return (
    <>
      <nav className="bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
              <Code2 className="h-5 w-5 text-accent" />
            </div>
            <span className="text-xl font-bold text-foreground">SnipStash</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-3 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            ))}
            <Link
              href="/dashboard/new"
              className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-all duration-200 hover:bg-accent-hover"
            >
              <Plus className="h-4 w-4" />
              New Snippet
            </Link>

            <form action={signOutAction}>
              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </form>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile slide-in panel */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${
          mobileOpen ? "visible" : "invisible delay-300"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={close}
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ease-out ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Panel */}
        <div
          className={`absolute right-0 top-0 h-full w-72 bg-card ring-1 ring-border/50 shadow-2xl shadow-black/30 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Panel header */}
          <div className="flex h-16 items-center justify-between px-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/10">
                <Code2 className="h-4 w-4 text-accent" />
              </div>
              <span className="text-sm font-bold text-foreground">SnipStash</span>
            </div>
            <button
              onClick={close}
              className="rounded-lg p-2 text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground hover:rotate-90"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Divider */}
          <div
            className="h-px bg-border mx-4 transition-transform duration-300 ease-out origin-left"
            style={{
              transform: showItems ? "scaleX(1)" : "scaleX(0)",
              transitionDelay: "50ms",
            }}
          />

          {/* Panel links */}
          <div className="px-3 py-4 space-y-1">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-accent/10 hover:text-foreground hover:pl-5"
                style={{
                  opacity: showItems ? 1 : 0,
                  transform: showItems ? "translateX(0)" : "translateX(20px)",
                  transition: `opacity 0.3s ease-out ${80 + i * 60}ms, transform 0.3s ease-out ${80 + i * 60}ms, padding 0.2s ease`,
                }}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            ))}
          </div>

          {/* Divider */}
          <div
            className="h-px bg-border mx-4 transition-transform duration-300 ease-out origin-left"
            style={{
              transform: showItems ? "scaleX(1)" : "scaleX(0)",
              transitionDelay: "200ms",
            }}
          />

          {/* Panel actions */}
          <div
            className="space-y-2 px-3 py-4"
            style={{
              opacity: showItems ? 1 : 0,
              transform: showItems ? "translateX(0)" : "translateX(20px)",
              transition: "opacity 0.35s ease-out 260ms, transform 0.35s ease-out 260ms",
            }}
          >
            <Link
              href="/dashboard/new"
              onClick={close}
              className="flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/25 transition-all duration-200 hover:bg-accent-hover"
            >
              <Plus className="h-4 w-4" />
              New Snippet
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
