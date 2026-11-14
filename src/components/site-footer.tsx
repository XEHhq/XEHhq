import Link from "next/link";
import { nav, org } from "@/config/site";

const focusLinks = [
  "Linux systems",
  "Developer tools",
  "UI systems",
  "Automation and AI",
  "Desktop applications",
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200">
      <div className="container-site pt-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex items-center gap-1" aria-hidden>
                <span className="h-2 w-2 rounded-full bg-neutral-950" />
                <span className="h-2 w-2 rounded-full bg-neutral-400" />
                <span className="h-2 w-2 rounded-full bg-neutral-200" />
              </span>
              <span className="font-primary text-sm text-neutral-950">
                {org.name}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-500">
              {org.description}
            </p>
          </div>

          <nav className="flex flex-col gap-3" aria-label="Footer site">
            <p className="font-primary text-xs uppercase tracking-[0.25em] text-neutral-400">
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

          <nav className="flex flex-col gap-3" aria-label="Footer focus">
            <p className="font-primary text-xs uppercase tracking-[0.25em] text-neutral-400">
              Focus
            </p>
            {focusLinks.map((label) => (
              <Link
                key={label}
                href="/#focus"
                className="text-sm text-neutral-500 transition-colors hover:text-neutral-950"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="mt-14 text-sm text-neutral-500">
          Built with purpose. Engineered with precision. Open to possibility.
        </p>

        <div className="overflow-hidden" aria-hidden>
          <p className="display-1 font-primary mt-6 whitespace-nowrap text-neutral-950">
            {org.name}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 py-8">
          <p className="text-sm text-neutral-500">
            &copy; {year} {org.name}. All rights reserved.
          </p>
          <a
            href={org.gitlabUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-500 transition-colors hover:text-neutral-950"
          >
            GitLab
          </a>
        </div>
      </div>
    </footer>
  );
}
