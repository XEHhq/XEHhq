import Link from "next/link";
import { org } from "@/config/site";

const principles = [
  {
    title: "Practicality over complexity",
    body: "Every feature has a clear purpose. Straightforward implementations that are easy to understand and maintain.",
  },
  {
    title: "Lightweight by design",
    body: "No unnecessary dependencies, background processes, or bloated interfaces. Usable across a broad range of hardware.",
  },
  {
    title: "Open by default",
    body: "Transparent development people can inspect, understand, improve, and adapt.",
  },
  {
    title: "Modularity and composability",
    body: "Independent components with clear boundaries, predictable interfaces, and room to extend.",
  },
  {
    title: "Engineering quality",
    body: "Maintainable code, consistent architecture, meaningful documentation, sensible defaults, and practical testing.",
  },
  {
    title: "User control",
    body: "Transparent settings, self-hostable options where appropriate, and no unnecessary data collection.",
  },
];

export function Philosophy() {
  return (
    <section id="philosophy" className="scroll-mt-20">
      <div className="container-site py-24">
        <h2 className="display-2 font-display max-w-3xl font-semibold">
          <span className="text-neutral-950">How we engineer.</span>{" "}
          <span className="text-neutral-400">The principles behind the work.</span>
        </h2>

        <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {principles.map((p, i) => (
            <div key={p.title} className="border-t border-neutral-200 pt-6">
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="font-display text-base font-semibold text-neutral-950">
                  {p.title}
                </h3>
                <span className="font-display text-xs text-neutral-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                {p.body}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-sm text-neutral-400">
          Software is never finished. We keep evaluating, refining, and learning
          from practical use.
        </p>
      </div>
    </section>
  );
}

const trustPoints = [
  {
    title: "Open by default",
    body: "Contributors can inspect every line and understand why it works.",
  },
  {
    title: "No hidden layers",
    body: "Tools prefer user-controlled configuration over opaque defaults.",
  },
  {
    title: "Self-hostable where it fits",
    body: "Where practical, our software runs on infrastructure you control.",
  },
  {
    title: "Minimal data collection",
    body: "We ask for nothing we do not need, and we keep what we take.",
  },
];

const contributions = [
  "Bug reports",
  "Feature proposals",
  "Code contributions",
  "Documentation",
  "Testing and compatibility",
  "Design feedback",
];

export function OpenSource() {
  return (
    <section id="open-source" className="scroll-mt-20">
      <div className="container-site pb-24">
        <div className="frame bg-neutral-950 px-8 py-16 text-center sm:px-16">
          <p className="font-display text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
            Open source
          </p>
          <h2 className="display-2 font-display mx-auto mt-6 max-w-2xl font-semibold">
            <span className="text-white">Built in the open,</span>{" "}
            <span className="text-neutral-500">better with contributors.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-neutral-400">
            Useful software grows stronger when people can examine it, report
            problems, and propose improvements. Every repository aims for clear
            documentation, understandable install steps, and transparent
            licensing.
          </p>

          <div className="mx-auto mt-12 grid max-w-3xl gap-x-12 gap-y-8 text-left sm:grid-cols-2">
            {trustPoints.map((t) => (
              <div key={t.title} className="flex items-start gap-4">
                <span
                  className="mt-1 h-2 w-2 shrink-0 rounded-full bg-white"
                  aria-hidden
                />
                <div>
                  <h3 className="font-display text-sm font-semibold text-white">
                    {t.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                    {t.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2.5">
            {contributions.map((c) => (
              <li
                key={c}
                className="pill border border-neutral-700 px-4 py-1.5 text-sm text-neutral-300"
              >
                {c}
              </li>
            ))}
          </ul>

          {org.githubUrl && (
            <a
              href={org.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill mt-10 inline-flex items-center gap-2 bg-white px-7 py-3.5 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200"
            >
              Visit us on GitHub
              <span aria-hidden>-&gt;</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  const href = org.githubUrl || "/#open-source";

  return (
    <section className="border-t border-neutral-200">
      <div className="container-site py-24 text-center">
        <p className="font-display text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
          Get involved
        </p>
        <h2 className="display-1 font-display mx-auto mt-8 max-w-4xl text-balance font-semibold text-neutral-950">
          Engineering beyond the ordinary.
        </h2>
        <Link
          href={href}
          className="pill mt-10 inline-flex items-center gap-2 bg-neutral-950 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
        >
          {org.githubUrl ? "Visit us on GitHub" : "See how to contribute"}
          <span aria-hidden>-&gt;</span>
        </Link>
      </div>
    </section>
  );
}
