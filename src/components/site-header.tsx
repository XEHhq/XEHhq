"use client";

import { useState } from "react";
import Link from "next/link";
import { nav, org } from "@/config/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex items-center gap-1" aria-hidden>
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-950" />
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-200" />
          </span>
          <span className="text-sm font-semibold tracking-tight">
            {org.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-neutral-500 transition-colors hover:text-neutral-950"
            >
              {item.label}
            </Link>
          ))}
          {org.githubUrl && (
            <a
              href={org.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-neutral-950 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
            >
              GitHub
            </a>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="rounded-lg border border-neutral-200 p-2 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className="block h-0.5 w-5 bg-neutral-950" />
          <span className="mt-1 block h-0.5 w-5 bg-neutral-950" />
        </button>
      </div>

      {open && (
        <nav className="border-t border-neutral-200 bg-white px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-neutral-600"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {org.githubUrl && (
              <li>
                <a
                  href={org.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-neutral-950"
                >
                  GitHub
                </a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
