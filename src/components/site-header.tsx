"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, org } from "@/config/site";
import { ThemeToggle } from "./theme-toggle";

function CornerArrow({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden
      className={className}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 10 10 2M4 2h6v6" />
    </svg>
  );
}

const island =
  "r-card flex h-[46px] items-center border border-line bg-surface-glass shadow-sm backdrop-blur";

// Pull the "#id" part out of a href so the active state can follow clicks.
function hashFromHref(href: string) {
  const i = href.indexOf("#");
  return i === -1 ? "" : href.slice(i);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const [open, setOpen] = useState(false);

  // Sync the hash from any in-page anchor so the active state follows every
  // navigation, including next/link client clicks that skip hashchange.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="/#"]');
      if (a) setHash(hashFromHref(a.getAttribute("href") || ""));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Keep the hash current on mount and on back/forward navigation.
  useEffect(() => {
    const syncHash = () => setHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
    };
  }, []);

  // Close the sheet on route change and lock body scroll while it is open.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const current = pathname + hash;
  const isActive = (href: string) => current === href;

  return (
    <header className="fixed inset-x-0 top-4 z-50">
      {/* Three separated floating islands: brand, links, tools. */}
      <nav
        className="container-site flex items-center justify-between gap-3"
        aria-label="Primary"
      >
        {/* Brand island */}
        <Link
          href="/"
          aria-label={`${org.name} home`}
          className={`${island} shrink-0 gap-2.5 px-4`}
        >
          <img
            src="/xeh-symbol-with-bg.svg"
            alt=""
            aria-hidden
            className="r-small h-5 w-5 border border-line"
          />
          <span className="font-primary text-sm tracking-wide text-ink">
            {org.name}
          </span>
          <span className="r-small inline-flex items-center border border-line bg-chip px-1.5 py-0.5">
            <span className="font-primary text-[0.6rem] uppercase leading-none tracking-[0.2em] text-muted">
              {org.tag}
            </span>
          </span>
        </Link>

        {/* Links island, hidden below 1024px */}
        <div
          className={`${island} hidden gap-1 px-2 lg:flex`}
          aria-label="Sections"
        >
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "location" : undefined}
                className={`r-pill px-3.5 py-1.5 text-xs transition-colors ${
                  active
                    ? "bg-invert text-on-invert"
                    : "text-muted hover:text-ink"
                }`}
              >
                <span className="font-primary">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Tools island: GitHub, GitLab links out, theme toggle, hamburger below 1024px */}
        <div className={`${island} shrink-0 gap-1 px-2`}>
          <ThemeToggle />
          {org.githubUrl && (
            <a
              href={org.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="r-pill inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-soft transition-colors hover:text-ink"
            >
              <span className="font-primary">GitHub</span>
              <CornerArrow />
            </a>
          )}
          <a
            href={org.gitlabUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="r-pill inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-soft transition-colors hover:text-ink"
          >
            <span className="font-primary">GitLab</span>
            <CornerArrow />
          </a>
          <button
            type="button"
            onClick={() => setOpen(open ? false : true)}
            className="r-pill flex h-9 w-9 items-center justify-center text-ink transition-colors hover:bg-raise lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-sheet"
          >
            <svg
              viewBox="0 0 16 16"
              aria-hidden
              className="h-4 w-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              {open ? (
                <>
                  <path d="M3 3l10 10" />
                  <path d="M13 3L3 13" />
                </>
              ) : (
                <>
                  <path d="M2 5h12" />
                  <path d="M2 8h12" />
                  <path d="M2 11h12" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Full-width sheet below 1024px */}
      {open && (
        <div
          id="mobile-sheet"
          className="fixed inset-x-0 top-[5.25rem] bottom-0 z-40 flex flex-col bg-surface px-6 pb-10 pt-6 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "location" : undefined}
                  className={`flex items-baseline gap-4 border-b border-line py-4 font-primary text-lg ${
                    active ? "text-ink" : "text-muted"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            {org.githubUrl && (
              <a
                href={org.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border-b border-line py-4 font-primary text-lg text-muted"
              >
                GitHub
                <CornerArrow className="h-4 w-4" />
              </a>
            )}
            <a
              href={org.gitlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border-b border-line py-4 font-primary text-lg text-muted"
            >
              GitLab
              <CornerArrow className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
