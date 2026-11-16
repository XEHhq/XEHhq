"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/**
 * Renders a component at a fixed virtual width, like a 1200px browser
 * window, and scales it to the actual width of its container. The whole
 * component stays visible at any card width and nothing needs to
 * scroll. The container height is the scaled natural height of the
 * component, so cards size themselves to their content.
 */
export const VIRTUAL_WIDTH = 1200;

export function ScaledPreview({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  const [height, setHeight] = useState<number>(0);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const measure = () => {
      const width = outer.clientWidth;
      if (width === 0) return;
      const nextScale = width / VIRTUAL_WIDTH;
      const natural = inner.scrollHeight;
      setScale(nextScale);
      setHeight(natural * nextScale);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  const ready = scale !== null;

  return (
    <div
      ref={outerRef}
      className={`relative w-full overflow-hidden ${className}`}
      style={{
        height: ready ? height : 240,
        transition: "height 0.15s ease",
      }}
    >
      <div
        ref={innerRef}
        className="origin-top-left"
        style={{
          width: VIRTUAL_WIDTH,
          transform: `scale(${scale ?? 0})`,
          visibility: ready ? "visible" : "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}
