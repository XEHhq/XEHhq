"use client";

import { useState } from "react";
import Link from "next/link";
import { nav, org } from "@/config/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex items-center gap-1" aria-hidden>
            <span className="h-2 w-2 rounded-full bg-neutral-950" />
            <span className="h-2 w-2 rounded-full bg-neutral-400" />
            <span className="h-2 w-2 rounded-full bg-neutral-200" />
          </span>
          <span className="font-display text-sm font-semibold tracking-tight">
            {org.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-neutral-500 transition-colors hover:text-neutral-950"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#open-source"
            className="pill bg-neutral-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-700"
          >
            Contribute
          </Link>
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
          </ul>
        </nav>
      )}
    </header>
  );
}
