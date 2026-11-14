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

export function Stack() {
  return (
    <section className="border-t border-neutral-200">
      <div className="container-site py-20">
        <p className="font-primary text-xs uppercase tracking-[0.3em] text-neutral-500">
          Technology
        </p>
        <h2 className="display-2 font-primary mt-4 text-neutral-950">
          Chosen per project, not by habit.
        </h2>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((s) => (
            <div key={s.group}>
              <h3 className="font-primary text-sm text-neutral-950">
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
