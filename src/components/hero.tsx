import Link from "next/link";
import { devdots, hero } from "@/config/site";
import { HeroModel } from "@/components/hero-model";

/** Row of the display headline. Right-aligned rows stay left-aligned below
 * the 1040px band, where a fully right-justified row strands the last
 * words against the edge. */
function HeadlineRow({
  children,
  align = "start",
  delay,
}: {
  children: React.ReactNode;
  align?: "start" | "end";
  delay: number;
}) {
  return (
    <span
      className={`line-rise flex flex-wrap items-center gap-x-[0.35em] gap-y-3 ${
        align === "end" ? "justify-start min-[1040px]:justify-end" : ""
      }`}
      style={{ ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </span>
  );
}

export function Hero() {
  const highlight = hero.highlight;
  const at = highlight ? hero.sub.indexOf(highlight) : -1;
  const before = at > 0 ? hero.sub.slice(0, at) : at === 0 ? "" : hero.sub;
  const after = at > 0 ? hero.sub.slice(at + (highlight?.length ?? 0)) : "";

  return (
    <section className="relative flex min-h-[calc(100svh-6rem)] flex-col justify-center overflow-hidden">
      <HeroModel />
      <div className="container-site relative z-10 py-24">
        <Link
          href="/#devdots"
          className="r-pill fade-in group inline-flex items-center gap-2 border border-line py-1.5 pl-2 pr-4 text-xs text-soft transition-colors hover:border-line-strong"
          style={{ ["--reveal-delay" as string]: "900ms" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-invert" />
          <span className="font-primary">{devdots.name}, our Linux UI, is under development</span>
          <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span>
        </Link>

        <h1 className="display-1 font-primary mt-10 text-ink [overflow-wrap:anywhere]">
          <HeadlineRow delay={1000}>
            <span>Engineering tools</span>
          </HeadlineRow>
          <HeadlineRow delay={1120}>
            <span>for a better</span>
          </HeadlineRow>
          <HeadlineRow delay={1240} align="end">
            <span>computing experience.</span>
          </HeadlineRow>
        </h1>

        <div
          className="fade-in mt-10 max-w-xl text-left"
          style={{ ["--reveal-delay" as string]: "1600ms" }}
        >
          <p className="leading-relaxed text-muted">
            {before}
            {at >= 0 && highlight ? (
              <span className="r-small bg-invert px-1.5 py-0.5 text-on-invert">
                {highlight}
              </span>
            ) : null}
            {after}
          </p>
          <Link
            href={hero.primaryCta.href}
            className="r-button group mt-8 inline-flex items-center gap-2 bg-invert px-6 py-3 text-sm text-on-invert transition-colors hover:bg-invert-hover"
          >
            <span className="font-primary">{hero.primaryCta.label}</span>
            <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}