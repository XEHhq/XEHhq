import Link from "next/link";
import { org, startHere } from "@/config/site";

/**
 * Final start-here row.
 */
export function StartHere() {
  return (
    <section className="border-t border-neutral-200">
      <div className="container-site flex flex-col items-start gap-8 py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="display-2 font-primary text-neutral-950">
            {startHere.heading}
          </h2>
          <p className="mt-4 leading-relaxed text-neutral-500">
            {startHere.body}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={startHere.primary.href}
            className="r-button bg-neutral-950 px-6 py-3 text-sm text-white transition-colors hover:bg-neutral-700"
          >
            <span className="font-primary">{startHere.primary.label}</span>
          </Link>
          <Link
            href={startHere.secondary.href}
            className="r-button border border-neutral-200 px-6 py-3 text-sm text-neutral-950 transition-colors hover:bg-neutral-100"
          >
            <span className="font-primary">{startHere.secondary.label}</span>
          </Link>
          {org.gitlabUrl && (
            <Link
              href={org.gitlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="r-button border border-neutral-200 px-6 py-3 text-sm text-neutral-950 transition-colors hover:bg-neutral-100"
            >
              <span className="font-primary">GitLab</span>
              <span aria-hidden>-&gt;</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
