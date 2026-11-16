"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ComponentCard } from "./component-card";

export type LibraryItem = {
  href: string;
  index: string;
  name: string;
  blurb: string;
  tags: string[];
  span: string;
  preview: ReactNode;
};

/**
 * The storefront for XEHkit. Search filters by name, blurb, and tags;
 * the tag chips narrow the grid further, together with the search text.
 * Press / to jump to the search box, Escape to clear it. The toolbar
 * tucks itself away while scrolling down and slides back in on the next
 * upward scroll, and it stays put while the search box has focus.
 */
export function LibraryBrowser({ items }: { items: LibraryItem[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [barVisible, setBarVisible] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  const tagCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      for (const tag of item.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeTag && !item.tags.includes(activeTag)) return false;
      if (!q) return true;
      const haystack = [item.name, item.blurb, ...item.tags]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [items, query, activeTag]);

  // Press / to focus the search box from anywhere on the page.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/") return;
      const target = event.target instanceof Element ? event.target : null;
      if (
        target?.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // The toolbar hides while the page scrolls down and returns on the next
  // upward scroll, so the search bar is one flick away without shadowing
  // the component grid. It stays visible while it holds keyboard focus,
  // and it never hides while the page is near the top.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bar = barRef.current;
        if (
          bar &&
          document.activeElement &&
          bar.contains(document.activeElement)
        ) {
          lastScrollY.current = window.scrollY;
          return;
        }
        const y = window.scrollY;
        const delta = y - lastScrollY.current;
        lastScrollY.current = y;
        if (y < 120) {
          setBarVisible(true);
          return;
        }
        if (Math.abs(delta) < 4) return;
        setBarVisible(delta < 0);
      });
    };
    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isFiltering = query.trim() !== "" || activeTag !== null;
  const clearFilters = () => {
    setQuery("");
    setActiveTag(null);
    inputRef.current?.focus();
  };
  const toggleTag = (tag: string) => {
    setActiveTag((current) => (current === tag ? null : tag));
  };

  return (
    <div>
      {/* Store toolbar: slides away on down scroll, returns on up scroll. */}
      <div
        ref={barRef}
        inert={!barVisible}
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out motion-reduce:transition-none ${
          barVisible ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="-mx-1 px-1 pb-2">
          <div className="r-card border border-line bg-surface/95 shadow-sm backdrop-blur">
          <div className="flex items-center gap-3 px-4 pt-3">
            <label
              htmlFor="xehkit-search"
              className="font-primary text-xs uppercase tracking-[0.25em] text-faint"
            >
              Search
            </label>
            <p
              role="status"
              aria-live="polite"
              className="ml-auto font-primary text-xs text-faint"
            >
              {filtered.length} of {items.length}
            </p>
          </div>

          <div className="relative px-4 pt-2">
            <svg
              viewBox="0 0 16 16"
              aria-hidden
              className="pointer-events-none absolute left-7 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-faint"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <circle cx="7" cy="7" r="5" />
              <path d="m11 11 3.5 3.5" />
            </svg>
            <input
              ref={inputRef}
              id="xehkit-search"
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape" && query !== "") {
                  event.preventDefault();
                  setQuery("");
                }
              }}
              placeholder="Search components, tags, use cases…"
              autoComplete="off"
              spellCheck={false}
              aria-label="Search components"
              className="r-card h-11 w-full border border-line bg-chip pl-9 pr-12 text-sm text-ink outline-none transition-colors placeholder:text-faint focus:border-line-strong"
            />
            {query === "" && (
              <kbd
                aria-hidden
                className="r-small pointer-events-none absolute right-7 top-1/2 mt-1 -translate-y-1/2 border border-line bg-surface px-1.5 py-0.5 font-primary text-[0.65rem] text-faint"
              >
                /
              </kbd>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 px-4 pb-3 pt-2">
            <button
              type="button"
              onClick={() => setActiveTag(null)}
              aria-pressed={activeTag === null}
              className={`r-pill px-2.5 py-1 font-primary text-[0.65rem] uppercase tracking-[0.15em] transition-colors ${
                activeTag === null
                  ? "bg-invert text-on-invert"
                  : "border border-line bg-chip text-muted hover:text-ink"
              }`}
            >
              All ({items.length})
            </button>
            {tagCounts.map(([tag, count]) => (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                aria-pressed={activeTag === tag}
                className={`r-pill px-2.5 py-1 font-primary text-[0.65rem] uppercase tracking-[0.15em] transition-colors ${
                  activeTag === tag
                    ? "bg-invert text-on-invert"
                    : "border border-line bg-chip text-muted hover:text-ink"
                }`}
              >
                {tag} ({count})
              </button>
            ))}
            {isFiltering && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-auto font-primary text-[0.65rem] uppercase tracking-[0.15em] text-soft underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
        </div>
      </div>

      {/* Filtered grid. Cards stay whole-card clickable. */}
      {filtered.length > 0 ? (
        <div className="mt-2 grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((component) => (
            <ComponentCard
              key={component.href}
              href={component.href}
              index={component.index}
              name={component.name}
              blurb={component.blurb}
              preview={component.preview}
              tags={component.tags}
              onTagSelect={toggleTag}
              className={component.span}
            />
          ))}
        </div>
      ) : (
        <div className="r-card mt-2 border border-dashed border-line-strong p-12 text-center">
          <p className="display-3 font-primary text-ink">
            No components match
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Nothing in the kit fits
            {query.trim() ? (
              <>
                {" "}
                &quot;{query.trim()}&quot;
              </>
            ) : null}
            {activeTag ? (
              <>
                {" "}
                tagged &quot;{activeTag}&quot;
              </>
            ) : null}
            . Clear the filters and browse the whole kit again.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="r-pill mt-6 inline-flex items-center border border-line bg-surface px-4 py-2 font-primary text-xs text-ink transition-colors hover:border-line-strong"
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}
