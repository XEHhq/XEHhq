import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { marked } from "marked";
import { Navbar } from "@xehkit/components/navbar/Navbar";
import { PeopleCard } from "@xehkit/components/people-card/PeopleCard";
import { VideoContainer } from "@xehkit/components/video-container/VideoContainer";
import { WhatWeBuild } from "@xehkit/components/what-we-build/WhatWeBuild";
import { Footer } from "@xehkit/components/footer/Footer";
import { nav, org, showreel, team, whatIs } from "@/config/site";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: `XEHkit | ${org.name}`,
  description:
    "Standalone React components extracted from the XEH website: navbar, people card, video container, what-we-build section, footer. Pulled in at build time from the XEHkit repository.",
};

const XEHKIT_REPO = "https://gitlab.com/xehhq/XEHkit";
const XEHKIT_PIN = "v0.1.0";

/** Same copy the site footer uses for its focus column. */
const focusLinks = [
  "Linux systems",
  "Developer tools",
  "UI systems",
  "Automation and AI",
  "Desktop applications",
];

/** Same body copy the site team rectangle shows under every member. */
const teamBody =
  "Interview-free working, but here is what matters. Swipe the portrait or use the side handles to rotate the team.";

/**
 * Render one component description.md to HTML at build time.
 * The markdown comes from our own pinned clone, so it is trusted and is
 * intentionally not sanitized further.
 */
function loadDocs(directory: string): string {
  const file = join(
    process.cwd(),
    ".vendor",
    "xehkit",
    "components",
    directory,
    "description.md"
  );
  return marked.parse(readFileSync(file, "utf8"), { async: false });
}

function CornerArrow({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden
      className={className}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 10 10 2M4 2h6v6" />
    </svg>
  );
}

function RepoLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="r-pill inline-flex items-center gap-1.5 border border-line bg-surface px-3 py-1.5 text-xs text-soft transition-colors hover:text-ink"
    >
      <span className="font-primary">{label}</span>
      <CornerArrow />
    </a>
  );
}

function ComponentHeader({
  index,
  name,
  blurb,
  directory,
}: {
  index: number;
  name: string;
  blurb: string;
  directory: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="font-primary text-xs uppercase tracking-[0.3em] text-muted">
          {String(index).padStart(2, "0")} / {name}
        </p>
        <h2 className="display-3 font-primary mt-2 text-ink">{blurb}</h2>
      </div>
      <RepoLink
        label="Source"
        href={`${XEHKIT_REPO}/-/tree/${XEHKIT_PIN}/components/${directory}`}
      />
    </div>
  );
}

function DocsPanel({ directory }: { directory: string }) {
  return (
    <div
      className="xehkit-docs r-card h-fit overflow-x-auto border border-line bg-chip p-6"
      dangerouslySetInnerHTML={{ __html: loadDocs(directory) }}
    />
  );
}

export default function XehkitPage() {
  return (
    <main className="pt-20">
      {/* Intro and provenance */}
      <div className="container-site pb-16 pt-16">
        <p className="font-primary text-xs uppercase tracking-[0.3em] text-muted">
          XEHkit
        </p>
        <h1 className="display-2 font-primary mt-3 text-ink">
          Small components, pulled in at build time.
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          XEHkit is the set of standalone React components this site is built
          with. Every component lives in its own directory in the XEHkit
          repository with a description.md that doubles as its documentation.
          Nothing here is site specific: copy a directory into your project,
          import xehkit.css once, and it works.
        </p>

        <div className="r-card mt-10 border border-line bg-chip p-6">
          <p className="font-primary text-xs uppercase tracking-[0.25em] text-faint">
            How this page loads
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            The site build runs scripts/fetch-xehkit.mjs, which shallow-clones
            the XEHkit repository at tag {XEHKIT_PIN} into .vendor/xehkit. The
            components below and the docs beside them are read from that clone.
            No GitLab API calls happen at build time or at runtime, so builds
            never hit API rate limits. To ship a newer XEHkit here, bump the
            pin in the script and rebuild.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Components ship under the XEH Product License: personal use is
            free, public showcase requires credit to XEH, commercial use
            requires a paid license.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <RepoLink label="Repository" href={XEHKIT_REPO} />
            <RepoLink
              label="Component source"
              href={`${XEHKIT_REPO}/-/tree/${XEHKIT_PIN}/components`}
            />
            <RepoLink
              label="License"
              href={`${XEHKIT_REPO}/-/blob/${XEHKIT_PIN}/LICENSE`}
            />
          </div>
        </div>
      </div>

      {/* Navbar */}
      <section className="border-t border-line py-16">
        <div className="container-site">
          <ComponentHeader
            index={1}
            name="Navbar"
            blurb="Floating pill navbar with separated islands."
            directory="navbar"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {/* Transformed container so the fixed-position navbar stays inside the preview. */}
              <div
                className="r-frame relative h-[340px] overflow-hidden border border-line bg-page"
                style={{ transform: "translateZ(0)" }}
              >
                <Navbar
                  brand={org.name}
                  brandTag={org.tag}
                  logo="/xeh-symbol-with-bg.svg"
                  items={nav}
                  tools={<ThemeToggle />}
                  gitlabUrl={org.gitlabUrl}
                />
              </div>
              <p className="mt-3 font-primary text-xs text-faint">
                Live preview. Open this page under 1024px wide to see the
                mobile sheet.
              </p>
            </div>
            <div className="lg:col-span-5">
              <DocsPanel directory="navbar" />
            </div>
          </div>
        </div>
      </section>

      {/* PeopleCard */}
      <section className="border-t border-line py-16">
        <div className="container-site">
          <ComponentHeader
            index={2}
            name="PeopleCard"
            blurb="Auto-advancing portraits with swipe, scroll handle, and keyboard control."
            directory="people-card"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="r-frame overflow-hidden border border-line bg-page">
                <PeopleCard
                  heading="The people behind the work."
                  members={team.map((member) => ({
                    ...member,
                    body: teamBody,
                  }))}
                />
              </div>
              <p className="mt-3 font-primary text-xs text-faint">
                Live preview. Swipe the portrait or use the arrow keys.
              </p>
            </div>
            <div className="lg:col-span-5">
              <DocsPanel directory="people-card" />
            </div>
          </div>
        </div>
      </section>

      {/* VideoContainer */}
      <section className="border-t border-line py-16">
        <div className="container-site">
          <ComponentHeader
            index={3}
            name="VideoContainer"
            blurb="Video frame with scroll reveal and a zoom toggle."
            directory="video-container"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="r-frame overflow-hidden border border-line bg-page">
                <VideoContainer
                  eyebrow="Showreel"
                  heading={showreel.heading}
                  body={showreel.body}
                  src="/dots/devdots.mp4"
                  poster="/dots/devdots-poster.jpg"
                />
              </div>
              <p className="mt-3 font-primary text-xs text-faint">
                Live preview. Scroll to see the reveal, or press the corner
                button to zoom.
              </p>
            </div>
            <div className="lg:col-span-5">
              <DocsPanel directory="video-container" />
            </div>
          </div>
        </div>
      </section>

      {/* WhatWeBuild */}
      <section className="border-t border-line py-16">
        <div className="container-site">
          <ComponentHeader
            index={4}
            name="WhatWeBuild"
            blurb="Lead paragraph plus a grid of numbered cards."
            directory="what-we-build"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="r-frame overflow-hidden border border-line bg-page">
                <WhatWeBuild
                  heading="What we build."
                  lead={whatIs.lead}
                  items={whatIs.examples}
                />
              </div>
              <p className="mt-3 font-primary text-xs text-faint">
                Live preview. Server component, no client JavaScript.
              </p>
            </div>
            <div className="lg:col-span-5">
              <DocsPanel directory="what-we-build" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="border-t border-line py-16">
        <div className="container-site">
          <ComponentHeader
            index={5}
            name="Footer"
            blurb="Brand block, link columns, tagline, giant wordmark, legal row."
            directory="footer"
          />
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="r-frame overflow-hidden border border-line bg-page">
                <Footer
                  brand={org.name}
                  logo="/xeh-symbol-with-bg.svg"
                  description={org.description}
                  columns={[
                    { title: "Site", links: nav },
                    {
                      title: "Focus",
                      links: focusLinks.map((label) => ({
                        label,
                        href: "/#focus",
                      })),
                    },
                  ]}
                  legalLinks={[
                    { label: "Terms of Use", href: "/terms" },
                    { label: "Privacy", href: "/privacy" },
                    { label: "Security", href: "/security" },
                  ]}
                  gitlabUrl={org.gitlabUrl}
                  tagline="Built with purpose. Engineered with precision. Open to possibility."
                />
              </div>
              <p className="mt-3 font-primary text-xs text-faint">
                Live preview. Server component, year rendered at build time.
              </p>
            </div>
            <div className="lg:col-span-5">
              <DocsPanel directory="footer" />
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="border-t border-line py-16">
        <div className="container-site">
          <p className="font-primary text-xs uppercase tracking-[0.3em] text-muted">
            Get XEHkit
          </p>
          <p className="display-3 font-primary mt-3 max-w-2xl text-ink">
            Clone the repository, copy a component directory, import
            xehkit.css. That is the whole install.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <RepoLink label="Repository" href={XEHKIT_REPO} />
            <RepoLink
              label="What shipped first"
              href={`${XEHKIT_REPO}/-/blob/${XEHKIT_PIN}/CHANGELOG.md`}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
