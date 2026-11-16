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
  {
    title: "Continuous improvement",
    body: "Software is never finished. We keep evaluating, refining, and learning from practical use.",
  },
];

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

export function Philosophy() {
  return (
    <section id="philosophy" className="scroll-mt-24 border-t border-line">
      <div className="container-site py-20">
        <h2 className="display-2 font-primary text-ink">
          How we engineer.
        </h2>

        <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {principles.map((p, i) => (
            <div key={p.title} className="border-t border-line pt-6">
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="font-primary text-sm text-ink">
                  {p.title}
                </h3>
                <span className="font-primary text-xs text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OpenSource() {
  return (
    <section id="open-source" className="scroll-mt-24 border-t border-line">
      <div className="container-site py-20">
        <div className="r-frame bg-invert px-8 py-16 text-center sm:px-16">
          <p className="font-primary text-xs uppercase tracking-[0.3em] text-on-invert-soft">
            Open source
          </p>
          <h2 className="display-2 font-primary mx-auto mt-6 max-w-2xl text-on-invert">
            Built in the open, better with contributors.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-on-invert-soft">
            Useful software grows stronger when people can examine it, report
            problems, and propose improvements. Every repository aims for clear
            documentation, understandable install steps, and transparent
            licensing.
          </p>

          <div className="mx-auto mt-12 grid max-w-3xl gap-x-12 gap-y-8 text-left sm:grid-cols-2">
            {trustPoints.map((t) => (
              <div key={t.title} className="flex items-start gap-4">
                <span
                  className="mt-1 h-2 w-2 shrink-0 rounded-full bg-on-invert"
                  aria-hidden
                />
                <div>
                  <h3 className="font-primary text-sm text-on-invert">{t.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-on-invert-soft">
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
                className="r-pill border border-invert-line px-4 py-1.5 text-sm text-on-invert-soft"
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
              className="r-button group mt-10 inline-flex items-center gap-2 bg-on-invert px-6 py-3 text-sm text-ink transition-colors hover:bg-on-invert-raise"
            >
              <span className="font-primary">Visit us on GitHub</span>
              <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
