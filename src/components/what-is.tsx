import { org, whatIs } from "@/config/site";

/**
 * What-is section: one lead paragraph plus lead examples.
 */
export function WhatIs() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-line">
      <div className="container-site py-20">
        <h2 className="display-2 font-primary text-ink">
          What is {org.name}?
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          <span className="text-ink">{org.name}</span> is {whatIs.lead}
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {whatIs.examples.map((example, i) => (
            <div
              key={example.title}
              className="r-card border border-line p-6 transition-colors hover:bg-chip"
            >
              <p className="font-primary text-xs text-faint">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-primary mt-6 text-sm text-ink">
                {example.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {example.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
