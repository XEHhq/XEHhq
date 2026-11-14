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

export function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <div className="container-site py-24">
        <h2 className="display-2 font-display max-w-3xl font-semibold text-neutral-950">
          <span className="text-neutral-950">Practical software,</span>{" "}
          <span className="text-neutral-400">built with intention.</span>
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <p className="max-w-sm text-base leading-relaxed text-neutral-500 lg:col-span-4">
            {org.description}
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="card border border-neutral-200 p-7 transition-colors hover:bg-neutral-50"
              >
                <p className="font-display text-sm font-semibold text-neutral-950">
                  {p.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Stack() {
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

  return (
    <section className="border-y border-neutral-200">
      <div className="container-site py-24">
        <p className="font-display text-xs font-medium uppercase tracking-[0.3em] text-neutral-500">
          Technology
        </p>
        <h2 className="display-3 font-display mt-6 max-w-2xl font-semibold text-neutral-950">
          <span className="text-neutral-950">Chosen per project,</span>{" "}
          <span className="text-neutral-400">not by habit.</span>
        </h2>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((s) => (
            <div key={s.group}>
              <h3 className="font-display text-sm font-semibold text-neutral-950">
                {s.group}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {s.items.map((item) => (
                  <li key={item} className="text-sm text-neutral-500">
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
