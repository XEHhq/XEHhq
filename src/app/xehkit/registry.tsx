import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { marked } from "marked";
import { Navbar } from "@xehkit/components/navbar/Navbar";
import { PeopleCard } from "@xehkit/components/people-card/PeopleCard";
import { VideoContainer } from "@xehkit/components/video-container/VideoContainer";
import { WhatWeBuild } from "@xehkit/components/what-we-build/WhatWeBuild";
import { Footer } from "@xehkit/components/footer/Footer";
import { nav, org, showreel, team, whatIs } from "@/config/site";
import { CornerArrow } from "@/components/xehkit/corner-arrow";
import { PreviewThemeToggle } from "@/components/xehkit/preview-theme-toggle";

export { CornerArrow };

export const XEHKIT_REPO = "https://gitlab.com/xehhq/XEHkit";
export const XEHKIT_PIN = "v0.3.0";

const VENDOR_ROOT = join(process.cwd(), ".vendor", "xehkit");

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

export type XehkitPrompt = { label: string; text: string };

export type XehkitComponent = {
  slug: string;
  name: string;
  blurb: string;
  tags: string[];
  directory: string;
  sourceFile: string;
  docsHtml: string;
  preview: ReactNode;
  previewNote: string;
  prompts: XehkitPrompt[];
  span: string;
};

function readVendor(...parts: string[]): string {
  return readFileSync(join(VENDOR_ROOT, ...parts), "utf8");
}

/**
 * Two prompt flavors for the copy button. The inline flavor carries the
 * full component source so an agent with no network access can still do
 * the job. The repo flavor stays small and points at the pinned tag.
 */
function buildPrompts(input: {
  name: string;
  blurb: string;
  docs: string;
  source: string;
}): XehkitPrompt[] {
  const setup = [
    "Setup",
    "1. Copy the component file into your project.",
    `2. Import the design tokens once: ${XEHKIT_REPO}/-/blob/${XEHKIT_PIN}/xehkit.css`,
    "3. Use the component as shown in the usage example above.",
  ].join("\n");
  const rules = [
    "Rules",
    "- Keep the component standalone. No site-specific imports, no config imports.",
    "- Keep props, accessibility labels, and reduced-motion behavior exactly as written.",
    "- Do not redesign. Match the source verbatim.",
  ].join("\n");
  const intro = `Implement the XEHkit ${input.name} component in my Next.js project.

What it is
${input.blurb}

Documentation
${input.docs}`;
  return [
    {
      label: "With inline source",
      text: `${intro}

Component source, verbatim from ${XEHKIT_REPO} at tag ${XEHKIT_PIN}

${input.source}

${setup}

${rules}`,
    },
    {
      label: "With repo reference",
      text: `${intro}

Read the source and the description.md next to it from ${XEHKIT_REPO} at tag ${XEHKIT_PIN} before implementing.

${setup}

${rules}`,
    },
  ];
}

const definitions = [
  {
    slug: "navbar",
    name: "Navbar",
    blurb: "Floating pill navbar with separated islands.",
    tags: ["layout", "navigation", "responsive"],
    directory: "navbar",
    sourceFile: "components/navbar/Navbar.tsx",
    span: "md:col-span-2 xl:col-span-3",
    previewNote:
      "Live preview. Open this page under 1024px wide to see the mobile sheet.",
    preview: (
      // Transformed container so the fixed-position navbar stays inside the preview.
      <div
        className="r-frame relative h-[110px] overflow-hidden border border-line bg-page"
        style={{ transform: "translateZ(0)" }}
      >
        <Navbar
          brand={org.name}
          brandTag={org.tag}
          logo="/xeh-symbol-with-bg.svg"
          items={nav}
          tools={<PreviewThemeToggle />}
          lockScroll={false}
          gitlabUrl={org.gitlabUrl}
        />
      </div>
    ),
  },
  {
    slug: "people-card",
    name: "PeopleCard",
    blurb:
      "Auto-advancing portraits with swipe, scroll handle, and keyboard control.",
    tags: ["cards", "media", "interactive"],
    directory: "people-card",
    sourceFile: "components/people-card/PeopleCard.tsx",
    span: "",
    previewNote: "Live preview. Swipe the portrait or use the arrow keys.",
    preview: (
      <div className="r-frame overflow-hidden border border-line bg-page">
        <PeopleCard
          heading="The people behind the work."
          members={team.map((member) => ({ ...member, body: teamBody }))}
        />
      </div>
    ),
  },
  {
    slug: "video-container",
    name: "VideoContainer",
    blurb: "Video frame with scroll reveal and a zoom toggle.",
    tags: ["media", "interactive", "scroll"],
    directory: "video-container",
    sourceFile: "components/video-container/VideoContainer.tsx",
    span: "md:col-span-1 xl:col-span-2",
    previewNote:
      "Live preview. Scroll to see the reveal, or press the corner button to zoom.",
    preview: (
      <div className="r-frame overflow-hidden border border-line bg-page">
        <VideoContainer
          eyebrow="Showreel"
          heading={showreel.heading}
          body={showreel.body}
          src="/dots/devdots.mp4"
          poster="/dots/devdots-poster.jpg"
        />
      </div>
    ),
  },
  {
    slug: "what-we-build",
    name: "WhatWeBuild",
    blurb: "Lead paragraph plus a grid of numbered cards.",
    tags: ["content", "cards"],
    directory: "what-we-build",
    sourceFile: "components/what-we-build/WhatWeBuild.tsx",
    span: "md:col-span-2 xl:col-span-2",
    previewNote: "Live preview. Server component, no client JavaScript.",
    preview: (
      <div className="r-frame overflow-hidden border border-line bg-page">
        <WhatWeBuild
          heading="What we build."
          lead={whatIs.lead}
          items={whatIs.examples}
        />
      </div>
    ),
  },
  {
    slug: "footer",
    name: "Footer",
    blurb: "Brand block, link columns, tagline, giant wordmark, legal row.",
    tags: ["layout", "navigation", "brand"],
    directory: "footer",
    sourceFile: "components/footer/Footer.tsx",
    span: "md:col-span-2 xl:col-span-1",
    previewNote: "Live preview. Server component, year rendered at build time.",
    preview: (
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
    ),
  },
];

export const XEHKIT_SLUGS = definitions.map((definition) => definition.slug);

/** Read the vendor clone once per build and render the docs to HTML. */
export function getComponents(): XehkitComponent[] {
  return definitions.map((definition) => {
    const docs = readVendor("components", definition.directory, "description.md");
    const source = readVendor(definition.sourceFile);
    return {
      ...definition,
      docsHtml: marked.parse(docs, { async: false }) as string,
      prompts: buildPrompts({
        name: definition.name,
        blurb: definition.blurb,
        docs,
        source,
      }),
    };
  });
}

export function findComponent(slug: string): XehkitComponent | undefined {
  return getComponents().find((component) => component.slug === slug);
}

export function RepoLink({ href, label }: { href: string; label: string }) {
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
