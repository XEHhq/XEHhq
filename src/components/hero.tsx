import Link from "next/link";
import { hero } from "@/config/site";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-center">
      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <p
          className="fade-in text-xs font-medium uppercase tracking-[0.3em] text-neutral-500"
          style={{ ["--reveal-delay" as string]: "900ms" }}
        >
          {hero.eyebrow}
        </p>

        <h1 className="mt-8 max-w-5xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
          {hero.headline.map((line, i) => (
            <span
              key={line}
              className="line-rise block"
              style={{ ["--reveal-delay" as string]: `${1000 + i * 120}ms` }}
            >
              {line}
            </span>
          ))}
        </h1>

        <p
          className="fade-in mt-8 max-w-xl text-lg leading-relaxed text-neutral-500"
          style={{ ["--reveal-delay" as string]: "1400ms" }}
        >
          {hero.sub}
        </p>

        <div
          className="fade-in mt-10 flex flex-wrap items-center gap-3"
          style={{ ["--reveal-delay" as string]: "1550ms" }}
        >
          <Link
            href={hero.primaryCta.href}
            className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
          >
            {hero.primaryCta.label}
          </Link>
          <Link
            href="/#open-source"
            className="rounded-full border border-neutral-200 px-6 py-3 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-100"
          >
            Open source
          </Link>
        </div>
      </div>
    </section>
  );
}
