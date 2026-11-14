"use client";

import { useState } from "react";

const areas = [
  {
    title: "Linux systems",
    tag: "Linux",
    body: "Arch-focused tooling: post-install automation, dotfiles, window manager configurations, and maintenance utilities.",
  },
  {
    title: "Developer tools",
    tag: "Tooling",
    body: "CLI utilities, git and repository tooling, environment automation, and workflow helpers for everyday engineering.",
  },
  {
    title: "UI systems",
    tag: "UI",
    body: "Reusable React and Next.js components, design primitives, and accessible interface patterns for modern web work.",
  },
  {
    title: "Desktop applications",
    tag: "Apps",
    body: "Native, lightweight software that integrates with the operating system instead of layering over it.",
  },
  {
    title: "Automation and AI",
    tag: "AI",
    body: "Agentic workflows and AI-assisted utilities with user-controlled configuration and transparent behavior.",
  },
  {
    title: "Open source",
    tag: "Open",
    body: "Transparent development, clear licensing, practical documentation, and repositories people can build on.",
  },
];

const filters = ["All", ...Array.from(new Set(areas.map((a) => a.tag)))];

export function FocusAreas() {
  const [active, setActive] = useState("All");
  const shown = active === "All" ? areas : areas.filter((a) => a.tag === active);

  return (
    <section id="focus" className="scroll-mt-24 border-t border-line">
      <div className="container-site py-20">
        <p className="font-primary text-xs uppercase tracking-[0.3em] text-muted">
          What we build
        </p>
        <h2 className="display-2 font-primary mt-4 text-ink">
          One philosophy, many surfaces.
        </h2>

        <div className="mt-10 flex flex-wrap gap-2.5">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={`r-pill px-4 py-2 text-xs transition-colors ${
                active === f
                  ? "bg-invert text-on-invert"
                  : "border border-line text-soft hover:border-line-strong"
              }`}
            >
              <span className="font-primary">{f}</span>
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((area, i) => (
            <div
              key={area.title}
              className="r-card flex flex-col border border-line p-6 transition-colors hover:bg-chip"
            >
              <div className="flex items-center justify-between">
                <span className="font-primary text-xs text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="r-small bg-raise px-2.5 py-1 text-[0.65rem] text-muted">
                  <span className="font-primary">{area.tag}</span>
                </span>
              </div>
              <h3 className="display-3 font-primary mt-8 text-ink">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {area.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
