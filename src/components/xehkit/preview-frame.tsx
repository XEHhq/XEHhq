"use client";

import type { MouseEvent, ReactNode } from "react";

/**
 * Keeps a component preview self contained. Links inside a preview are
 * part of the component's rendered output, not the page's navigation, so
 * clicks on them never leave the preview. Buttons and other controls
 * keep working and bubble up to the card like any other click.
 */
export function PreviewFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target instanceof Element ? event.target : null;
    const anchor = target?.closest("a");
    if (anchor) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  return (
    <div
      className={className}
      data-xehkit-preview
      onClickCapture={onClickCapture}
    >
      {children}
    </div>
  );
}
