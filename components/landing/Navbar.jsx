"use client";

import { useState, useEffect, useCallback } from "react";
import { Code2, Menu, X, Moon, Sun, LogOut } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar({ isLoggedIn, signOutAction }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showItems, setShowItems] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      // Small delay so panel slides in first, then items stagger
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
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Explore", href: "/explore" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="group flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 transition-all duration-300 group-hover:bg-accent/20 group-hover:scale-110">
              <Code2 className="h-5 w-5 text-accent" />
            </div>
            <span className="text-xl font-bold text-foreground">SnipStash</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={toggleTheme}
              className="relative rounded-full p-2 text-muted-foreground transition-all duration-300 hover:bg-accent/10 hover:text-accent hover:scale-110"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            {isLoggedIn ? (
              <>
                <a
                  href="/dashboard"
                  className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground shadow-lg shadow-accent/25 transition-all duration-300 hover:bg-accent-hover hover:shadow-accent/40 hover:-translate-y-0.5"
                >
                  Dashboard
                </a>
                <form action={signOutAction}>
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </form>
              </>
            ) : (
              <>
                <a
                  href="/login"
                  className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
                >
                  Sign In
                </a>
                <a
                  href="/register"
                  className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-foreground shadow-lg shadow-accent/25 transition-all duration-300 hover:bg-accent-hover hover:shadow-accent/40 hover:-translate-y-0.5"
                >
                  Get Started
                </a>
              </>
            )}
          </div>

          {/* Mobile buttons */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="rounded-full p-2 text-muted-foreground transition-all duration-300 hover:bg-accent/10 hover:text-accent"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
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
              <a
                key={link.href}
                href={link.href}
                onClick={close}
                className="block rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-accent/10 hover:text-foreground hover:pl-5"
                style={{
                  opacity: showItems ? 1 : 0,
                  transform: showItems ? "translateX(0)" : "translateX(20px)",
                  transition: `opacity 0.3s ease-out ${80 + i * 60}ms, transform 0.3s ease-out ${80 + i * 60}ms, padding 0.2s ease`,
                }}
              >
                {link.label}
              </a>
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
            {isLoggedIn ? (
              <>
                <a
                  href="/dashboard"
                  onClick={close}
                  className="block rounded-lg bg-accent px-4 py-3 text-center text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/25 transition-all duration-200 hover:bg-accent-hover"
                >
                  Dashboard
                </a>
                <form action={signOutAction}>
                  <button
                    type="submit"
                    className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </form>
              </>
            ) : (
              <>
                <a
                  href="/login"
                  onClick={close}
                  className="block rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
                >
                  Sign In
                </a>
                <a
                  href="/register"
                  onClick={close}
                  className="block rounded-lg bg-accent px-4 py-3 text-center text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/25 transition-all duration-200 hover:bg-accent-hover"
                >
                  Get Started
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
