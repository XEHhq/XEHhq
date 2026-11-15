"use client";

import { useEffect, useRef, useState } from "react";

export type PromptOption = { label: string; text: string };

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Clipboard API can be unavailable outside secure contexts. Fall back
    // to a hidden textarea and execCommand.
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch {
      return false;
    }
  }
}

/**
 * Copy button with a dropdown for handing one of the ready-made
 * implementation prompts to an AI agent. The prompts are prepared on the
 * server from the pinned XEHkit clone and passed in as props.
 */
export function CopyPrompt({
  componentName,
  prompts,
}: {
  componentName: string;
  prompts: PromptOption[];
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // Close the menu on outside click and on Escape.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Show the copied state briefly, then clear it.
  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(null), 2400);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copy = async (option: PromptOption) => {
    const ok = await copyText(option.text);
    setCopied(ok ? option.label : "Copy failed");
    setOpen(false);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="r-button inline-flex h-9 cursor-pointer items-center gap-2 border border-line bg-invert px-3 text-xs text-on-invert transition-colors hover:bg-raise hover:text-ink"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-3.5"
          aria-hidden
        >
          <rect x="9" y="9" width="12" height="12" rx="2" />
          <path d="M5 15V5a2 2 0 0 1 2-2h10" />
        </svg>
        <span className="font-primary">
          {copied ? `Copied: ${copied}` : `Copy prompt for ${componentName}`}
        </span>
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>
      {open ? (
        <div
          role="menu"
          className="r-card absolute left-0 top-11 z-50 w-64 border border-line bg-surface p-1 shadow-sm"
        >
          <p className="px-3 pb-1 pt-2 font-primary text-[0.6rem] uppercase tracking-[0.2em] text-faint">
            Paste into your AI agent
          </p>
          {prompts.map((option) => (
            <button
              key={option.label}
              role="menuitem"
              type="button"
              onClick={() => copy(option)}
              className="r-pill block w-full cursor-pointer px-3 py-2 text-left text-xs text-soft transition-colors hover:bg-chip hover:text-ink"
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
