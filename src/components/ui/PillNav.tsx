"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/cn";

interface NavItem {
  href: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/library", label: "Library" },
  { href: "/chat", label: "Chat" },
  { href: "/about", label: "About" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

/**
 * React Bits "Pill Nav" — a floating pill-shaped navigation bar. Sticky at the
 * top, with an active-link indicator, the theme toggle, and a mobile menu.
 */
export function PillNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4">
      <nav
        aria-label="Primary"
        className={cn(
          "mx-auto flex max-w-content items-center justify-between gap-2 rounded-full",
          "border border-border bg-surface/70 px-3 py-2 backdrop-blur-xl",
          "shadow-[0_8px_30px_-12px_rgb(0_0_0/0.5)]",
        )}
      >
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full px-3 py-1.5"
          onClick={() => setOpen(false)}
        >
          <span aria-hidden className="text-accent">
            ✦
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight text-text">
            Ancestral<span className="text-accent"> Knowledge</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm transition-colors",
                    active
                      ? "bg-accent/15 text-accent"
                      : "text-muted hover:text-text",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/chat"
            className="hidden rounded-full bg-accent px-4 py-2 text-sm font-medium text-on-accent transition-transform hover:scale-[1.03] sm:inline-block"
          >
            Ask the AI
          </Link>
          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-9 w-9 place-items-center rounded-full border border-border text-text md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="mx-auto mt-2 max-w-content rounded-3xl border border-border bg-surface/95 p-2 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-2xl px-4 py-3 text-sm transition-colors",
                      active ? "bg-accent/15 text-accent" : "text-muted hover:text-text",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
