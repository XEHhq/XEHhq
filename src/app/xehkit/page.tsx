import type { Metadata } from "next";
import { org } from "@/config/site";
import { getComponents, XEHKIT_REPO, XEHKIT_PIN, CornerArrow, RepoLink } from "./registry";

export const metadata: Metadata = {
  title: `XEHkit | ${org.name}`,
  description:
    "XEHkit is a Next.js component library, the second product released by XEH after DEVdots. It ships production-ready React components for Next.js.",
};

export default function XehkitPage() {
  const components = getComponents();

  return (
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

      {/* Component list, preview inline, open full page for details */}
      <section className="border-t border-line py-16">
        <div className="container-site">
          <p className="font-primary text-xs uppercase tracking-[0.3em] text-muted">
            Components
          </p>
          <h2 className="display-3 font-primary mt-2 text-ink">
            Five parts, one kit.
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {components.map((component, index) => {
              const idx = String(index + 1).padStart(2, "0");
              return (
                <div key={component.slug} className="grid-item">
                  <div className="info">
                    <p className="font-primary text-xs text-faint">{idx}</p>
                    <span className="r-small border border-line bg-chip px-1.5 py-0.5 font-primary text-[0.6rem] uppercase leading-none tracking-[0.2em] text-muted">
                      {component.kind}
                    </span>
                  </div>
                  {component.preview && (
                    <div className="preview-wrapper r-frame h-[180px] overflow-hidden border-line bg-page">
                      {component.preview}
                    </div>
                  )}
                  <div className="meta">
                    <h3 className="display-3 font-primary mt-6 text-ink">{component.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{component.blurb}</p>
                    <span className="mt-8 inline-flex items-center gap-1.5 font-primary text-xs text-ink">
                      Open component
                      <CornerArrow className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              );
            })}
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
