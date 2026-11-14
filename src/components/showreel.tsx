"use client";

import { useEffect, useRef, useState } from "react";
import { showreel, devdots } from "@/config/site";

/**
 * Showreel section. The video ships in the repository as three renditions
 * of the 5s-15s cut of the original clip:
 *
 * - /dots/devdots-480.mp4 for small screens and data-saver connections
 * - /dots/devdots-720.mp4 for medium screens
 * - /dots/devdots.mp4 for large screens
 *
 * NEXT_PUBLIC_DOTS_VIDEO_URL overrides the source entirely, and
 * NEXT_PUBLIC_DOTS_VIDEO_POSTER overrides the poster. The poster is
 * rendered by the server; the source is picked on the client from the
 * viewport width so the player downloads only what the device needs.
 */
const renditions = {
  small: "/dots/devdots-480.mp4",
  medium: "/dots/devdots-720.mp4",
  large: "/dots/devdots.mp4",
};

function pickVideoSource(): string {
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  const effective = connection?.effectiveType;

  if (
    connection?.saveData ||
    effective === "slow-2g" ||
    effective === "2g"
  ) {
    return renditions.small;
  }

  const width = window.innerWidth;
  if (width <= 640) {
    return renditions.small;
  }
  if (width <= 1024) {
    return renditions.medium;
  }
  return renditions.large;
}

export function Showreel() {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const overrideUrl = process.env.NEXT_PUBLIC_DOTS_VIDEO_URL || "";
  const [videoUrl, setVideoUrl] = useState<string>(overrideUrl);
  const poster =
    process.env.NEXT_PUBLIC_DOTS_VIDEO_POSTER || "/dots/devdots-poster.jpg";

  // Pick the rendition once the viewport is known. Runs on the client only.
  useEffect(() => {
    if (overrideUrl) return;
    setVideoUrl(pickVideoSource());
  }, [overrideUrl]);

  useEffect(() => {
    const frame = frameRef.current;
    const video = videoRef.current;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      if (frame) {
        frame.style.transform = "scale(1)";
        frame.style.opacity = "1";
      }
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      if (!frame) return;

      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      const center = rect.top + rect.height / 2;
      const range = vh / 2 + rect.height / 2;
      const progress = Math.min(1, Math.max(0, 1 - Math.abs(center - vh / 2) / range));

      frame.style.transform = `scale(${0.55 + 0.45 * progress})`;
      frame.style.opacity = String(0.35 + 0.65 * progress);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    // Play only while the video is on screen.
    let observer: IntersectionObserver | undefined;
    if (video) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(video);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
    };
  }, [videoUrl]);

  return (
    <section
      id="devdots"
      aria-labelledby="showreel-heading"
      className="scroll-mt-24 border-t border-neutral-200"
    >
      <div className="container-site py-20">
        <p className="font-primary text-xs uppercase tracking-[0.3em] text-neutral-500">
          {devdots.name}
        </p>
        <h2
          id="showreel-heading"
          className="display-2 font-primary mt-4 text-neutral-950"
        >
          {showreel.heading}
        </h2>
        <p className="mt-4 max-w-md leading-relaxed text-neutral-500">
          {showreel.body}
        </p>

        <div
          ref={frameRef}
          className="r-frame will-change-transform mt-12 overflow-hidden border border-neutral-200"
        >
          <video
            ref={videoRef}
            className="aspect-video w-full object-cover"
            src={videoUrl || undefined}
            poster={poster}
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      </div>
    </section>
  );
}
