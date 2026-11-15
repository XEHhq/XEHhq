import Link from "next/link";
import { nav, org, team } from "@/config/site";

const focusLinks = [
  "Linux systems",
  "Developer tools",
  "UI systems",
  "Automation and AI",
  "Desktop applications",
];

const legalLinks = [
  { label: "Terms of Use", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Security", href: "/security" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container-site pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <img
                src="/xeh-symbol-with-bg.svg"
                alt=""
                aria-hidden
                className="r-small h-5 w-5 border border-line"
              />
              <span className="font-primary text-sm text-ink">
                {org.name}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {org.description}
            </p>
          </div>

          <nav className="flex flex-col gap-3" aria-label="Footer site">
            <p className="font-primary text-xs uppercase tracking-[0.25em] text-faint">
              Site
            </p>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className="flex flex-col gap-3" aria-label="Footer focus">
            <p className="font-primary text-xs uppercase tracking-[0.25em] text-faint">
              Focus
            </p>
            {focusLinks.map((label) => (
              <Link
                key={label}
                href="/#focus"
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {label}
              </Link>
            ))}
          </nav>

          <nav className="flex flex-col gap-3" aria-label="Footer team">
            <p className="font-primary text-xs uppercase tracking-[0.25em] text-faint">
              Team
            </p>
            {team.map((member) => (
              <a
                key={member.name}
                href={member.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {member.name}
                <span className="block text-xs text-faint">
                  {member.role}
                </span>
              </a>
            ))}
          </nav>
        </div>

        <p className="mt-14 text-sm text-muted">
          Built with purpose. Engineered with precision. Open to possibility.
        </p>

        <div className="overflow-hidden" aria-hidden>
          <p className="display-1 font-primary mt-6 whitespace-nowrap text-ink">
            {org.name}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line py-8">
          <p className="text-sm text-muted">
            &copy; {year} {org.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={org.gitlabUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              GitLab
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
