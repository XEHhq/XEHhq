import Link from "next/link";
import { hero, devdots } from "@/config/site";

export function Hero() {
  return (
    <section className="flex min-h-[calc(100svh-6rem)] flex-col justify-center">
      <div className="container-site py-24">
        <Link
          href="/#devdots"
          className="r-pill fade-in inline-flex items-center gap-2 border border-line py-1.5 pl-2 pr-4 text-xs text-soft transition-colors hover:border-line-strong"
          style={{ ["--reveal-delay" as string]: "900ms" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-invert" />
          <span className="font-primary">{devdots.name}, our Linux UI, is under development</span>
          <span aria-hidden>-&gt;</span>
        </Link>

        <h1 className="display-1 font-primary mt-8 max-w-3xl text-ink">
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
          className="fade-in mt-8 max-w-md leading-relaxed text-muted"
          style={{ ["--reveal-delay" as string]: "1400ms" }}
        >
          {hero.sub}
        </p>

        <Link
          href={hero.primaryCta.href}
          className="r-button fade-in mt-10 inline-flex items-center gap-2 bg-invert px-6 py-3 text-sm text-on-invert transition-colors hover:bg-invert-hover"
          style={{ ["--reveal-delay" as string]: "1550ms" }}
        >
          <span className="font-primary">{hero.primaryCta.label}</span>
          <span aria-hidden>-&gt;</span>
        </Link>
      </div>
    </section>
  );
}
