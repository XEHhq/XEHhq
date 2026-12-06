import Link from "next/link";
import { nav, org } from "@/config/site";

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
        </div>

        <p className="mt-14 text-sm text-muted">
          Built with purpose. Engineered with precision. Open to possibility.
        </p>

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
            {org.githubUrl && (
              <a
                href={org.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                GitHub
              </a>
            )}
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

      {/* Viewport-spanning wordmark, half below the page edge; the wrapper
          holds exactly half the glyph height, so the rest clips away. */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden leading-none" style={{ height: "28vw" }}>
        <p
          className="font-primary whitespace-nowrap text-center text-wordmark"
          style={{ fontSize: "56vw" }}
        >
          {org.name}
        </p>
      </div>
    </footer>
  );
}
