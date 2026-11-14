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

export function Philosophy() {
  return (
    <section id="philosophy" className="scroll-mt-20 border-b border-neutral-200">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
          Philosophy
        </p>
        <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          How we engineer.
        </h2>

        <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {principles.map((p, i) => (
            <div
              key={p.title}
              className="border-t border-neutral-200 pt-6"
            >
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  {p.title}
                </h3>
                <span className="text-xs font-medium text-neutral-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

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
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="rounded-3xl bg-neutral-950 px-8 py-16 text-center sm:px-16">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-400">
            Open source
          </p>
          <h2 className="mx-auto mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Built in the open, better with contributors.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-neutral-400">
            Useful software grows stronger when people can examine it, report
            problems, and propose improvements. Every repository aims for clear
            documentation, understandable installation steps, and transparent
            licensing.
          </p>

          <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-2.5">
            {contributions.map((c) => (
              <li
                key={c}
                className="rounded-full border border-neutral-700 px-4 py-1.5 text-sm text-neutral-300"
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
              className="mt-10 inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-950 transition-colors hover:bg-neutral-200"
            >
              Visit us on GitHub
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
