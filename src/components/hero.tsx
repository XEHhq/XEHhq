import Link from "next/link";
import { hero, devdots } from "@/config/site";

export function Hero() {
  return (
    <section className="flex min-h-[calc(100svh-6rem)] flex-col justify-center">
      <div className="container-site py-24">
        <Link
          href="/#devdots"
          className="r-pill fade-in inline-flex items-center gap-2 border border-neutral-200 py-1.5 pl-2 pr-4 text-xs text-neutral-700 transition-colors hover:border-neutral-400"
          style={{ ["--reveal-delay" as string]: "900ms" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-neutral-950" />
          <span className="font-primary">{devdots.name}, our Linux UI, is under development</span>
          <span aria-hidden>-&gt;</span>
        </Link>

        <h1 className="display-1 font-primary mt-8 max-w-3xl text-neutral-950">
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
          className="fade-in mt-8 max-w-md leading-relaxed text-neutral-500"
          style={{ ["--reveal-delay" as string]: "1400ms" }}
        >
          {hero.sub}
        </p>

        <Link
          href={hero.primaryCta.href}
          className="r-button fade-in mt-10 inline-flex items-center gap-2 bg-neutral-950 px-6 py-3 text-sm text-white transition-colors hover:bg-neutral-700"
          style={{ ["--reveal-delay" as string]: "1550ms" }}
        >
          <span className="font-primary">{hero.primaryCta.label}</span>
          <span aria-hidden>-&gt;</span>
        </Link>
      </div>
    </section>
  );
}
