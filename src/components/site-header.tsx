"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, org } from "@/config/site";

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

export function SiteHeader() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const [open, setOpen] = useState(false);

  // Track the hash so anchor links can participate in the active state.
  useEffect(() => {
    setHash(window.location.hash);
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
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
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div className="r-pill flex h-14 max-w-3xl items-center gap-2 border border-neutral-200 bg-white/90 px-3 backdrop-blur shadow-sm sm:gap-4 sm:px-4">
        {/* Brand island */}
        <Link href="/" className="flex items-center gap-2 px-2">
          <span className="flex items-center gap-1" aria-hidden>
            <span className="h-2 w-2 rounded-full bg-neutral-950" />
            <span className="h-2 w-2 rounded-full bg-neutral-400" />
            <span className="h-2 w-2 rounded-full bg-neutral-200" />
          </span>
          <span className="font-primary text-sm text-neutral-950">{org.name}</span>
        </Link>

        {/* Links island, hidden below 1024px */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary"
        >
          {nav.map((item, i) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "true" : undefined}
                className={`r-pill px-3 py-1.5 text-xs transition-colors ${
                  active
                    ? "bg-neutral-950 text-white"
                    : "text-neutral-500 hover:text-neutral-950"
                }`}
              >
                <span className="font-primary tracking-widest text-[0.65rem] align-[0.08em]">
                  [{String(i + 1).padStart(2, "0")}]
                </span>{" "}
                <span className="font-primary">{item.label}</span>
              </Link>
            );
          })}
          <a
            href={org.gitlabUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="r-pill inline-flex items-center gap-1 px-3 py-1.5 text-xs text-neutral-500 transition-colors hover:text-neutral-950"
          >
            <span className="font-primary">GitLab</span>
            <CornerArrow />
          </a>
        </nav>

        {/* Tools island */}
        <div className="flex items-center gap-2">
          <a
            href={org.gitlabUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="r-pill inline-flex h-8 items-center gap-1.5 border border-neutral-200 px-3 text-xs text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-950"
            aria-label="Repository on GitLab"
          >
            <span className="font-primary">Repo</span>
            <CornerArrow />
          </a>
          <button
            type="button"
            onClick={() => setOpen(open ? false : true)}
            className="r-pill flex h-8 w-8 items-center justify-center border border-neutral-200 text-neutral-950 transition-colors hover:border-neutral-400 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-sheet"
          >
            <svg viewBox="0 0 16 16" aria-hidden className="h-4 w-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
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
      </div>

      {/* Full-width sheet below 1024px */}
      {open && (
        <div
          id="mobile-sheet"
          className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 flex flex-col bg-white px-6 pb-10 pt-6 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.map((item, i) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "true" : undefined}
                  className={`flex items-baseline gap-4 border-b border-neutral-200 py-4 font-primary text-lg ${
                    active ? "text-neutral-950" : "text-neutral-500"
                  }`}
                >
                  <span className="text-xs tracking-widest">
                    [{String(i + 1).padStart(2, "0")}]
                  </span>
                  {item.label}
                </Link>
              );
            })}
            <a
              href={org.gitlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border-b border-neutral-200 py-4 font-primary text-lg text-neutral-500"
            >
              <span className="text-xs tracking-widest">--</span>
              GitLab
              <CornerArrow className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
