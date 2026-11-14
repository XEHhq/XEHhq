import Link from "next/link";
import { hero, devdots } from "@/config/site";

export function Hero() {
  return (
    <section className="flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center text-center">
      <div className="container-site py-24">
        <Link
          href="/#devdots"
          className="pill fade-in inline-flex items-center gap-2 border border-neutral-200 py-1.5 pl-2 pr-4 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400"
          style={{ ["--reveal-delay" as string]: "900ms" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-950" />
          {devdots.name}, our Linux UI, is under development
          <span aria-hidden>-&gt;</span>
        </Link>

        <h1 className="display-1 font-display mx-auto mt-10 max-w-5xl text-balance font-semibold text-neutral-950">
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
          className="fade-in mx-auto mt-8 max-w-md text-base leading-relaxed text-neutral-500"
          style={{ ["--reveal-delay" as string]: "1400ms" }}
        >
          {hero.sub}
        </p>

        <Link
          href={hero.primaryCta.href}
          className="pill fade-in mx-auto mt-10 inline-flex items-center gap-2 bg-neutral-950 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
          style={{ ["--reveal-delay" as string]: "1550ms" }}
        >
          {hero.primaryCta.label}
          <span aria-hidden>-&gt;</span>
        </Link>
      </div>
    </section>
  );
}
