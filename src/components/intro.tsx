"use client";

import { useEffect, useState } from "react";
import { org } from "@/config/site";

const INTRO_MS = 1500;

/**
 * Black curtain with the org wordmark that lifts to reveal the site.
 * Plays once per browser session and is skipped for reduced motion.
 */
export function Intro() {
  const [state, setState] = useState<"hidden" | "shown" | "lifted">("hidden");

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const seen = sessionStorage.getItem("intro-shown");
    if (reduced || seen) return;

    setState("shown");
    sessionStorage.setItem("intro-shown", "1");
    document.documentElement.style.overflow = "hidden";

    const lift = setTimeout(() => setState("lifted"), INTRO_MS * 0.55);
    const clear = setTimeout(() => {
      document.documentElement.style.overflow = "";
      setState("hidden");
    }, INTRO_MS * 0.55 + 950);

    return () => {
      clearTimeout(lift);
      clearTimeout(clear);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (state === "hidden") return null;

  return (
    <div
      aria-hidden
      className={`intro-overlay fixed inset-0 z-50 flex items-center justify-center bg-neutral-950 ${
        state === "lifted" ? "intro-lift" : ""
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <span className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-white" />
          <span className="h-2 w-2 rounded-full bg-white/60" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </span>
        <span className="text-sm font-medium uppercase tracking-[0.35em] text-white">
          {org.name}
        </span>
      </div>
    </div>
  );
}
