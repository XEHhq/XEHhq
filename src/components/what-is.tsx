import { org, whatIs } from "@/config/site";

/**
 * What-is section: one lead paragraph plus lead examples.
 */
export function WhatIs() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-neutral-200">
      <div className="container-site py-20">
        <h2 className="display-2 font-primary text-neutral-950">
          What is {org.name}?
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-neutral-500">
          <span className="text-neutral-950">{org.name}</span> is {whatIs.lead}
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {whatIs.examples.map((example, i) => (
            <div
              key={example.title}
              className="r-card border border-neutral-200 p-6 transition-colors hover:bg-neutral-50"
            >
              <p className="font-primary text-xs text-neutral-400">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-primary mt-6 text-sm text-neutral-950">
                {example.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                {example.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
