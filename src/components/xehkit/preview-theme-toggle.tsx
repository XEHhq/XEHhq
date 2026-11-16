"use client";

import { useState } from "react";

/**
 * Stand-in for the site theme toggle inside the XEHkit Navbar preview.
 * It keeps the component's tools slot filled and looks like the real
 * control, but its state lives in this component only. It never touches
 * document.documentElement, localStorage, or the site theme, so clicking
 * it inside a preview changes nothing outside the preview.
 */
export function PreviewThemeToggle() {
  const [dark, setDark] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      aria-pressed={dark}
      aria-label={
        dark ? "Preview toggle (dark preview on)" : "Preview toggle (light preview on)"
      }
      title="Preview only. Does not change the site theme."
      className="r-pill flex h-9 w-9 items-center justify-center text-ink transition-colors hover:bg-raise"
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className="h-4 w-4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13.5 9.5A5.5 5.5 0 0 1 6.5 2.5a5.5 5.5 0 1 0 7 7Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className="h-4 w-4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1.5v1.5M8 13v1.5M14.5 8H13M3 8H1.5M12.4 3.6 11.3 4.7M4.7 11.3 3.6 12.4M12.4 12.4 11.3 11.3M4.7 4.7 3.6 3.6" />
    </svg>
  );
}
