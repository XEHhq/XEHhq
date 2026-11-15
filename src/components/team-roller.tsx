"use client";

import { useEffect, useState } from "react";
import { team } from "@/config/site";

/** How long one member stays on screen before the tile rolls on. */
const ROLL_MS = 3600;

/**
 * A single portrait tile in the hero that rolls through the team, one
 * member at a time. The three portraits are stacked in a masked frame and
 * the column translates to the active one; the label and link follow the
 * member on screen.
 */
export function TeamRoller() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % team.length);
    }, ROLL_MS);
    return () => window.clearInterval(id);
  }, []);

  const member = team[index];

  return (
    <a
      href={member.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${member.name}'s profile`}
      aria-live="off"
      className="fade-in group inline-flex w-[1.6em] shrink-0 flex-col sm:w-[2em]"
      style={{ ["--reveal-delay" as string]: "1220ms" }}
    >
      <span className="r-card relative block aspect-[4/5] overflow-hidden border border-line bg-surface transition-colors group-hover:border-line-strong">
        <span
          className="block h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateY(-${index * 100}%)` }}
        >
          {team.map((m, i) => (
            <img
              key={m.name}
              src={m.image}
              alt={i === index ? `${m.name}, ${m.role}` : ""}
              aria-hidden={i !== index}
              width={m.width}
              height={m.height}
              loading="lazy"
              className="block h-full w-full object-cover object-top grayscale transition-[filter] duration-300 group-hover:grayscale-0"
            />
          ))}
        </span>
      </span>
      <span
        className="font-primary mt-1.5 block text-center text-[0.65rem] uppercase tracking-[0.15em] text-muted"
        aria-live="polite"
      >
        <div className="leading-tight">
          <div>{member.name}, {member.role}</div>
          <div>{member.label}</div>
        </div>
      </span>
    </a>
  );
}
