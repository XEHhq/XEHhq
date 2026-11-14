import { org } from "@/config/site";

const pillars = [
  {
    title: "Mission",
    body: "Create reliable, thoughtfully engineered software that improves how people interact with technology. Reduce unnecessary complexity, eliminate repetitive work, and make powerful computing tools more accessible.",
  },
  {
    title: "Vision",
    body: "An open ecosystem of tools that work together while remaining independently useful, built with the community and evolving alongside it.",
  },
];

const focusAreas = [
  {
    title: "Linux systems",
    body: "Arch-focused tooling: post-install automation, dotfiles, window manager configurations, and maintenance utilities.",
  },
  {
    title: "Developer tools",
    body: "CLI utilities, git and repository tooling, environment automation, and workflow helpers for everyday engineering.",
  },
  {
    title: "UI systems",
    body: "Reusable React and Next.js components, design primitives, and accessible interface patterns for modern web work.",
  },
  {
    title: "Desktop applications",
    body: "Native, lightweight software that integrates with the operating system instead of layering over it.",
  },
  {
    title: "Automation and AI",
    body: "Agentic workflows and AI-assisted utilities with user-controlled configuration and transparent behavior.",
  },
  {
    title: "Open source",
    body: "Transparent development, clear licensing, practical documentation, and repositories people can build on.",
  },
];

const stack = [
  {
    group: "Systems",
    items: ["Arch Linux", "Linux", "Bash", "Fish", "Git"],
  },
  {
    group: "Programming",
    items: ["Python", "Kotlin", "TypeScript", "Rust"],
  },
  {
    group: "Web",
    items: ["React", "Next.js", "Modern CSS", "Tailwind CSS"],
  },
  {
    group: "Automation and AI",
    items: ["AI model integrations", "Agentic workflows", "CLI automation"],
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
          About
        </p>
        <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Practical software, built with intention.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-500">
          {org.description}
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-3xl border border-neutral-200 p-8"
            >
              <h3 className="text-xl font-semibold tracking-tight">
                {p.title}
              </h3>
              <p className="mt-3 leading-relaxed text-neutral-500">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FocusAreas() {
  return (
    <section id="focus" className="scroll-mt-20 border-y border-neutral-200">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
          What we build
        </p>
        <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          One philosophy, many surfaces.
        </h2>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, i) => (
            <div
              key={area.title}
              className="flex flex-col rounded-3xl border border-neutral-200 p-8 transition-colors hover:bg-neutral-50"
            >
              <span className="text-xs font-medium text-neutral-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                {area.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section className="border-b border-neutral-200">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
          Technology
        </p>
        <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Chosen per project, not by habit.
        </h2>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((s) => (
            <div key={s.group}>
              <h3 className="text-sm font-semibold tracking-tight">
                {s.group}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-neutral-500"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
