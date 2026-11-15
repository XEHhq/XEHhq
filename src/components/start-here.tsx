import Link from "next/link";
import { org, startHere } from "@/config/site";

/**
 * Final start-here row.
 */
export function StartHere() {
  return (
    <section className="border-t border-line">
      <div className="container-site flex flex-col items-start gap-8 py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="display-2 font-primary text-ink">
            {startHere.heading}
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            {startHere.body}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={startHere.primary.href}
            className="r-button bg-invert px-6 py-3 text-sm text-on-invert transition-colors hover:bg-invert-hover"
          >
            <span className="font-primary">{startHere.primary.label}</span>
          </Link>
          <Link
            href={startHere.secondary.href}
            className="r-button border border-line px-6 py-3 text-sm text-ink transition-colors hover:bg-raise"
          >
            <span className="font-primary">{startHere.secondary.label}</span>
          </Link>
          {org.gitlabUrl && (
            <Link
              href={org.gitlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="r-button group inline-flex items-center gap-2 border border-line px-6 py-3 text-sm text-ink transition-colors hover:bg-raise"
            >
              <span className="font-primary">GitLab</span>
              <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
