import type { Metadata } from "next";
import { org } from "@/config/site";
import { SiteHeader } from "@/components/site-header";
import { LibraryBrowser } from "./library-browser";
import { getComponents, XEHKIT_REPO, XEHKIT_PIN, RepoLink } from "./registry";

export const metadata: Metadata = {
  title: `XEHkit | ${org.name}`,
  description:
    "XEHkit is a Next.js component library, the second product released by XEH after DEVdots. It ships production-ready React components for Next.js.",
};

export default function XehkitPage() {
  const components = getComponents();

  return (
    <>
      <head>
        <meta name="google-site-verification" content="wG_m5x6xaFstlqTXGcsjTUHPq54QQ4YWgvYpSyhzq0E" />
      </head>
      <SiteHeader />
      <main className="pt-20">
      {/* Intro and provenance */}
      <div className="container-site pb-16 pt-16">
        <p className="font-primary text-xs uppercase tracking-[0.3em] text-muted">
          XEHkit
        </p>
        <h1 className="display-2 font-primary mt-3 text-ink">
          XEHkit is a Next.js component library, the second product after DEVdots.
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          XEHkit is a Next.js component library, the second product released by XEH
          after DEVdots. Every component lives in its own directory in the XEHkit
          repository with a description.md that doubles as its documentation. Nothing
          here is site specific: copy a directory into your project, import
          xehkit.css once, and it works. Pick a component below to see it live, read
          its description, and copy a prompt for your AI agent.
        </p>

        <div className="r-card mt-10 border border-line bg-chip p-6">
          <p className="font-primary text-xs uppercase tracking-[0.25em] text-faint">
            How this page loads
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            The site build runs scripts/fetch-xehkit.mjs, which shallow-clones
            the XEHkit repository at tag {XEHKIT_PIN} into .vendor/xehkit. The
            component pages and their docs are read from that clone. No GitLab
            API calls happen at build time or at runtime, so builds never hit
            API rate limits. To ship a newer XEHkit here, bump the pin in the
            script and rebuild.
          </p>
           <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
             XEHkit is free to use in open source projects, personal projects,
             and portfolios. Credit is appreciated but not required. Commercial
             use, including company websites and any revenue-generating product,
             requires a paid license. Licenses are available as a one-time
             purchase or a periodic fee.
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

      {/* Component library: search, tags, and previews */}
      <section className="border-t border-line py-16">
        <div className="container-site">
          <p className="font-primary text-xs uppercase tracking-[0.3em] text-muted">
            Components
          </p>
          <h2 className="display-3 font-primary mt-2 text-ink">
            Seven parts, one kit.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            Search by name, tag, or use case. Every card runs the real
            component inline. Pick one to read its description and copy a
            prompt for your AI agent.
          </p>
          <div className="mt-8">
            <LibraryBrowser
              items={components.map((component, index) => ({
                href: `/xehkit/${component.slug}`,
                index: String(index + 1).padStart(2, "0"),
                name: component.name,
                blurb: component.blurb,
                tags: component.tags,
                span: component.span,
                preview: component.preview,
              }))}
            />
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
    </>
  );
}
