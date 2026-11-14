"use client";

import { useEffect, useRef } from "react";
import { showreel, devdots } from "@/config/site";

/**
 * Showreel section. The video is served from the deployment itself, through
 * NEXT_PUBLIC_DOTS_VIDEO_URL. Until the file exists, a dashed placeholder is
 * rendered instead of a broken player.
 */
export function Showreel() {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const videoUrl = process.env.NEXT_PUBLIC_DOTS_VIDEO_URL || "";
  const poster = process.env.NEXT_PUBLIC_DOTS_VIDEO_POSTER || undefined;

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
          {videoUrl ? (
            <video
              ref={videoRef}
              className="aspect-video w-full object-cover"
              src={videoUrl}
              poster={poster}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 border-2 border-dashed border-neutral-300 bg-neutral-50 p-6 text-center">
              <p className="font-primary text-sm text-neutral-700">
                Showreel pending
              </p>
              <p className="max-w-md text-xs leading-relaxed text-neutral-500">
                Create public/dots/devdots.mp4, push, and deploy. Then set
                NEXT_PUBLIC_DOTS_VIDEO_URL and optionally
                NEXT_PUBLIC_DOTS_VIDEO_POSTER in the Vercel project. The video
                plays here as soon as the variables exist.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
