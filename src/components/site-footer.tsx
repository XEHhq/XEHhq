import Link from "next/link";
import { nav, org } from "@/config/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-wrap items-start justify-between gap-12">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center gap-1" aria-hidden>
                <span className="h-1.5 w-1.5 rounded-full bg-neutral-950" />
                <span className="h-1.5 w-1.5 rounded-full bg-neutral-400" />
                <span className="h-1.5 w-1.5 rounded-full bg-neutral-200" />
              </span>
              <span className="text-sm font-semibold tracking-tight">
                {org.name}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-500">
              {org.description}
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">
              Site
            </p>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-neutral-500 transition-colors hover:text-neutral-950"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">
              Connect
            </p>
            {org.githubUrl && (
              <a
                href={org.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-500 transition-colors hover:text-neutral-950"
              >
                GitHub
              </a>
            )}
            {org.contactEmail && (
              <a
                href={`mailto:${org.contactEmail}`}
                className="text-sm text-neutral-500 transition-colors hover:text-neutral-950"
              >
                {org.contactEmail}
              </a>
            )}
            {!org.githubUrl && !org.contactEmail && (
              <p className="text-sm text-neutral-400">
                Community links coming soon
              </p>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-8">
          <p className="text-sm text-neutral-500">
            {org.tagline}
          </p>
          <p className="text-sm text-neutral-400">
            &copy; {year} {org.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
