import Link from "next/link";
import { hero, devdots, team } from "@/config/site";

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

        <div className="mt-14">
          <p
            className="font-primary fade-in text-[0.65rem] uppercase tracking-[0.3em] text-faint"
            style={{ ["--reveal-delay" as string]: "1650ms" }}
          >
            The team
          </p>
          <ul className="mt-4 grid max-w-xl grid-cols-3 gap-4 sm:gap-6">
            {team.map((member) => (
              <li key={member.name}>
                <a
                  href={member.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block text-center"
                >
                  <span className="r-card block aspect-[4/5] overflow-hidden border border-line transition-colors group-hover:border-line-strong">
                    <img
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      width={member.width}
                      height={member.height}
                      loading="lazy"
                      className="h-full w-full object-cover object-top grayscale transition-[filter] duration-300 group-hover:grayscale-0"
                    />
                  </span>
                  <span className="mt-2.5 block font-primary text-xs text-ink">
                    {member.name}
                  </span>
                  <span className="mt-1 block text-[0.65rem] leading-snug text-muted">
                    {member.role}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
