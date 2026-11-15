import Link from "next/link";
import { devdots, hero, team } from "@/config/site";

type Member = (typeof team)[number];

/**
 * Inline portrait tile, after the reference hero's woven-image headline.
 * Width is set in em so the tile scales with the headline font and the
 * row composition holds at every breakpoint. Grayscale by default, color
 * on hover, with the person's label beneath from sm up.
 */
function MemberTile({ member, delay }: { member: Member; delay: number }) {
  return (
    <a
      href={member.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${member.name}'s profile`}
      className="fade-in group inline-flex w-[1.6em] shrink-0 flex-col sm:w-[2em]"
      style={{ ["--reveal-delay" as string]: `${delay}ms` }}
    >
      <span className="r-card block aspect-[4/5] overflow-hidden border border-line bg-surface transition-colors group-hover:border-line-strong">
        <img
          src={member.image}
          alt={`${member.name}, ${member.role}`}
          width={member.width}
          height={member.height}
          loading="lazy"
          className="h-full w-full object-cover object-top grayscale transition-[filter] duration-300 group-hover:grayscale-0"
        />
      </span>
      <span className="font-primary mt-1.5 hidden text-center text-[0.65rem] uppercase tracking-[0.15em] text-muted sm:block">
        {member.label}
      </span>
    </a>
  );
}

/** Row of the display headline, words interleaved with portrait tiles. */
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
        align === "end" ? "justify-end" : ""
      }`}
      style={{ ["--reveal-delay" as string]: `${delay}ms` }}
    >
      {children}
    </span>
  );
}

export function Hero() {
  const [dev, biswajit, abhilasha] = team;
  const highlight = hero.highlight;
  const at = highlight ? hero.sub.indexOf(highlight) : -1;
  const before = at > 0 ? hero.sub.slice(0, at) : at === 0 ? "" : hero.sub;
  const after = at > 0 ? hero.sub.slice(at + (highlight?.length ?? 0)) : "";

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

        <h1 className="display-1 font-primary mt-10 text-ink [overflow-wrap:anywhere]">
          <HeadlineRow delay={1000}>
            <span>Engineering tools</span>
            <MemberTile member={biswajit} delay={1100} />
          </HeadlineRow>
          <HeadlineRow delay={1120}>
            <span>for a</span>
            <MemberTile member={abhilasha} delay={1220} />
            <span>better</span>
          </HeadlineRow>
          <HeadlineRow delay={1240} align="end">
            <MemberTile member={dev} delay={1340} />
            <span>computing</span>
          </HeadlineRow>
          <HeadlineRow delay={1360} align="end">
            <span>experience.</span>
          </HeadlineRow>
        </h1>

        <div
          className="fade-in mx-auto mt-10 max-w-xl text-center"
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
            className="r-button mt-8 inline-flex items-center gap-2 bg-invert px-6 py-3 text-sm text-on-invert transition-colors hover:bg-invert-hover"
          >
            <span className="font-primary">{hero.primaryCta.label}</span>
            <span aria-hidden>-&gt;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
