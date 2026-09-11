"use client";

import { useState, useEffect, useCallback } from "react";
import { Code2, Menu, X, Moon, Sun, Compass, LogOut, LogIn, LayoutDashboard, UserPlus } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function PublicNav({ isLoggedIn, signOutAction }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showItems, setShowItems] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const onExplorePage = pathname === "/explore";

  const close = useCallback(() => setMobileOpen(false), []);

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

  const mobileLinks = [];
  if (!onExplorePage) {
    mobileLinks.push({ href: "/explore", label: "Discover", icon: Compass });
  }
  if (isLoggedIn) {
    mobileLinks.push({ href: "/dashboard", label: "Dashboard", icon: LayoutDashboard });
  } else {
    mobileLinks.push({ href: "/login", label: "Sign In", icon: LogIn });
    mobileLinks.push({ href: "/register", label: "Get Started", icon: UserPlus });
  }

  return (
    <>
      <nav className="sticky top-0 z-50 bg-background/60 backdrop-blur-xl">
        <div className="flex h-20 items-center justify-between px-6 sm:px-10 lg:px-16">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 transition-all duration-300 group-hover:bg-accent/20 group-hover:scale-110">
              <Code2 className="h-6 w-6 text-accent" />
            </div>
            <span className="text-2xl font-bold text-foreground">SnipStash</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            {!onExplorePage && (
              <Link
                href="/explore"
                className="flex items-center gap-1.5 text-base font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                <Compass className="h-4 w-4" />
                Discover
              </Link>
            )}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={toggleTheme}
              className="relative rounded-full p-2 text-muted-foreground transition-all duration-300 hover:bg-accent/10 hover:text-accent hover:scale-110"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
            {isLoggedIn ? (
              <>
                <Link
                  href="/dashboard"
                  className="rounded-lg px-4 py-2 text-base font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
                >
                  Dashboard
                </Link>
                <form action={signOutAction}>
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-base font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-lg px-4 py-2 text-base font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="rounded-lg bg-accent px-4 py-2 text-base font-medium text-accent-foreground shadow-lg shadow-accent/25 transition-all duration-300 hover:bg-accent-hover hover:shadow-accent/40 hover:-translate-y-0.5"
                >
                  Get Started
                </Link>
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
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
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
          <div className="flex h-20 items-center justify-between px-5">
            <Link href="/" onClick={close} className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10">
                <Code2 className="h-5 w-5 text-accent" />
              </div>
              <span className="text-xl font-bold text-foreground">SnipStash</span>
            </Link>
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
            className="mx-4 h-px bg-border transition-transform duration-300 ease-out origin-left"
            style={{
              transform: showItems ? "scaleX(1)" : "scaleX(0)",
              transitionDelay: "50ms",
            }}
          />

          {/* Panel links */}
          <div className="px-3 py-4 space-y-1">
            {mobileLinks.map((link, i) => (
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
            className="mx-4 h-px bg-border transition-transform duration-300 ease-out origin-left"
            style={{
              transform: showItems ? "scaleX(1)" : "scaleX(0)",
              transitionDelay: `${300 + mobileLinks.length * 60}ms`,
            }}
          />

          {/* Theme + sign out */}
          <div
            className="px-3 py-4 space-y-1"
            style={{
              opacity: showItems ? 1 : 0,
              transform: showItems ? "translateX(0)" : "translateX(20px)",
              transition: `opacity 0.35s ease-out ${340 + mobileLinks.length * 60}ms, transform 0.35s ease-out ${340 + mobileLinks.length * 60}ms`,
            }}
          >
            {isLoggedIn && (
              <form action={signOutAction}>
                <button
                  type="submit"
                  className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
                >
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
