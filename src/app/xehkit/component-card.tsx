"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import { CornerArrow } from "@/components/xehkit/corner-arrow";
import { PreviewFrame } from "@/components/xehkit/preview-frame";
import { ScaledPreview } from "@/components/xehkit/scaled-preview";

/**
 * One card in the /xehkit component list. The whole card is a click
 * target that opens the component's detail page. Links and buttons
 * inside the preview stay with the component, and a short drag, like a
 * swipe on the people card, never counts as a click.
 */
export function ComponentCard({
  href,
  index,
  name,
  blurb,
  preview,
  tags,
  onTagSelect,
  className = "",
}: {
  href: string;
  index: string;
  name: string;
  blurb: string;
  preview: ReactNode;
  tags?: string[];
  onTagSelect?: (tag: string) => void;
  className?: string;
}) {
  const router = useRouter();
  const downAt = useRef<{ x: number; y: number } | null>(null);

  const onPointerDown = (event: MouseEvent<HTMLElement>) => {
    downAt.current = { x: event.clientX, y: event.clientY };
  };

  const onClick = (event: MouseEvent<HTMLElement>) => {
    const down = downAt.current;
    if (
      down &&
      Math.hypot(event.clientX - down.x, event.clientY - down.y) > 8
    ) {
      return;
    }
    const target = event.target instanceof Element ? event.target : null;
    if (
      target?.closest(
        "a, button, input, select, textarea, video, [role='button']"
      )
    ) {
      return;
    }
    router.push(href);
  };

  return (
    <article
      onClick={onClick}
      onPointerDown={onPointerDown}
      className={`group r-card relative flex h-full cursor-pointer flex-col overflow-hidden border border-line bg-surface transition-colors hover:border-line-strong ${className}`}
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <p className="font-primary text-xs text-faint">{index}</p>
      </div>

      <ScaledPreview className="border-b border-line">
        <PreviewFrame>{preview}</PreviewFrame>
      </ScaledPreview>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="display-3 font-primary text-ink">{name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{blurb}</p>
        {tags && tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onTagSelect?.(tag)}
                aria-label={`Filter by tag ${tag}`}
                title={`Filter by tag ${tag}`}
                className="r-small border border-line bg-chip px-2 py-0.5 font-primary text-[0.65rem] uppercase tracking-[0.15em] text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                {tag}
              </button>
            ))}
          </div>
        )}
        <div className="mt-auto pt-6">
          <Link
            href={href}
            aria-label={`Open ${name} documentation`}
            className="inline-flex items-center gap-1.5 font-primary text-xs text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
          >
            Open component
            <CornerArrow className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
